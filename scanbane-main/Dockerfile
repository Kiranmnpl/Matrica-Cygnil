# Build stage for the Node.js application
FROM node:20-slim AS node-build

WORKDIR /app

# Copy package files and install dependencies
COPY package*.json ./
RUN npm ci

# Copy source files
COPY . .

# Build TypeScript files
RUN npm run build

# Final stage - combine Node.js and Python
FROM python:3.11-slim AS final

# Install dependencies for running Node.js
RUN apt-get update && apt-get install -y --no-install-recommends \
    curl \
    ffmpeg \
    libmagic1 \
    nginx \
    ca-certificates \
    gnupg \
    && curl -fsSL https://deb.nodesource.com/setup_20.x | bash - \
    && apt-get install -y nodejs \
    && apt-get clean \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /app

# Copy Node.js app from build stage
COPY --from=node-build /app/node_modules ./node_modules
COPY --from=node-build /app/package*.json ./
COPY --from=node-build /app/dist ./dist
COPY --from=node-build /app/client ./client
COPY --from=node-build /app/server ./server
COPY --from=node-build /app/db ./db
COPY --from=node-build /app/shared ./shared

# Copy Python requirements and install
COPY server/python_services/requirements.txt ./server/python_services/
RUN pip install --no-cache-dir -r ./server/python_services/requirements.txt

# Create necessary directories
RUN mkdir -p temp_uploads temp_downloads logs

# Set environment variables
ENV NODE_ENV=production
ENV PORT=5000

# Expose the application port
EXPOSE 5000

# Health check
HEALTHCHECK --interval=30s --timeout=30s --start-period=5s --retries=3 \
  CMD curl -f http://localhost:5000/api/health || exit 1

# Start the application
CMD ["npm", "start"]