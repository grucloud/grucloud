# @grucloud/pluralize

Singular and plural forms of the resource names used by GruCloud, written with [riocuru](https://www.npmjs.com/package/riocuru).

```js
import { countOf, plural, singular } from "@grucloud/pluralize";

singular("userAssignedIdentities"); // "userAssignedIdentity"
plural("PublicIPAddress"); // "PublicIPAddresses"
countOf("resource")(2); // "2 resources"
```

This is not a general English pluralizer. It knows these endings, in any case:

| Singular                             | Plural   |
| ------------------------------------ | -------- |
| consonant + `y`                      | `ies`    |
| `ss`, `x`, `ch`, `sh`, `us`, `alias` | add `es` |
| `datum`                              | `data`   |
| anything else                        | add `s`  |

Irregular words such as `children`, `indices`, `matrices`, `series` or `people` are not supported. When a new cloud API needs one, add its ending to `pluralize.js` with a test.
