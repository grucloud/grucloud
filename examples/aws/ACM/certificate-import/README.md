# Certificate

Example on how to import an ACM Certificate.

The first `gc` command creates the certificates in `pki` with `openssl`, for 10 years. They are not in git, since `pki` contains their private keys. They are replaced when they are about to expire.

`gc destroy` does not delete the certificate from ACM, where **gc** finds it by name. To deploy a new one, delete `server` in ACM first, then `pki`.
