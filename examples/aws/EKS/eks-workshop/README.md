# Aws EKS Workshop

See https://www.eksworkshop.com/

## Environment variables

- `EKS_WORKSHOP_CATALOG_MASTER_USERNAME` and `EKS_WORKSHOP_CATALOG_MASTER_USER_PASSWORD`, in `default.env`
- `EKS_WORKSHOP_GITOPS_SSH_VALUE`: an SSH private key. It has several lines, so export it instead of writing it in `default.env`:

```sh
export EKS_WORKSHOP_GITOPS_SSH_VALUE="$(cat ~/.ssh/my-gitops-key)"
```
