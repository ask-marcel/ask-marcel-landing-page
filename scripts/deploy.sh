#!/usr/bin/env bash
# deploy.sh preview|production - build the site and send that exact build to Vercel.
#
# CI runs it after the gates. It needs VERCEL_TOKEN, VERCEL_ORG_ID and VERCEL_PROJECT_ID in the
# environment and stops before any network call when one is missing.
set -euo pipefail

target="${1:-}"
case "$target" in
  preview | production) ;;
  *)
    echo "deploy: say preview or production" >&2
    exit 2
    ;;
esac
for name in VERCEL_TOKEN VERCEL_ORG_ID VERCEL_PROJECT_ID; do
  if [ -z "${!name:-}" ]; then
    echo "deploy: $name is not set" >&2
    exit 2
  fi
done

flag=()
if [ "$target" = production ]; then flag=(--prod); fi
vercel() { bunx vercel@69.7.0 "$@" --token="$VERCEL_TOKEN"; }

vercel pull --yes --environment="$target"
vercel build "${flag[@]}"
vercel deploy --prebuilt "${flag[@]}"
