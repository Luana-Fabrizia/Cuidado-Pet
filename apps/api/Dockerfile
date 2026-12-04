FROM node:24-alpine
WORKDIR /app
RUN apk add --no-cache su-exec
RUN npm install -g pnpm@11.25.0
COPY package.json pnpm-lock.yaml ./
RUN pnpm install --frozen-lockfile --prod
COPY apps/api ./apps/api
COPY apps/web ./apps/web
COPY LogoCuidadoPet.png ./
COPY scripts/backup.mjs ./scripts/backup.mjs
COPY --chmod=755 apps/api/entrypoint.sh /usr/local/bin/cuidado-entrypoint
RUN mkdir /app/data && chown node:node /app/data
USER node
ENV NODE_ENV=production HOST=0.0.0.0 PORT=3001 DATABASE_PATH=/app/data/cuidado-pet.sqlite
EXPOSE 3001
ENTRYPOINT ["cuidado-entrypoint"]
HEALTHCHECK --interval=30s --timeout=5s CMD node -e "fetch('http://127.0.0.1:3001/health').then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))"
CMD ["node", "apps/api/src/server.mjs"]
