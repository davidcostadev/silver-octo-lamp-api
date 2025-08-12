### Register

```sh
curl -s -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"David Costa","email":"davidcostadev@gmail.com","password":"Password@123"}' \
| grep -o '"token" *: *"[^"]*"' \
| sed 's/.*"token" *: *"\([^"]*\)".*/\1/'
```

### Login

```
TOKEN=$(curl -s -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"davidcostadev@gmail.com","password":"Password@123"}' \
| grep -o '"token" *: *"[^"]*"' \
| sed 's/.*"token" *: *"\([^"]*\)".*/\1/')

export TOKEN
```

### Create one post

```
curl -s -X POST http://localhost:3000/api/posts \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{"title":"7 title","content":"asdasdasdasd"}'
```
