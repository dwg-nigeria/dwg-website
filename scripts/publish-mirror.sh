#!/usr/bin/env bash
# Publishes a read-only copy of this repo (main branch) to https://dwg-git-mirror.vercel.app/dwg.git
# so the "Sync from build mirror" GitHub Action can fast-forward GitHub main to it.
# Only needed while the build workspace cannot push to GitHub directly.
# Usage: VERCEL_TOKEN=... scripts/publish-mirror.sh
set -euo pipefail
ROOT="$(git rev-parse --show-toplevel)"
WORK="$(mktemp -d)"
git clone -q --bare --single-branch --branch main "$ROOT" "$WORK/public/dwg.git"
(cd "$WORK/public/dwg.git" && git repack -adq && git update-server-info)
cat > "$WORK/vercel.json" <<'JSON'
{"framework": null, "buildCommand": "", "outputDirectory": "public",
 "headers": [{"source": "/(.*)", "headers": [{"key": "Cache-Control", "value": "no-store"}]}]}
JSON
printf ".env*\n.vercel\n" > "$WORK/.vercelignore"
cd "$WORK"
vercel link --yes --project dwg-git-mirror --scope tayoc-7278 --token "$VERCEL_TOKEN" >/dev/null
vercel deploy --prod --yes --token "$VERCEL_TOKEN" --scope tayoc-7278 >/dev/null
echo "Mirror published at $(git -C "$WORK/public/dwg.git" rev-parse --short main)"
rm -rf "$WORK"
