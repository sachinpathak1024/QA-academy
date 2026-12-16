FROM node:24-alpine
WORKDIR /shop
COPY . .
RUN mkdir -p /data && chown node:node /data
USER node
ENV DATA_DIR=/data
EXPOSE 4001
CMD ["node", "server.mjs"]
