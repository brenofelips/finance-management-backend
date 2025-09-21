# Finance Management Backend

Sistema de gerenciamento de gastos financeiros desenvolvido com NestJS, PostgreSQL e Keycloak.

## 🚀 Tecnologias

- **NestJS** - Framework Node.js
- **TypeORM** - ORM para TypeScript
- **PostgreSQL** - Banco de dados
- **Keycloak** - Autenticação e autorização
- **Swagger** - Documentação da API

## 📋 Funcionalidades

- ✅ Cadastro de categorias de gastos
- ✅ Cadastro de gastos por categoria
- ✅ Relatórios mensais de gastos
- ✅ Ranking de categorias mais utilizadas
- ✅ Autenticação via Keycloak
- ✅ API REST com documentação Swagger

## 🛠️ Instalação

1. Clone o repositório:
```bash
git clone <repository-url>
cd finance-management-backend
```

2. Instale as dependências:
```bash
npm install
```

3. Configure as variáveis de ambiente:
```bash
cp env.example .env
```

4. Configure o arquivo `.env` com suas credenciais:
```env
# Database
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=password
DB_DATABASE=finance_management

# Keycloak
KEYCLOAK_URL=http://localhost:8080
KEYCLOAK_REALM=finance-management
KEYCLOAK_CLIENT_ID=finance-management-backend
KEYCLOAK_CLIENT_SECRET=your-client-secret

# Application
PORT=3000
NODE_ENV=development
```

## 🏃‍♂️ Executando

### Desenvolvimento
```bash
npm run start:dev
```

### Produção
```bash
npm run build
npm run start:prod
```

## 📚 Documentação da API

Após iniciar a aplicação, acesse:
- **Swagger UI**: http://localhost:3000/api
- **Health Check**: http://localhost:3000/health

## 🗄️ Banco de Dados

### Estrutura das Tabelas

#### Categories
- `id` (UUID) - Chave primária
- `name` (VARCHAR) - Nome da categoria
- `description` (TEXT) - Descrição da categoria
- `color` (VARCHAR) - Cor da categoria
- `isActive` (BOOLEAN) - Status da categoria
- `createdAt` (TIMESTAMP) - Data de criação
- `updatedAt` (TIMESTAMP) - Data de atualização

#### Expenses
- `id` (UUID) - Chave primária
- `description` (VARCHAR) - Descrição do gasto
- `amount` (DECIMAL) - Valor do gasto
- `date` (DATE) - Data do gasto
- `type` (ENUM) - Tipo do gasto (fixed/variable)
- `notes` (TEXT) - Observações
- `categoryId` (UUID) - Referência à categoria
- `userId` (VARCHAR) - ID do usuário (Keycloak)
- `createdAt` (TIMESTAMP) - Data de criação
- `updatedAt` (TIMESTAMP) - Data de atualização

## 🔐 Autenticação

O sistema utiliza Keycloak para autenticação. Certifique-se de que o Keycloak esteja configurado com:

- Realm: `finance-management`
- Client: `finance-management-backend`
- Roles: `user`, `admin`

## 📊 Relatórios

### Relatório Mensal
Endpoint: `GET /expenses/report/monthly?year=2024&month=1`

Retorna:
- Total gasto no mês
- Número total de gastos
- Gastos por categoria
- Ranking de categorias mais utilizadas
- Lista detalhada de todos os gastos

## 🧪 Testes

```bash
# Testes unitários
npm run test

# Testes e2e
npm run test:e2e

# Cobertura de testes
npm run test:cov
```

## 📝 Scripts Disponíveis

- `npm run build` - Compila o projeto
- `npm run start` - Inicia a aplicação
- `npm run start:dev` - Inicia em modo desenvolvimento
- `npm run start:debug` - Inicia em modo debug
- `npm run start:prod` - Inicia em modo produção
- `npm run lint` - Executa o linter
- `npm run test` - Executa os testes

## 🤝 Contribuição

1. Faça um fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo `LICENSE` para mais detalhes.
