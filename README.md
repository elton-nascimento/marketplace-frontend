# 🛍️ Marketplace Frontend

## 📋 Descrição
Aplicação web completa para marketplace desenvolvida com Next.js e TypeScript para o processo seletivo da UX Software 2025. Sistema com painel administrativo e área do cliente.

## 🚀 Funcionalidades Implementadas

### 👤 Autenticação & Usuário
- [x] **Cadastro de usuário** com validações
- [x] **Login/logout** seguro
- [x] **Máscaras** para CPF (000.000.000-00) e telefone ((00) 00000-0000)
- [x] Validação e confirmação de senha
- [x] Tratamento de erros da API

### 🎯 Área do Cliente
- [x] **Listagem de produtos** com design responsivo
- [x] **Carrinho de compras** com adição/remoção
- [x] **Controle de quantidades** no carrinho
- [x] **Cálculo automático** do total
- [x] Interface intuitiva e moderna

### ⚡ Painel Administrativo
- [x] **CRUD completo** de produtos (Create, Read, Update, Delete)
- [x] **Gestão de estoque** e preços
- [x] **Interface dedicada** para administradores
- [x] **Proteção de rotas** por role (ADMIN/USER)

## 🛠️ Tecnologias Utilizadas

- **Framework:** Next.js 14 (App Router)
- **Linguagem:** TypeScript
- **Estilização:** Tailwind CSS
- **Gerenciamento de Estado:** Zustand
- **Formulários:** React Hook Form
- **Roteamento:** Next.js Navigation
- **Deploy:** Vercel

## 📦 Estrutura do Projeto
marketplace-frontend/
├── app/ # Next.js App Router
│ ├── (auth)/ # Rotas de autenticação
│ ├── admin/ # Painel administrativo
│ ├── cart/ # Carrinho de compras
│ └── page.tsx # Home (produtos)
├── components/ # Componentes reutilizáveis
│ ├── auth/ # Componentes de autenticação
│ ├── products/ # Componentes de produtos
│ └── ui/ # Componentes de interface
├── hooks/ # Custom hooks
├── store/ # Gerenciamento de estado (Zustand)
├── public/ # Arquivos estáticos
└── types/ # Definições TypeScript

text

## 🚀 Como Executar o Projeto

### Pré-requisitos
- Node.js 18+ 
- npm ou yarn
- Conta na API do marketplace

### 1. Clone o repositório
```bash
git clone https://github.com/elton-nascimento/marketplace-frontend.git
cd marketplace-frontend

### 2. Instale as dependências
```bash
npm install
# ou
yarn install

### 3. Configure as variáveis de ambiente
```bash
cp .env.example .env.local
Edite o .env.local:

env
NEXT_PUBLIC_API_URL=http://localhost:3000

### 4. Execute o projeto
```bash
npm run dev
# ou
yarn dev

### 5. Acesse a aplicação
Abra http://localhost:3000 no navegador.

👤 Credenciais de Teste
Usuário Comum
Email: usuario@exemplo.com

Senha: 123456

Administrador
Email: admin@exemplo.com

Senha: 123456

📱 Responsividade
✅ Mobile-first approach

✅ Tablet e Desktop otimizados

✅ Navegação touch friendly

🌐 Deploy
URL de Produção: [inserir-link-vercel]

Plataforma: Vercel

🔧 Scripts Disponíveis
bash
npm run dev          # Desenvolvimento
npm run build        # Build de produção
npm run start        # Servidor de produção
npm run lint         # Análise de código
📞 Contato
Desenvolvedor: Elton Nascimento
Email: eltonnjohnny@gmail.com
GitHub: elton-nascimento

📄 Licença
Este projeto foi desenvolvido para o processo seletivo da UX Software 2025.