FROM node:22-alpine AS build
WORKDIR /app

RUN npm install -g pnpm@10

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN pnpm install --frozen-lockfile

COPY . .

ARG VITE_API_SERVICE
RUN if [ -n "$VITE_API_SERVICE" ]; then echo "VITE_API_SERVICE=$VITE_API_SERVICE" > .env; fi
RUN pnpm build

FROM nginxinc/nginx-unprivileged:stable-alpine AS runtime

COPY docker/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 8000
