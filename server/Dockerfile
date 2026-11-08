# syntax=docker/dockerfile:1
# Kalan Nafa account server: Node 24, no npm dependencies. Build context: the repository root.
FROM node:24-alpine
ENV NODE_ENV=production NODE_NO_WARNINGS=1 KN_DB=/data/kalan-nafa.db KN_HOST=0.0.0.0
WORKDIR /app
# su-exec: start as root only to give the data disk to the "node" user (hosting disks are often mounted as root),
# then run the server as "node".
RUN apk add --no-cache su-exec
# Only what the server needs: its sources and the shared learner engine (progress merge).
COPY server/src ./server/src
COPY server/bin ./server/bin
COPY server/package.json ./server/package.json
COPY platform/engine/srs.js platform/engine/learner.js ./platform/engine/
RUN mkdir -p /data && chown node:node /data
VOLUME ["/data"]
EXPOSE 8787
CMD ["sh", "-c", "chown -R node:node /data 2>/dev/null; exec su-exec node node server/src/index.js"]
