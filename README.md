# glacialgoose

Minimal Alpine container with pnpm and zx, using busybox sh instead of bash.

```sh
# Build the image
docker build -t glacialgoose-pnpm .

# Check the image size
docker images glacialgoose-pnpm

# Verify pnpm is installed
docker run --rm glacialgoose-pnpm pnpm --version

# Verify zx is installed
docker run --rm glacialgoose-pnpm zx --version

# Run the demo script
docker run --rm -v "$PWD/demo.mjs:/demo.mjs" glacialgoose-pnpm zx /demo.mjs
```
