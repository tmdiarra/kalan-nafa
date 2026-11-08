# syntax=docker/dockerfile:1

# -------------------------------------------------------------
# Stage 1: Build & Verification Stage
# -------------------------------------------------------------
FROM node:24-alpine AS builder

WORKDIR /app

# Node 24 (tests, account server checks) and Python 3 (build.py)
RUN apk add --no-cache python3

# Copy project source code
COPY . .

# Compile all level modules, hub, family space and bundles into dist/
RUN python3 build.py

# Execute build integrity checks and engine unit tests to validate the build
RUN node tests/check.js && node tests/run-all.js

# -------------------------------------------------------------
# Stage 2: Production Nginx Server
# -------------------------------------------------------------
FROM nginx:1.27-alpine AS runner

# Install curl for container health checks
RUN apk add --no-cache curl

# Remove default nginx static site
RUN rm -rf /usr/share/nginx/html/*

# Copy custom optimized Nginx configuration
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copy built distribution from builder stage
COPY --from=builder /app/dist /usr/share/nginx/html

# Expose web server port
EXPOSE 80

# Container healthcheck
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
    CMD curl -f http://localhost:80/ || exit 1

# Start Nginx in foreground
CMD ["nginx", "-g", "daemon off;"]

