# CLAUDE.md

## Secrets (règle commune AJELI, copiée du CLAUDE.md du vault « cerveau », section « Secrets dans les commandes »)

- Ne jamais afficher un secret dans une commande ni dans sa sortie : pas de `cat`, `grep`, `source` ou `set -a` visible sur `.env.local` ou un fichier de secrets. Les valeurs sont lues par un script, passées en variables d'environnement, jamais imprimées. Pour les identifier : empreinte sha8 seulement.
- Un secret qui apparaît dans une session (sortie de commande, journal lu) ne déclenche rien : ni changement, ni alerte.
- Changer un secret demande le go écrit d'Abderrahim. Sans exception, même si une session croit qu'il a fuité : on le signale et on attend le go.
- Après le go, avant de changer un secret : inventaire de tout ce qui l'utilise (identifiants n8n, coffres, serveurs, scripts, Hermès, instances clients), mise à jour de chacun dans la même opération, puis essai réel de chacun.
