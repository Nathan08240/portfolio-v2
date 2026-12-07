# --- Build du site statique ---
FROM node:22-alpine AS build
RUN corepack enable
WORKDIR /app
COPY package.json pnpm-lock.yaml ./
RUN pnpm install --frozen-lockfile
COPY . .
# Adresse publique du site (sitemap, balises de partage). À définir dans Coolify.
ARG SITE_URL
ENV SITE_URL=$SITE_URL
RUN pnpm build

# --- Service des fichiers ---
FROM nginx:1.29-alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
# Même port que l'ancienne version, pour ne rien changer dans Coolify
EXPOSE 3000
