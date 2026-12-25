---
id: Graph
title: gc graph
---

The **graph** command generates an SVG diagram of the target resources and their dependencies.

```sh
gc graph
```

![diagram-target.svg](https://raw.githubusercontent.com/grucloud/grucloud/main/examples/aws/RDS/aurora-v2/artifacts/diagram-target.svg)

The diagram is written to `artifacts/diagram-target.svg`. No other tool is needed. Use `--svg-file` to change the file.

## Command Options

```sh
gc help graph
```

```txt
Usage: gc graph|gt [options]

Output the target resources in SVG

Options:
  --svg-file <svgFile>         output filename for the target diagram (default:
                               "artifacts/diagram-target.svg")
  --title <value>              diagram title (default: "subnet-simple")
  -e, --types-exclude <value>  Exclude by type, multiple values allowed
  -p, --provider <value>       Filter by provider, multiple values allowed
  -h, --help                   display help for command
```
