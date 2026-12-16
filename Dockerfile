# The app: builds the web pages, then runs the server. No packages are needed at run time.
FROM node:24-alpine AS web
WORKDIR /web
COPY web/package.json web/package-lock.json ./
RUN npm ci --no-audit --no-fund
COPY web .
RUN npm run build

FROM node:24-alpine
WORKDIR /app
COPY server server
COPY content content
COPY shoplab/bugs.json shoplab/bugs.json
COPY --from=web /web/dist web/dist
RUN mkdir /data && chown node:node /data
USER node
ENV HOST=0.0.0.0 DATA_DIR=/data
EXPOSE 4000
HEALTHCHECK --interval=20s --timeout=3s --start-period=5s CMD wget -qO- http://127.0.0.1:4000/api/health || exit 1
CMD ["node", "server/index.mjs"]
