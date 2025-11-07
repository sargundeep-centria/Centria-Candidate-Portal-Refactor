# Build Stage
FROM node:20-alpine AS build
WORKDIR /usr/src/app

# Install pnpm
RUN npm install -g pnpm@latest

# Copy package files for better layer caching
COPY package.json pnpm-lock.yaml* .pnpmrc* ./

# Install dependencies
RUN pnpm install --no-frozen-lockfile

# Copy source code and configuration files
COPY . .

# Run build
RUN pnpm run build

# Runtime Stage (Ubuntu/Nginx)
FROM ubuntu:latest AS final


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
COPY --from=build /usr/src/app/dist/ /usr/share/nginx/html

# Set non-root service user
USER 101

# Healthcheck to verify the web server is responsive.
HEALTHCHECK --interval=30s --timeout=3s --start-period=10s --retries=3 \
    CMD wget -q -O /dev/null http://localhost:8080/ || exit 1

# Default command to run Nginx in the foreground.
CMD ["nginx", "-g", "daemon off;"]