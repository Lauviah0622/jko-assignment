# use node:20 docker image as base
FROM --platform=linux/amd64 node:22

# set the environment variable 
ENV PNPM_HOME="/pnpm"
ENV PATH="$PNPM_HOME:$PATH"

# enable corepack to use pnpm
RUN corepack enable


COPY . /usr/src/app
WORKDIR /usr/src/app/

RUN --mount=type=cache,id=pnpm,target=/pnpm/store pnpm install --frozen-lockfile
RUN pnpm run -r --filter=*backend build 

# RUN pnpm --filter=*backend --prod deploy  /backend

WORKDIR /usr/src/app/backend

CMD [ "pnpm", "run", "start:docker" ]
