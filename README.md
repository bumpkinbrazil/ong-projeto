# ConectaDoa

Projeto Integrador Extensionista II.
Sistema web para uma ONG registrar doadores e doações: API Express com MySQL, login com JWT e telas em Vite+.

## Requisitos

- Node.js 20.6 ou superior
- MySQL

## Como rodar

1. Clone o repositório e instale as dependências:

```bash
git clone https://github.com/bumpkinbrazil/ong-projeto.git
cd ong-projeto
npm install
```

2. Crie o banco e os dados de exemplo (a senha do MySQL é pedida a cada comando):

```bash
mysql -u root -p < database/schema.sql
mysql -u root -p < database/seed.sql
```

3. Crie o arquivo `.env` a partir do modelo e preencha `DB_PASSWORD` e `JWT_SECRET`:

```bash
cp .env.example .env
```

4. Em um terminal, inicie a API:

```bash
npm run api
```

5. Em outro terminal, inicie o front-end:

```bash
npm run dev
```

6. Abra http://localhost:5173

## Usuário de demonstração

- E-mail: `voluntario@exemplo.com`
- Senha: `conectadoa123`
