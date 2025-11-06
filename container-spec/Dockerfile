# Build Stage
FROM node:16.20.2 AS build
WORKDIR /usr/src/app

# Copy files for better layer caching.
COPY package.json yarn.lock lerna.json babel.config.js tsconfig.json ./
COPY packages ./packages
COPY container-spec ./container-spec

# Install lerna and dependencies (using yarn workspaces)
RUN npm install -g lerna@6 \
    && yarn install --frozen-lockfile

# Run build
RUN lerna bootstrap \
    && yarn run build:mf:prod:integrated

# Runtime Stage (Ubuntu/Nginx)
FROM ubuntu:latest AS final

# OCI Labels for image metadata
LABEL org.opencontainers.image.source="https://dev.azure.com/centriahealthcare/CareConnect%202.0/_git/Centria.Family.Connect.WebApp" \
    org.opencontainers.image.description="Centria Family Connect WebApp - static assets served via Nginx" \
    maintainer="DevOps Team"

# Set environment for non-interactive install
ENV DEBIAN_FRONTEND=noninteractive

# Step 1: Package Installation
RUN set -eux; \
    \
    # Update package lists
    apt-get update; \
    \
    # Install Nginx and necessary packages.
    apt-get install -y --no-install-recommends \
        nginx-extras \
        libexpat1 \
        libgssapi-krb5-2 \
        libk5crypto3 \
        libkrb5-3 \
        libkrb5support0 \
        wget; \
    \
    # Clean up packages to reduce final image size.
    apt-get autoremove -y; \
    apt-get clean; \
    rm -rf /var/lib/apt/lists/*;

# Step 2: Configure Nginx directories and permissions.
RUN set -eux; \
    # Ensure 'nginx' user (UID 101) exists.
    groupadd --system --gid 101 nginx || true; \
    useradd --system --uid 101 --gid 101 --no-create-home --shell /bin/false nginx || true; \
    \
    # Set correct ownership for cache/run directories
    install -d -o 101 -g 101 \
        /var/lib/nginx/body \
        /var/lib/nginx/proxy \
        /var/lib/nginx/fastcgi \
        /var/lib/nginx/scgi \
        /var/lib/nginx/uwsgi \
        /var/run/nginx \
        /var/cache/nginx;

# Copy application files and config
EXPOSE 8080
COPY --from=build /usr/src/app/container-spec/default.conf /etc/nginx/nginx.conf
COPY --from=build /usr/src/app/packages/app-shell/dist/ /usr/share/nginx/html

# Set non-root service user
USER 101

# Healthcheck to verify the web server is responsive.
HEALTHCHECK --interval=30s --timeout=3s --start-period=10s --retries=3 \
    CMD wget -q -O /dev/null http://localhost:8080/ || exit 1

# Default command to run Nginx in the foreground.
CMD ["nginx", "-g", "daemon off;"]