#!/usr/bin/env bash
# Aktualisiert den gh-pages-Branch mit dem aktuellen Inhalt von page/ und pusht ihn.
#
# Veroeffentlicht wird NUR die Quiz-App:
#   - ohne editor.html / editor.js (internes Werkzeug)
#   - ohne signs-manifest.js (nur fuer den Editor)
#   - ohne alle Markdowns (README.md in page/ und kategorien/ wird gefiltert)
# Die oeffentliche README kommt aus README.public.md (Repo-Root).
#
# Aufruf:  ./publish-pages.sh ["eigene Commit-Nachricht"]
set -euo pipefail
cd "$(dirname "$0")"

BRANCH=gh-pages
MSG="${1:-Quiz-App aktualisiert}"
WORK=$(mktemp -d)

cleanup() {
    git worktree remove --force "$WORK" >/dev/null 2>&1 || rm -rf "$WORK"
}
trap cleanup EXIT

if git show-ref --verify --quiet "refs/heads/$BRANCH"; then
    git worktree add "$WORK" "$BRANCH"
else
    echo "Branch $BRANCH existiert nicht – wird als Orphan-Branch neu angelegt."
    git worktree add --detach "$WORK"
    git -C "$WORK" switch --orphan "$BRANCH"
fi

# Alles raus, dann frisch aus page/ synchronisieren (ohne Editor/Manifest/Markdowns)
find "$WORK" -mindepth 1 -maxdepth 1 -not -name .git -exec rm -rf {} +
rsync -a --delete \
    --exclude='.git' \
    --exclude='editor.html' \
    --exclude='editor.js' \
    --exclude='signs-manifest.js' \
    --exclude='README.md' \
    page/ "$WORK"/
cp README.public.md "$WORK/README.md"

git -C "$WORK" add -A
if git -C "$WORK" diff --cached --quiet; then
    echo "Keine Aenderungen – nichts zu committen."
else
    git -C "$WORK" commit -m "$MSG"
fi

git -C "$WORK" push -u origin "$BRANCH"
echo "Fertig: $BRANCH gepusht. GitHub Pages aktualisiert sich automatisch."
