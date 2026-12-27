---
id: New
title: gc new
---

The **new** command creates an empty project for AWS, Azure, GCP and Kubernetes.

It asks for the cloud provider and the name of the project, then runs `npm install` in the new project. This downloads the package of the provider, `@grucloud/provider-aws` for instance, which has the code for the next questions: the account, the region, etc.

## Command Options

```sh
gc help new
```

```txt
Usage: gc new [options]

Create a new project

Options:
  -p, --profile <string>  AWS only: The AWS profile (default: "default")
  -h, --help              display help for command
```

## Providers

### AWS

Flowchart for creating a new AWS project:

![gc-new-aws](https://raw.githubusercontent.com/grucloud/grucloud/main/bausaurus/plantuml/gc-new-aws.svg)

Example of the CLI output:

<div>
    <iframe
    data-autoplay
    src="https://asciinema.org/a/daLrxnF4qNuuUksSugIBjmi2F/iframe?autoplay=true&amp;speed=2&amp;loop=true"
    id="asciicast-iframe-13761"
    name="asciicast-iframe-13761"
    scrolling="no"
    style="width: 100%; height: 500px"
    ></iframe>
</div>

### Azure

Flowchart for creating a new Azure project:

![gc-new-azure](https://raw.githubusercontent.com/grucloud/grucloud/main/bausaurus/plantuml/gc-new-azure.svg)

Example of the CLI output:

<div>
    <iframe
    data-autoplay
    src="https://asciinema.org/a/MFw0YToJlA6BpFgUU3LY2LA1D/iframe?autoplay=true&amp;speed=2&amp;loop=true"
    id="asciicast-iframe-13761"
    name="asciicast-iframe-13761"
    scrolling="no"
    style="width: 100%; height: 500px"
    ></iframe>

</div>

### Google

Flowchart for creating a new GCP project:

![gc-new-google](https://raw.githubusercontent.com/grucloud/grucloud/main/bausaurus/plantuml/gc-new-google.svg)

Example of the CLI output:

<div>
    <iframe
    data-autoplay
    src="https://asciinema.org/a/lskiblzLpXqnPsZ5Z1W7Bf2Kd/iframe?autoplay=true&amp;speed=1&amp;loop=true"
    id="asciicast-iframe-13761"
    name="asciicast-iframe-13761"
    scrolling="no"
    style="width: 100%; height: 530px"
    ></iframe>

</div>
