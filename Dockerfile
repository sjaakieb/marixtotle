# Coolify-ready — Next.js standalone
FROM node:26-alpine AS base

FROM base AS deps
WORKDIR /app
# better-sqlite3 ships no prebuilt binary for node:26-alpine, so it compiles
# from source via node-gyp (needs Python + a C++ toolchain, deps stage only).
RUN apk add --no-cache python3 make g++
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
# node:26-alpine ships without corepack, so install the pinned pnpm
# directly (keep in sync with `packageManager` in package.json).
RUN npm install -g pnpm@12.17.0 && pnpm install --frozen-lockfile

FROM base AS builder
WORKDIR /app
RUN npm install -g pnpm@12.17.0
COPY --from=deps /app/node_modules ./node_modules
COPY . .
ENV NEXT_TELEMETRY_DISABLED=1
RUN pnpm run build

FROM base AS runner
WORKDIR /app
ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
ENV PORT=3000
ENV HOSTNAME="0.0.0.0"
RUN addgroup --system --gid 1001 nodejs && adduser --system --uid 1001 nextjs \
  && mkdir -p /app/data && chown nextjs:nodejs /app/data
# SQLite lives at /app/data/app.db — mount a persistent volume here
# (Coolify: Service → Storages → Volume, destination path /app/data)
# so reports and admin users survive redeploys.
VOLUME /app/data
COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static
USER nextjs
EXPOSE 3000
HEALTHCHECK --interval=30s --timeout=5s --start-period=20s --retries=3 \
  CMD wget --no-verbose --tries=1 --spider http://127.0.0.1:3000/api/health || exit 1
CMD ["node", "server.js"]
