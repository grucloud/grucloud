# @grucloud/mime-types

The media type of a file, from its extension.

```js
import { lookup } from "@grucloud/mime-types";

lookup("site/index.html"); // "text/html"
lookup("LOGO.PNG"); // "image/png"
lookup("Makefile"); // undefined
```

It knows the usual types of web sites, images, fonts, audio, video, documents and archives. When another one is needed, add its extension to `mimeTypes.js`.
