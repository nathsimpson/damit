# DamIt!

“The internal API reservoir.”

This project was created using `bun init` in bun v1.2.20. [Bun](https://bun.com) is a fast all-in-one JavaScript runtime.

To install dependencies:

```sh
bun install
```

To run the development server, you will need to run Redis separately.

```sh
bun run start
```

To build a docker image:

```sh
docker build --pull -t nathsimpson/damit .

docker buildx build \
  --platform linux/amd64 \
  -t nathsimpson/damit:latest \
  .
```

```sh
docker compose up
```

```sh
docker push nathsimpson/damit
```
