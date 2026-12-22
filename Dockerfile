# Black History Month Innovation Summit Website (BHM-website)
# Build: docker build -t bhm-website .
# Run:   docker run -p 3000:3000 bhm-website
FROM node:22-alpine

RUN corepack enable

WORKDIR /app

RUN addgroup -g 1001 -S nodejs && \
    adduser -S appuser -u 1001

COPY . .

RUN pnpm install --frozen-lockfile && pnpm store prune

RUN pnpm run build

RUN chown -R appuser:nodejs /app
USER appuser

EXPOSE 3000

CMD ["pnpm", "run", "preview", "--", "--host", "0.0.0.0", "--port", "3000"]
