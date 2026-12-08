# Image Postiz d'AJELI : image officielle + correctifs de serveur/correctifs (code source public, voir README).
# Construite sur le serveur par bin/social correctifs, à chaque changement de version dans config/social.json.
ARG POSTIZ_VERSION
FROM ghcr.io/gitroomhq/postiz-app:${POSTIZ_VERSION}
COPY youtube-autorisations.sh /tmp/
RUN sh /tmp/youtube-autorisations.sh && rm /tmp/youtube-autorisations.sh
