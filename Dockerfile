FROM alpine:3.21

RUN apk add --no-cache nodejs npm
RUN npm install -g pnpm
ENV PNPM_HOME=/usr/local/pnpm
ENV PATH="${PNPM_HOME}/bin:${PATH}"
RUN pnpm add -g zx
