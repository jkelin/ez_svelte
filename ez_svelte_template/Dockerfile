# Standard Bun runtime image for the SvelteKit adapter output.
FROM oven/bun:1 AS builder

WORKDIR /app

COPY package.json bun.lock ./
RUN bun install --frozen-lockfile --linker isolated --ignore-scripts

COPY . .

ENV NODE_ENV=production
RUN bunx svelte-kit sync && bun run build

FROM oven/bun:1-slim AS runner

WORKDIR /app/build

# svelte-adapter-bun runtime configuration — override at deploy time.
# https://github.com/gornostay25/svelte-adapter-bun#environment-variables
# Also supported: SOCKET_PATH, ADDRESS_HEADER, PROTOCOL_HEADER, HOST_HEADER, PORT_HEADER
ENV NODE_ENV=production \
    HOST=0.0.0.0 \
    PORT=3000 \
    ORIGIN=http://localhost:3000 \
    XFF_DEPTH=1 \
    BODY_SIZE_LIMIT=512K \
    IDLE_TIMEOUT=10

COPY --from=builder /app/build ./

EXPOSE 3000

USER bun

CMD ["bun", "run", "./index.js"]
