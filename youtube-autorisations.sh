#!/bin/sh
# Correctif AJELI de Postiz (AGPL-3.0) : le connecteur YouTube ne demande plus que les autorisations
# qu'il utilise. Retire youtube, youtube.force-ssl et youtubepartner de la liste fixe (this.scopes),
# qui sert aussi au contrôle checkScopes. Exception validée par Abderrahim le 08/12/2026 (vérification Google).
# Échoue si le code attendu n'est pas trouvé : une mise à jour de Postiz l'aura changé, le correctif est à revoir.
set -eu
n=0
for f in $(grep -rl --include=youtube.provider.js "auth/youtubepartner" /app/apps 2>/dev/null); do
  for s in youtube youtube.force-ssl youtubepartner; do
    grep -q "^ *'https://www.googleapis.com/auth/$s',\$" "$f" || { echo "ligne $s introuvable dans $f"; exit 1; }
    sed -i "\#^ *'https://www.googleapis.com/auth/$s',\$#d" "$f"
  done
  for s in youtube.readonly youtube.upload yt-analytics.readonly userinfo.profile userinfo.email; do
    grep -q "auth/$s'" "$f" || { echo "$s manquante après correctif dans $f"; exit 1; }
  done
  ! grep -q -E "auth/(youtube|youtube\.force-ssl|youtubepartner)'" "$f" || { echo "autorisation large restante dans $f"; exit 1; }
  n=$((n+1)); echo "corrigé : $f"
done
[ "$n" -ge 2 ] || { echo "seulement $n fichier(s) corrigé(s), 2 attendus (backend, orchestrator)"; exit 1; }
