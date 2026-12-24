# @grucloud/jose

Sign and decode [JSON Web Tokens](https://jwt.io), written with [riocuru](https://www.npmjs.com/package/riocuru) and the `crypto` module of Node.js.

```js
import { decodeJwt, signJwt } from "@grucloud/jose";

const token = signJwt({ privateKey })({ iss: "me@example.com", iat: 1 });

decodeJwt(token); // { iss: 'me@example.com', iat: 1 }
```

- `signJwt({ privateKey })(claims)` signs with RS256. The key is an RSA one of 2048 bits or more, in the PEM format.
- `decodeJwt(token)` returns the claims, or throws when the token is not a JSON Web Token. **It does not check the signature**: do not use it to trust a token.
