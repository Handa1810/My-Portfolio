#!/usr/bin/env bash
# Build the site and publish dist/ to the gh-pages branch (GitHub Pages serves that branch).
set -euo pipefail
cd "$(dirname "$0")/.."
npm run build
touch dist/.nojekyll
remote=$(git remote get-url origin)
cd dist
git init -q -b gh-pages
git add -A
git -c user.name="Yash Handa" -c user.email="hyash2455@gmail.com" -c commit.gpgsign=false commit -q -m "Deploy $(date -u +%Y-%m-%dT%H:%MZ)"
# Always publish as the personal account, whatever gh's active account is.
git -c credential.https://github.com.helper= \
    -c credential.https://github.com.helper='!f() { GH_TOKEN="$(gh auth token --user Handa1810)" gh auth git-credential "$@"; }; f' \
    push -q -f "$remote" gh-pages
rm -rf .git
echo "Deployed: https://handa1810.github.io/My-Portfolio/"
