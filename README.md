# Refund V2 — Frontend

Aplicação web para gerenciamento de solicitações de reembolso, permitindo que colaboradores registrem despesas e enviem seus comprovantes, enquanto gestores podem consultar e acompanhar as solicitações realizadas.

O projeto foi desenvolvido com React e TypeScript, com foco na construção de uma interface organizada, componentizada e integrada a uma API REST.

## Demonstração

**Aplicação em produção:** [Acessar Refund V2](https://refund-v2-mu.vercel.app/)

## Tecnologias utilizadas

- **React 19** — Construção da interface utilizando componentes.
- **TypeScript** — Tipagem estática e maior segurança no desenvolvimento.
- **Vite** — Ferramenta de desenvolvimento e build.
- **Tailwind CSS 4** — Estilização da interface.
- **React Router** — Gerenciamento de rotas e navegação.
- **Axios** — Comunicação com a API REST.
- **Zod** — Validação dos dados dos formulários.
- **Local Storage** — Persistência local dos dados de autenticação.

## Funcionalidades

### Autenticação
- Cadastro de novos usuários.
- Login com e-mail e senha.
- Validação dos campos de autenticação.
- Armazenamento local da sessão e do token JWT.
- Controle de acesso às telas conforme o perfil do usuário.

### Colaborador
- Cadastro de solicitações de reembolso.
- Preenchimento do nome, categoria e valor da despesa.
- Upload de comprovantes.
- Validação dos dados antes do envio.
- Confirmação após o envio da solicitação.

### Gestor
- Visualização das solicitações de reembolso.
- Pesquisa de solicitações pelo nome do colaborador.
- Paginação dos resultados.
- Consulta dos detalhes de uma solicitação.
- Visualização das informações da despesa e do comprovante.

### Interface
- Componentes reutilizáveis.
- Formulários com validação.
- Feedback durante operações de carregamento.
- Interface organizada para diferentes fluxos de utilização.

## Perfis de acesso

A aplicação possui dois perfis de usuário, com experiências e rotas distintas:

| Perfil | Permissões |
|---|---|
| Colaborador (`employee`) | Criar solicitações e acompanhar a confirmação do envio. |
| Gestor (`manager`) | Consultar, pesquisar e visualizar solicitações de reembolso. |

O direcionamento das rotas é realizado de acordo com o perfil retornado pela API durante a autenticação.

## Estrutura do projeto

```text
refund-v2/
├── public/
├── src/
│   ├── assets/
│   │
│   ├── components/
│   │   ├── AppLayout.tsx
│   │   ├── AuthLayout.tsx
│   │   ├── Button.tsx
│   │   ├── Header.tsx
│   │   ├── Input.tsx
│   │   ├── Loading.tsx
│   │   ├── Pagination.tsx
│   │   ├── RefundItem.tsx
│   │   ├── Select.tsx
│   │   └── Upload.tsx
│   │
│   ├── contexts/
│   │   └── AuthContext.tsx
│   │
│   ├── dtos/
│   │   ├── categories.d.ts
│   │   ├── refund.d.ts
│   │   └── user.d.ts
│   │
│   ├── hooks/
│   │   └── useAuth.tsx
│   │
│   ├── pages/
│   │   ├── Confirm.tsx
│   │   ├── Dashboard.tsx
│   │   ├── NotFound.tsx
│   │   ├── Refund.tsx
│   │   ├── SignIn.tsx
│   │   └── SignUp.tsx
│   │
│   ├── routes/
│   │   ├── AuthRoutes.tsx
│   │   ├── EmployeeRoutes.tsx
│   │   ├── ManagerRoutes.tsx
│   │   └── index.tsx
│   │
│   ├── services/
│   │   └── api.ts
│   │
│   ├── utils/
│   │   ├── categories.ts
│   │   ├── classMerge.ts
│   │   └── formatCurrency.ts
│   │
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
│
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── vercel.json
```

## Organização e arquitetura

O projeto foi organizado para separar responsabilidades e facilitar a manutenção:

- **components:** componentes reutilizáveis da interface, como inputs, botões, paginação e upload de arquivos.
- **contexts:** gerenciamento global do estado de autenticação por meio da Context API.
- **dtos:** definições de tipos utilizadas na comunicação com a API.
- **hooks:** hooks personalizados para acessar funcionalidades compartilhadas.
- **pages:** páginas e telas principais da aplicação.
- **routes:** organização das rotas de autenticação e dos diferentes perfis de acesso.
- **services:** configuração da comunicação HTTP com a API.
- **utils:** funções auxiliares, como formatação de valores e configuração das categorias.

## Integração com a API

O frontend consome uma API REST desenvolvida separadamente, responsável pela autenticação, gerenciamento das solicitações e armazenamento dos comprovantes.

**Repositório do backend:** [refund-v2-api](https://github.com/Lazaro277/refund-v2-api)

**Principais endpoints consumidos:**

| Método | Endpoint | Descrição |
|---|---|---|
| POST | `/users` | Cadastro de usuário |
| POST | `/sessions` | Autenticação |
| POST | `/refunds` | Criação de solicitação |
| GET | `/refunds` | Listagem de solicitações |
| GET | `/refunds/:id` | Consulta de solicitação |
| POST | `/uploads` | Envio de comprovante |
| GET | `/uploads/:filename` | Visualização de comprovante |

A autenticação utiliza token JWT, enviado nas requisições protegidas por meio do cabeçalho `Authorization`.

## Como executar o projeto localmente

### 1. Pré-requisitos

Antes de começar, é necessário ter instalado:

- [Node.js](https://nodejs.org/)
- npm
- Git

### 2. Clone o repositório

```bash
git clone https://github.com/Lazaro277/refund-v2.git
```

### 3. Acesse a pasta do projeto

```bash
cd refund-v2
```

### 4. Instale as dependências

```bash
npm install
```

### 5. Inicie o servidor de desenvolvimento

```bash
npm run dev
```

A aplicação estará disponível no endereço:

```text
http://localhost:5173
```

### 6. Gere a versão de produção

```bash
npm run build
```

Para visualizar localmente a versão gerada:

```bash
npm run preview
```

> **Observação:** o frontend está configurado para consumir a API hospedada em produção. Para executar a aplicação com uma API local, é necessário ajustar a configuração de conexão em `src/services/api.ts`.

## Scripts disponíveis

| Comando | Descrição |
|---|---|
| `npm run dev` | Inicia o ambiente de desenvolvimento. |
| `npm run build` | Executa a verificação de tipos e gera o build de produção. |
| `npm run preview` | Disponibiliza uma prévia local do build. |

## Deploy

O frontend está hospedado na **Vercel**, com configuração de reescrita de rotas para permitir a navegação da aplicação utilizando React Router.

- **Plataforma:** Vercel
- **Aplicação:** [Refund V2](https://refund-v2-mu.vercel.app/)
- **Backend:** [Refund V2 API](https://github.com/Lazaro277/refund-v2-api)

## Aprendizados e objetivos do projeto

O desenvolvimento deste projeto proporcionou experiência prática com:

- Desenvolvimento de interfaces utilizando React e TypeScript.
- Organização de aplicações por componentes e responsabilidades.
- Gerenciamento de estado global com Context API.
- Implementação de autenticação e controle de acesso por perfil.
- Integração entre frontend e backend por meio de uma API REST.
- Validação de formulários com Zod.
- Manipulação e envio de arquivos utilizando FormData.
- Gerenciamento de rotas com React Router.
- Publicação de aplicações web utilizando Vercel.

## Autor

Desenvolvido por **Lázaro Messias**.

- [GitHub](https://github.com/Lazaro277)
- [LinkedIn](https://www.linkedin.com/in/lazaro-messias/)

---

**Refund V2** — Aplicação de gerenciamento de solicitações de reembolso desenvolvida com React e TypeScript.
