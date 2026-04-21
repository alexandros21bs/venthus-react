# Deployment Guide (Staging-First)

## Branch Strategy

- `main`: stable source branch.
- `staging`: staging deployment branch.
- Feature branches: open PRs into `staging` first.

## Workflow Overview

- CI: `.github/workflows/ci.yml`
  - Runs on `push` and `pull_request`.
  - Installs dependencies and runs `npm run build`.

- Staging deploy: `.github/workflows/deploy-staging.yml`
  - Trigger: push to `staging` and manual `workflow_dispatch`.
  - Uses GitHub Environment: `staging`.
  - Uses concurrency group `deploy-staging` with cancel-in-progress enabled.
  - Builds with staging mode (`npm run build:staging`).
  - Uploads `dist` as `venthus-dist-staging` artifact.
  - Deploys via native SSH + rsync shell steps:
    - create `~/.ssh`
    - write private key from `STAGING_SSH_KEY`
    - set key permissions (`chmod 600`)
    - populate `known_hosts` with `ssh-keyscan`
    - ensure remote target directory exists (`mkdir -p`)
    - sync `dist/` to remote target path with `rsync -az --delete`

- Production deploy: `.github/workflows/deploy-production.yml`
  - Trigger: manual-only (`workflow_dispatch`).
  - Uses GitHub Environment: `production`.
  - Uses concurrency group `deploy-production`.
  - Builds production mode (`npm run build`).
  - Uploads `dist` as `venthus-dist-production` artifact.
  - Deploys via the same native SSH + rsync pattern, with production-only secrets.
  - Remains manual-only (no push-to-main auto deploy).

## GitHub Environments Required

Create these GitHub Environments:

- `staging`
- `production`

Recommended protection:

- `staging`: optional approvals.
- `production`: required reviewer approvals before run.

## Required Environment Secrets

Staging:

- `STAGING_HOST`
- `STAGING_PORT`
- `STAGING_USER`
- `STAGING_SSH_KEY`
- `STAGING_TARGET_PATH`

Production:

- `PRODUCTION_HOST`
- `PRODUCTION_PORT`
- `PRODUCTION_USER`
- `PRODUCTION_SSH_KEY`
- `PRODUCTION_TARGET_PATH`

Optional site env values:

- `VITE_SITE_URL`
- `VITE_SITE_LABEL`
- `VITE_NOINDEX`

Notes:

- Keep all host/user/key/path values in Environment Secrets only.
- Do not commit `.env`, `.env.staging`, or `.env.production`.
- No host-specific hardcoding should be placed in workflows.

## Environment Files

- `.env.example` (development defaults)
- `.env.staging.example` (staging defaults)
- `.env.production.example` (production defaults)

Copy examples to real local files (not committed):

- `.env`
- `.env.staging`
- `.env.production`

## Local Commands

- Development: `npm run dev`
- Production build: `npm run build`
- Staging build: `npm run build:staging`
- Preview build output: `npm run preview`
- Preview staging output: `npm run preview:staging`

## Staging First Test Deploy

1. Create GitHub Environment `staging` and add all `STAGING_*` secrets.
2. Push current code to branch `staging`.
3. Open Actions and verify `Deploy Staging` run succeeds.
4. Verify remote server contents at `STAGING_TARGET_PATH`.
5. Validate website behavior on staging URL.

## Safe Production Deploy Later

1. Create GitHub Environment `production` and add all `PRODUCTION_*` secrets.
2. Require approvals in `production` environment protection.
3. Run `Deploy Production` manually via `workflow_dispatch` only.
4. Approve and execute deployment.
5. Validate production site and rollback readiness.

This architecture keeps staging and production separated, uses environment-scoped secrets, and prevents accidental automatic production deploys.
