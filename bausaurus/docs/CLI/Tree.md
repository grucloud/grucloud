---
id: Tree
title: gc tree
---

The **tree** command generates a mind map tree of the target resources as an SVG file.

```
gc tree
```

The diagram is rendered by [@grucloud/mindmap](https://github.com/grucloud/mindmap), a plain JavaScript renderer for the [PlantUML mind map](https://plantuml.com/mindmap-diagram) syntax. Java and plantuml.jar are not required.

## Help

```sh
gc tree --help
```

```txt
Output the target resources as a mind map tree

Options:
  --svg-file <svgFile>    output filename for the resource mind map (default:
                          "artifacts/resources-mindmap.svg")
  --title <value>         title (default: "multi")
  -f, --full              display resources name
  -p, --provider <value>  Filter by provider, multiple values allowed
  -h, --help              display help for command
```

## Example

### Alias

```sh
gc t
```

A kubernetes cluster running on AWS EKS:

![tree-eks](https://raw.githubusercontent.com/grucloud/grucloud/main/examples/starhackit/eks-lean/resources-mindmap.svg)

### Full

```sh
gc tree --full --svg-file resources-all-mindmap.svg
```

![tree-eks](https://raw.githubusercontent.com/grucloud/grucloud/main/examples/starhackit/eks-lean/resources-all-mindmap.svg)
