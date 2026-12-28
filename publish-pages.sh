#!/usr/bin/env bash
# Aktualisiert den gh-pages-Branch mit dem aktuellen Inhalt von page/ und pusht ihn.
#
# Veroeffentlicht wird NUR die Quiz-App aus page/:
#   - ohne alle Markdowns (chapter/README.md wird gefiltert)
#   - ohne signs/metadata.js (nur fuer den Fragen-Editor in editor/)
# Der Editor selbst liegt in editor/ neben page/ und wird nie synchronisiert.
# Die oeffentliche README kommt aus README.md (Repo-Root).
#
# Aufruf:  ./publish-pages.sh ["eigene Commit-Nachricht"]
set -euo pipefail
cd "$(dirname "$0")"

BRANCH=gh-pages
MSG="${1:-Quiz-App aktualisiert}"
WORK=$(mktemp -d)

cleanup() {
    git worktree remove --force "$WORK" >/dev/null 2>&1 || rm -rf "$WORK"
    git worktree prune
}
trap cleanup EXIT

if git show-ref --verify --quiet "refs/heads/$BRANCH"; then
    git worktree add "$WORK" "$BRANCH"
else
    echo "Branch $BRANCH existiert nicht – wird als Orphan-Branch neu angelegt."
    git worktree add --detach "$WORK"
    git -C "$WORK" switch --orphan "$BRANCH"
fi

# Alles raus, dann frisch aus page/ synchronisieren (ohne Markdowns)
find "$WORK" -mindepth 1 -maxdepth 1 -not -name .git -exec rm -rf {} +
rsync -a --delete \
    --exclude='.git' \
    --exclude='README.md' \
    --exclude='metadata.js' \
    page/ "$WORK"/
cp README.md "$WORK/README.md"

git -C "$WORK" add -A
if git -C "$WORK" diff --cached --quiet; then
    echo "Keine Aenderungen – nichts zu committen."
else
    git -C "$WORK" commit -m "$MSG"
fi

git -C "$WORK" push -u origin "$BRANCH"
echo "Fertig: $BRANCH gepusht. GitHub Pages aktualisiert sich automatisch."
