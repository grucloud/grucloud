# Client VPN Endpoint

A Client VPN endpoint with mutual authentication: the server and the client have a certificate signed by the same authority.

The first `gc` command creates the certificates in `pki` with `openssl`, for 10 years. They are not in git, since `pki` contains their private keys. They are replaced when they are about to expire.

`gc destroy` does not delete the certificates from ACM, where **gc** finds them by name. To deploy new ones, delete `server` and `client1.domain.tld` in ACM first, then `pki`.
