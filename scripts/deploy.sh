#!/usr/bin/env bash
# deploy.sh preview|production - build the site and send the result to Vercel.
#
# It builds again from the commit and the lock file that the gates checked: Vercel needs its own form
# of the output. The version of the Vercel program is fixed, but not its own packages, so give it a
# token that reaches this one project and nothing else.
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
