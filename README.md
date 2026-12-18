# Postiz, AJELI modifications

This repository publishes the source of the changes AJELI makes to [Postiz](https://github.com/gitroomhq/postiz-app) (AGPL-3.0), as required by the AGPL for software offered over a network. AJELI runs this modified Postiz at https://social.ajeli.com.

Base: `ghcr.io/gitroomhq/postiz-app:v2.30.0`, unmodified except for the files below.

## Changes

`youtube-autorisations.sh`: the YouTube connector only requests the OAuth scopes it uses. It removes `https://www.googleapis.com/auth/youtube`, `youtube.force-ssl` and `youtubepartner` from the fixed scope list of `youtube.provider.js` (backend and orchestrator builds). The connector keeps `userinfo.profile`, `userinfo.email`, `youtube.readonly`, `youtube.upload` and `yt-analytics.readonly`, which cover every call it makes: `userinfo.get`, `channels.list`, `videos.insert`, `thumbnails.set`, `videos.list` and YouTube Analytics `reports.query`.

`pinterest-bac-a-sable.js`: optional sandbox mode for the Pinterest connector, because Pinterest only accepts Pins created by a Trial access app on its API Sandbox. When `PINTEREST_SANDBOX=true` and `PINTEREST_SANDBOX_TOKEN` are set, listing boards and creating Pins go to `https://api-sandbox.pinterest.com` with that token. Without these variables the original code runs unchanged. The OAuth connection is not modified. `pinterest-bac-a-sable.test.js` checks both modes while the image is built.

`Dockerfile`: builds the image from the official one and applies the changes. The build fails if the expected code is not found, so a Postiz update never ships without the change being reviewed.

```sh
docker build --build-arg POSTIZ_VERSION=v2.30.0 -t postiz-app:v2.30.0-ajeli2 .
```

## License

AGPL-3.0, same as Postiz. Contact: alfred@ajeli.com.
