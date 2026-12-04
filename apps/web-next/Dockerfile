FROM node:24-alpine AS build
WORKDIR /app
RUN npm install -g pnpm@11.25.0
COPY package.json pnpm-lock.yaml ./
RUN pnpm install --frozen-lockfile
COPY apps/web-next ./apps/web-next
COPY scripts/next.mjs ./scripts/next.mjs
ARG API_ORIGIN=http://api:3001
ENV API_ORIGIN=$API_ORIGIN NEXT_TELEMETRY_DISABLED=1
RUN pnpm build:web

FROM node:24-alpine
WORKDIR /app
COPY --from=build --chown=node:node /app/apps/web-next/.next/standalone ./
COPY --from=build --chown=node:node /app/apps/web-next/.next/static ./apps/web-next/.next/static
RUN mv apps/web-next/server.js apps/web-next/server.cjs
USER node
ENV NODE_ENV=production HOSTNAME=0.0.0.0 PORT=3000 NEXT_TELEMETRY_DISABLED=1
EXPOSE 3000
HEALTHCHECK --interval=30s --timeout=5s CMD node -e "fetch('http://127.0.0.1:3000/health').then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))"
CMD ["node", "apps/web-next/server.cjs"]
