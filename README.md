# Sistema Médico — Cadastro e Atendimento de Pacientes

API REST para CRUD de pacientes no MySQL (Backend), com controle do status de atendimento (**não atendido → em atendimento → atendido**), e um painel simples para acessá-la (Frontend).

## 1. Pré-requisitos:
1. Ter o **node** instalado. Para fazer o download acesse https://nodejs.org/pt/download . Prefira o download de uma versão LTS.
2. Ter um banco **MySQL** instalado. Para fazer o download acesse https://dev.mysql.com/downloads/. Pode usar também o **MariaDB**, que é instalado com o XAMPP, disponível em https://www.apachefriends.org/pt_br/index.html.

Para executar este código siga os passos abaixo:

## 2. Instalar dependências e configurar o ambiente
1. Abra um shell (cmd, git bash ou PowerShell) dentro da pasta do projeto.
2. Instale as dependências:
```
npm install
```
3. Crie uma cópia do arquivo `.env-modelo` com o nome `.env` (o ponto `.` faz parte do nome do arquivo).
4. Edite o conteúdo do arquivo `.env` com os valores do seu ambiente:
```
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=sua_senha
DB_NAME=clinica
PORT=3000
```

## 3. Criar a base de dados

Escolha **uma** das duas formas abaixo:

### A. Usando migrations do knex
1. Crie o schema `clinica` no MySQL:
```sql
CREATE DATABASE IF NOT EXISTS clinica;
```
2. Rode as migrations (cria a tabela `pacientes`):
```
npx knex migrate:latest --knexfile knexfile.js
```
3. Popule com dados de exemplo:
```
npx knex seed:run --knexfile knexfile.js
```

### B. Importando o script SQL
Execute no MySQL o conteúdo do arquivo `banco-de-dados/database-clinica.sql`. Ele já cria o banco `clinica`, a tabela `pacientes` e insere três pacientes de exemplo.

## 4. Iniciando a aplicação
```
npm run dev
```
Deve aparecer:
```
Servidor rodando na porta 3000
```
Acesse no navegador: http://localhost:3000/

## 5. Frontend

O painel em `public/index.html` é só HTML, CSS básico e JavaScript puro (sem frameworks). Ele permite:
- Cadastrar e editar pacientes;
- Ver a fila de atendimento em uma tabela, com o status destacado por cor;
- Filtrar por "Não atendido", "Em atendimento" e "Atendido";
- Avançar o atendimento com um clique ("Iniciar" → "Finalizar"), ou reabrir um atendimento já concluído;
- Excluir pacientes.

> nodemon serve para que a aplicação seja recarregada automaticamente caso algum arquivo seja editado e salvo.
