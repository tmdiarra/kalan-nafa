# syntax=docker/dockerfile:1
# Kalan Nafa account server: Node 24, no npm dependencies. Build context: the repository root.
FROM node:24-alpine
ENV NODE_ENV=production NODE_NO_WARNINGS=1
WORKDIR /app
# Only what the server needs: its sources and the shared learner engine (progress merge).
COPY server/src ./server/src
COPY server/bin ./server/bin
COPY server/package.json ./server/package.json
COPY platform/engine/srs.js platform/engine/learner.js ./platform/engine/
RUN mkdir -p /data && chown node:node /data
USER node
VOLUME ["/data"]
EXPOSE 8787
CMD ["node", "server/src/index.js"]
