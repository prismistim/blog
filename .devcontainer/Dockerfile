FROM oven/bun:1-debian

RUN apt-get update \
    && apt-get install -y --no-install-recommends \
      git \
      openssh-client \
      curl \
      bash \
    && rm -rf /var/lib/apt/lists/*
