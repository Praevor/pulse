FROM node:26-slim AS builder
WORKDIR /app

RUN npm install -g corepack && corepack enable && corepack prepare pnpm@latest --activate

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN pnpm install --frozen-lockfile

COPY . .

ENV DATABASE_URL=postgres://im:a@placeholder:5432/pulse
ENV API_KEY=test
ENV SECRET=test
ENV ORIGIN=http://localhost:1234
ENV BETTER_AUTH_SECRET=test
ENV DISCORD_CLIENT_ID=test
ENV DISCORD_CLIENT_SECRET=test

RUN pnpm build

FROM node:26-slim AS runner
WORKDIR /app

COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/build ./build
COPY --from=builder /app/package.json ./
COPY --from=builder /app/drizzle.config.ts ./
COPY --from=builder /app/drizzle ./drizzle
COPY run.sh ./

CMD ["sh", "./run.sh"]