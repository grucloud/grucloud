# @grucloud/change-case

The three case conversions used by GruCloud, written with [riocuru](https://www.npmjs.com/package/riocuru).

```js
import { camelCase, pascalCase, snakeCase } from "@grucloud/change-case";

camelCase("publicIPAddress"); // "publicIpAddress"
pascalCase("cert-manager"); // "CertManager"
snakeCase("adminPasswordV2"); // "admin_password_v2"
```

Words are split at case changes and at every character that is neither a letter nor a digit. In `camelCase` and `pascalCase`, a word that starts with a digit keeps an underscore before it: `v1.2` becomes `v1_2`.

There are no options: each function takes the string only, so it can be used directly as a `pipe` stage.
