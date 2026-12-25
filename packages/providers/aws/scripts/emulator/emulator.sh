#!/bin/sh
# Runs the AWS Emulator with Docker: npm run emulator:start | emulator:stop
# https://docs.aws.amazon.com/emulator/latest/userguide/what-is-service.html
set -eu

command=${1:-}
port=${2:-9297}
image=aws-emulator
container="aws-emulator-$port"
files="$HOME/.aws/emulator/$port"
directory=$(cd "$(dirname "$0")" && pwd)

# In GiB: the emulator may use 2
vm_memory=3

usage() {
  echo "usage: $0 start|stop|env|logs|update [port]" >&2
  exit 1
}

require() {
  command -v "$1" >/dev/null || {
    echo "$1 is not installed. On macOS: brew install colima docker" >&2
    exit 1
  }
}

colima_memory() {
  colima list --json 2>/dev/null |
    sed -n 's/.*"name":"default".*"memory":\([0-9]*\).*/\1/p'
}

start_docker() {
  docker info >/dev/null 2>&1 && return
  command -v colima >/dev/null || {
    echo "Docker is not running" >&2
    exit 1
  }
  memory=$(colima_memory)
  if [ "${memory:-0}" -ge $((vm_memory * 1024 * 1024 * 1024)) ]; then
    colima start
  else
    echo "Starting colima with $vm_memory GiB of memory, the emulator needs 2"
    colima start --memory "$vm_memory"
  fi
}

build() {
  docker build "$@" -t "$image" - <"$directory/Dockerfile"
}

is_running() {
  [ "$(docker inspect -f '{{.State.Running}}' "$container" 2>/dev/null)" = true ]
}

is_healthy() {
  curl -fs --max-time 5 --cacert "$files/ca.pem" \
    "https://127.0.0.1:$port/__admin/health" >/dev/null 2>&1
}

wait_healthy() {
  for _ in $(seq 60); do
    is_healthy && return
    is_running || break
    sleep 1
  done
  echo "The emulator does not answer on port $port:" >&2
  docker logs --tail 20 "$container" >&2
  exit 1
}

start() {
  require docker
  require curl
  start_docker
  # It may run in a container started without this script
  if ! is_running && ! is_healthy; then
    docker image inspect "$image" >/dev/null 2>&1 || build
    # The container of a previous run which failed
    docker rm -f "$container" >/dev/null 2>&1 || true
    mkdir -p "$HOME/.aws/emulator"
    # Only this computer has access to the port
    docker run -d --name "$container" --memory=2g --memory-swap=2g \
      -p "127.0.0.1:$port:$port" \
      -e HOME="$HOME" -v "$HOME/.aws/emulator:$HOME/.aws/emulator" \
      "$image" -p "$port" >/dev/null
  fi
  wait_healthy
  echo "The AWS Emulator listens on https://127.0.0.1:$port
In the test-runner: --emulator $port
In this shell: eval \"\$($0 env $port)\""
}

# Colima stays up: it may run other containers
stop() {
  require docker
  is_running || {
    echo "The container $container is not running, see: docker ps" >&2
    exit 1
  }
  docker stop "$container" >/dev/null
  docker rm "$container" >/dev/null
  echo "Emulator stopped, its resources are lost. To free the memory of the virtual machine: colima stop"
}

# For gc, the AWS CLI and the SDKs, instead of the real accounts
env() {
  cat <<EOF
unset AWS_ACCESS_KEY_ID AWS_SECRET_ACCESS_KEY AWS_SESSION_TOKEN AWS_PROFILE
export AWS_ENDPOINT_URL="https://127.0.0.1:$port"
export AWS_SHARED_CREDENTIALS_FILE="$files/emulator_credentials"
export AWS_CONFIG_FILE="$files/config"
export AWS_CA_BUNDLE="$files/ca.pem"
export NODE_EXTRA_CA_CERTS="$files/ca.pem"
export AWS_EC2_METADATA_DISABLED=true
export AWS_DISABLE_HOST_PREFIX_INJECTION=true
export AWS_REGION=us-east-1
export AWS_DEFAULT_REGION=us-east-1
EOF
}

logs() {
  require docker
  docker logs -f "$container"
}

# Builds the image with the latest version, for the next start
update() {
  require docker
  start_docker
  build --pull --no-cache
}

case "$port" in
*[!0-9]* | 0) usage ;;
esac

case "$command" in
start | stop | env | logs | update) "$command" ;;
*) usage ;;
esac
