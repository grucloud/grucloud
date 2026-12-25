#!/bin/sh
# Creates a certificate authority, and the server and client certificates it signs, for 10 years.
# Usage: ./generate_certs.sh [directory], pki by default
# Keeps the certificates of the directory when they are still valid for a month.
set -eu

PKI=${1:-$(dirname "$0")/pki}
DAYS=3650

# is_valid <common name>
is_valid() {
  [ -f "$PKI/$1.key" ] &&
    openssl x509 -in "$PKI/$1.crt" -noout -checkend 2592000 &&
    openssl verify -CAfile "$PKI/ca.crt" "$PKI/$1.crt"
}

# The authority which signed each certificate, under the name gencode gives it
copy_ca() {
  cp "$PKI/ca.crt" "$PKI/server.ca.crt"
  cp "$PKI/ca.crt" "$PKI/client1.domain.tld.ca.crt"
}

if (is_valid server && is_valid client1.domain.tld) >/dev/null 2>&1; then
  copy_ca
  exit
fi

# The key of the authority is not kept: it only signs these two certificates.
TMP=$(mktemp -d)
trap 'rm -r "$TMP"' EXIT
mkdir -p "$PKI"

# write_config <common name>
write_config() {
  cat > "$TMP/openssl.cnf" <<EOF
[req]
prompt = no
distinguished_name = name
[name]
CN = $1
[ca]
basicConstraints = critical, CA:TRUE
keyUsage = critical, keyCertSign, cRLSign
subjectKeyIdentifier = hash
[server]
basicConstraints = CA:FALSE
keyUsage = critical, digitalSignature, keyEncipherment
extendedKeyUsage = serverAuth
subjectAltName = DNS:$1
subjectKeyIdentifier = hash
authorityKeyIdentifier = keyid
[client]
basicConstraints = CA:FALSE
keyUsage = critical, digitalSignature
extendedKeyUsage = clientAuth
subjectKeyIdentifier = hash
authorityKeyIdentifier = keyid
EOF
}

# A positive number of 16 bytes
new_serial() {
  echo "0x4$(openssl rand -hex 16 | cut -c 2-)"
}

# create_certificate <server or client> <common name>
create_certificate() {
  write_config "$2"
  openssl req -new -newkey rsa:2048 -nodes -config "$TMP/openssl.cnf" \
    -keyout "$PKI/$2.key" -out "$TMP/$2.csr"
  openssl x509 -req -sha256 -days $DAYS -in "$TMP/$2.csr" \
    -CA "$PKI/ca.crt" -CAkey "$TMP/ca.key" -set_serial "$(new_serial)" \
    -extfile "$TMP/openssl.cnf" -extensions "$1" -out "$PKI/$2.crt"
}

write_config "GruCloud example CA"
openssl req -x509 -newkey rsa:2048 -nodes -sha256 -days $DAYS \
  -config "$TMP/openssl.cnf" -extensions ca \
  -keyout "$TMP/ca.key" -out "$PKI/ca.crt"

create_certificate server server
create_certificate client client1.domain.tld
copy_ca
