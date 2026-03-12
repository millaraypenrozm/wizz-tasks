# ---- Build Stage ----
# Use Node 20 Alpine (lightweight Linux) as base
FROM node:20-alpine AS builder

WORKDIR /app

# Copy package files first (Docker layer caching optimization)
# If package.json hasn't changed, Docker won't re-run npm install
COPY package*.json ./

# Install ALL dependencies (including devDependencies needed for build)
RUN npm install

# Copy all source code
COPY . .

# Compile TypeScript to JavaScript
RUN npm run build

# ---- Production Stage ----
# Start fresh with a clean image (no devDependencies, no TypeScript source)
FROM node:20-alpine AS production

WORKDIR /app

COPY package*.json ./

# Only install production dependencies (smaller image)
RUN npm install --only=production

# Copy compiled JavaScript from the builder stage
COPY --from=builder /app/dist ./dist

# Expose the port the app runs on
EXPOSE 3000

# Start the compiled app
CMD ["node", "dist/main"]
