#!/bin/sh
# Starts or stops the local Kubernetes cluster of the examples: npm run kind:start | kind:stop
# See bausaurus/docs/Providers/Kubernetes/K8sKindOnMac.md
set -eu

cluster=grucloud
node="$cluster-control-plane"

require() {
  command -v "$1" >/dev/null || {
    echo "$1 is not installed. On macOS: brew install colima docker kind kubectl" >&2
    exit 1
  }
}

start_docker() {
  docker info >/dev/null 2>&1 && return
  command -v colima >/dev/null || {
    echo "Docker is not running" >&2
    exit 1
  }
  # The size only matters the first time: colima keeps its settings
  if [ -d "${COLIMA_HOME:-$HOME/.colima}/default" ]; then
    colima start
  else
    colima start --cpu 2 --memory 2
  fi
}

# After a restart, the API server refuses the connections for a few seconds
wait_ready() {
  for _ in $(seq 60); do
    kubectl --context "kind-$cluster" wait --for=condition=Ready node --all \
      --timeout=60s >/dev/null 2>&1 && return
    sleep 2
  done
  echo "The cluster is not ready" >&2
  exit 1
}

start() {
  require docker
  require kind
  require kubectl
  start_docker
  if kind get clusters 2>/dev/null | grep -qx "$cluster"; then
    docker start "$node" >/dev/null
    kubectl config use-context "kind-$cluster"
  else
    kind create cluster --name "$cluster"
  fi
  wait_ready
  kubectl get nodes
}

# Colima stays up: it may run other containers
stop() {
  require docker
  docker stop "$node" >/dev/null
  echo "Cluster stopped. To free the memory of the virtual machine: colima stop"
}

case "${1:-}" in
start | stop) "$1" ;;
*)
  echo "usage: $0 start|stop" >&2
  exit 1
  ;;
esac
