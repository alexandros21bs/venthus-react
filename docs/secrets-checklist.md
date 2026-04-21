# Secrets Checklist

Add these values in GitHub Environment Secrets, not in repository files.

## Staging Secrets

- `STAGING_HOST`
- `STAGING_PORT`
- `STAGING_USER`
- `STAGING_SSH_KEY`
- `STAGING_TARGET_PATH`

## Production Secrets

- `PRODUCTION_HOST`
- `PRODUCTION_PORT`
- `PRODUCTION_USER`
- `PRODUCTION_SSH_KEY`
- `PRODUCTION_TARGET_PATH`

## Optional Environment Variables (per environment)

- `VITE_SITE_URL`
- `VITE_SITE_LABEL`
- `VITE_NOINDEX`

## Quick Verification

1. `staging` environment has all `STAGING_*` secrets.
2. `production` environment has all `PRODUCTION_*` secrets.
3. `STAGING_SSH_KEY` and `PRODUCTION_SSH_KEY` include full private key text.
4. No secret values are committed in `.env*` tracked files.
5. Production environment requires manual approval before deploy.
