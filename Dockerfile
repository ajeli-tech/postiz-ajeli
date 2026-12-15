# Image Postiz d'AJELI : image officielle + correctifs de serveur/correctifs (code source public, voir README).
# Construite sur le serveur par bin/social correctifs, à chaque changement de version dans config/social.json.
ARG POSTIZ_VERSION
FROM ghcr.io/gitroomhq/postiz-app:${POSTIZ_VERSION}
COPY youtube-autorisations.sh pinterest-bac-a-sable.js pinterest-bac-a-sable.test.js /tmp/
RUN sh /tmp/youtube-autorisations.sh && node /tmp/pinterest-bac-a-sable.js && node /tmp/pinterest-bac-a-sable.test.js && rm /tmp/youtube-autorisations.sh /tmp/pinterest-bac-a-sable*
