# SSM Parameter SecureString

`gc gencode` never writes the value of a `SecureString` in `resources.js`: it comes from an environment variable, set in `default.env`.

The value of this example is not a secret. Do not commit the `default.env` of your own project.
