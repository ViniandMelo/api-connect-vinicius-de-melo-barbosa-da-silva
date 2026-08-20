# API Connect

## Objetivo

A API Connect e uma API RESTful para gerenciamento de usuarios. Ela permite listar, cadastrar, consultar, atualizar e remover usuarios por meio de endpoints HTTP.

Os dados sao armazenados em memoria, em um array JavaScript. Por isso, os registros retornam ao estado inicial quando o servidor e reiniciado.

## Tecnologias utilizadas

- Node.js
- Express 5
- JavaScript (CommonJS)
- Nodemon para desenvolvimento

## Estrutura do projeto

```text
api-conect/
├── server.js
├── package.json
├── .gitignore
└── src/
    ├── controllers/
    │   └── userController.js
    ├── data/
    │   └── users.js
    └── routes/
        └── userRoutes.js
```

## Pre-requisitos

- Node.js instalado
- npm instalado

## Execucao local

1. Abra o terminal na raiz do projeto:

   ```bash
   cd caminho/para/api-conect
   ```

2. Instale as dependencias:

   ```bash
   npm install
   ```

3. Inicie o servidor em modo de desenvolvimento:

   ```bash
   npx nodemon server.js
   ```

   Alternativamente, o servidor pode ser iniciado diretamente com:

   ```bash
   node server.js
   ```

4. Quando o servidor estiver ativo, a API estara disponivel em:

   ```text
   http://localhost:3000
   ```

5. Para interromper o servidor, pressione `Ctrl+C` no terminal.

## Endpoints

### Rota de status

| Metodo | Rota | Descricao | Sucesso |
|---|---|---|---|
| GET | `/` | Verifica se a API esta em funcionamento | `200 OK` |

Resposta:

```json
{
  "message": "API Connect rodando com sucesso!"
}
```

### Usuarios

| Metodo | Rota | Descricao | Sucesso | Erro |
|---|---|---|---|---|
| GET | `/users` | Lista todos os usuarios | `200 OK` | - |
| POST | `/users` | Cadastra um novo usuario | `201 Created` | `400 Bad Request` |
| GET | `/users/:id` | Busca um usuario pelo ID | `200 OK` | `404 Not Found` |
| PUT | `/users/:id` | Atualiza os dados de um usuario | `200 OK` | `404 Not Found` |
| DELETE | `/users/:id` | Remove um usuario | `200 OK` | `404 Not Found` |

### GET `/users`

Lista todos os usuarios cadastrados em memoria.

Resposta `200 OK`:

```json
[
  {
    "id": 1,
    "name": "Ana Silva",
    "email": "ana.silva@exemplo.com"
  },
  {
    "id": 2,
    "name": "Carlos Eduardo",
    "email": "carlos.eduardo@exemplo.com"
  }
]
```

Exemplo com cURL:

```bash
curl.exe http://localhost:3000/users
```

### POST `/users`

Cadastra um usuario. Os campos `name` e `email` sao obrigatorios. O e-mail precisa ter um formato valido.

Corpo da requisicao:

```json
{
  "name": "Mariana Souza",
  "email": "mariana.souza@exemplo.com"
}
```

Resposta `201 Created`:

```json
{
  "data": {
    "id": 3,
    "name": "Mariana Souza",
    "email": "mariana.souza@exemplo.com"
  }
}
```

Resposta `400 Bad Request` quando faltar um campo obrigatorio:

```json
{
  "error": "Os campos \"name\" e \"email\" são obrigatórios para realizar o cadastro."
}
```

Resposta `400 Bad Request` para e-mail invalido:

```json
{
  "error": "O e-mail fornecido possui um formato inválido."
}
```

Exemplo com cURL:

```bash
curl.exe -X POST http://localhost:3000/users ^
  -H "Content-Type: application/json" ^
  -d "{\"name\":\"Mariana Souza\",\"email\":\"mariana.souza@exemplo.com\"}"
```

### GET `/users/:id`

Busca um usuario pelo ID informado na URL.

Exemplo:

```bash
curl.exe http://localhost:3000/users/1
```

Resposta `200 OK`:

```json
{
  "id": 1,
  "name": "Ana Silva",
  "email": "ana.silva@exemplo.com"
}
```

Se o ID nao existir, a API retorna `404 Not Found`:

```json
{
  "message": "Usuário não encontrado"
}
```

### PUT `/users/:id`

Atualiza os dados de um usuario existente. O `id` e preservado. Os campos enviados no corpo substituem os valores atuais.

Corpo da requisicao:

```json
{
  "name": "Ana Atualizada",
  "email": "ana.atualizada@exemplo.com"
}
```

Resposta `200 OK`:

```json
{
  "id": 1,
  "name": "Ana Atualizada",
  "email": "ana.atualizada@exemplo.com"
}
```

Exemplo com cURL:

```bash
curl.exe -X PUT http://localhost:3000/users/1 ^
  -H "Content-Type: application/json" ^
  -d "{\"name\":\"Ana Atualizada\",\"email\":\"ana.atualizada@exemplo.com\"}"
```

Se o ID nao existir, a API retorna `404 Not Found`:

```json
{
  "message": "Usuário não encontrado"
}
```

### DELETE `/users/:id`

Remove um usuario pelo ID.

Exemplo com cURL:

```bash
curl.exe -X DELETE http://localhost:3000/users/2
```

Resposta `200 OK`:

```json
{
  "message": "Usuário removido com sucesso"
}
```

Se o ID nao existir, a API retorna `404 Not Found`:

```json
{
  "message": "Usuário não encontrado"
}
```

## Observacoes

- A API utiliza `express.json()` para interpretar corpos de requisicoes em JSON.
- O ID dos novos usuarios e gerado automaticamente pelo modulo `src/data/users.js`.
- Como nao ha banco de dados configurado, as alteracoes existem somente enquanto o servidor estiver em execucao.
- O script `npm test` ainda nao possui testes automatizados configurados.
