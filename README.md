# Prosigliere rest blog api

## Docker in development for database

```
docker-compose up -d
```

using pgweb

- http://localhost:8888/
-

## Project setup

```bash
$ pnpm install
$ cp .env.example .env
```

## Compile and run the project

```bash
# development
$ pnpm run dev

# production mode
$ pnpm run start:prod
```

## Run tests

```bash
# unit tests
$ pnpm run test

# e2e tests
$ pnpm run test:e2e

# test coverage
$ pnpm run test:cov
```

## Development

### Prisma usage

- `pnpm prisma migrate dev`
  to generated migrations

- `pnpm prisma db push`
  to push changes on the database

- `pnpm prsma generate`
  to generated codes and types

## Endpoints

User

- **GET `/api/posts`**  
  Returns a list of all blog posts, including their titles and the number of comments associated with each post.

- **POST `/api/posts`**  
  Creates a new blog post.

- **GET `/api/posts/{id}`**  
  Retrieves a specific blog post by its ID, including its title, content, and a list of associated comments.

- **POST `/api/posts/{id}/comments`**  
  Adds a new comment to a specific blog post.

## Stay in touch

- Author - [David Costa](https://github.com/davidcostadev)

## License

Nest is [MIT licensed](https://github.com/nestjs/nest/blob/master/LICENSE).
