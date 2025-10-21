# 🚀 CRUD de Clientes (Full-Stack)

Este é um projeto **Full-Stack** de um **CRUD (Create, Read, Update, Delete)** de clientes, desenvolvido para demonstrar a integração entre um *backend* robusto em Node.js/Express e um *frontend* moderno em React.

## ✨ Funcionalidades

O aplicativo permite gerenciar informações de clientes com as seguintes funcionalidades:

* **Adicionar Clientes:** Cadastrar novos clientes no sistema.
* **Listar Clientes:** Visualizar todos os clientes cadastrados.
* **Atualização Dinâmica:** Editar e atualizar dados de clientes de forma dinâmica, com renderização automática na interface.
* **Excluir Clientes:** Remover clientes do banco de dados.
* **Busca Avançada (Search):** Funcionalidade de pesquisa para encontrar clientes rapidamente com base em critérios.

## 💻 Tecnologias Utilizadas

Este projeto foi construído utilizando um conjunto de tecnologias modernas:

| Área | Tecnologia | Descrição |
| :--- | :--- | :--- |
| **Backend** | **Node.js** | Ambiente de execução JavaScript. |
| | **Express** | Framework web para criação da API RESTful. |
| | **PostgreSQL** | Sistema de gerenciamento de banco de dados relacional. |
| | **`dotenv`** | Para gerenciamento de variáveis de ambiente. |
| **Frontend** | **React** | Biblioteca JavaScript para construção da interface do usuário. |
| | **Vite** | Ferramenta de *build* e *bundler* moderna. |
| | **Tailwind CSS** | Framework CSS *utility-first* para um *design* rápido e responsivo. |
| | **DaisyUI** | Biblioteca de componentes para o framework CSS Tailwind que oferece componentes pré-fabricados com classes semânticas. |

## 📁 Estrutura do Projeto

O projeto é dividido em duas pastas principais: `crud-backend` (API) e `crud-frontend` (Interface do Usuário).

### `crud-backend/`

A API RESTful para manipulação dos dados.

crud-backend/ ├── node_modules/ ├── src/ │ ├── controllers/ # Lógica de manipulação de requisições (CRUD) │ ├── routes/ # Definição das rotas da API │ ├── services/ # Lógica de negócios (onde a comunicação com o DB pode estar) │ ├── db.js # Configuração e conexão com o PostgreSQL │ └── index.js # Arquivo principal do servidor Express ├── .env # Variáveis de ambiente (conexão com DB, porta) ├── .gitignore ├── package-lock.json └── package.json

### `crud-frontend/`

A interface do usuário desenvolvida em React.

crud-frontend/ ├── node_modules/ ├── public/ ├── src/ │ ├── assets/ # Imagens, ícones, etc. │ ├── components/ # Componentes React reutilizáveis │ ├── App.jsx # Componente principal da aplicação │ ├── index.css # Estilos globais (incluindo Tailwind) │ └── main.jsx # Ponto de entrada do React ├── .gitignore ├── eslint.config.js ├── index.html ├── package-lock.json ├── package.json ├── README.md └── vite.config.js # Configuração do Vite

## 🛠️ Como Executar o Projeto

Siga os passos abaixo para configurar e rodar o projeto localmente.

### Pré-requisitos

Você precisará ter instalado em sua máquina:

* [Node.js](https://nodejs.org/en/) (versão LTS recomendada)
* [PostgreSQL](https://www.postgresql.org/download/)

### 1. Configuração do Backend (API)

1.  Acesse a pasta do backend:
    ```bash
    cd crud-backend
    ```
2.  Instale as dependências:
    ```bash
    npm install
    ```
3.  Crie um arquivo `.env` na raiz de `crud-backend` com as suas credenciais do banco de dados (exemplo):
    ```
    # Exemplo de arquivo .env
    DB_USER=seu_usuario
    DB_HOST=localhost
    DB_DATABASE=crud_clientes
    DB_PASSWORD=sua_senha
    DB_PORT=5432
    PORT=3000
    ```
4.  Certifique-se de que o seu banco de dados (ex: `crud_clientes`) esteja criado no PostgreSQL. O projeto deve criar as tabelas automaticamente ou você precisará executar o *schema* inicial.
5.  Inicie o servidor:
    ```bash
    node src/index.js
    ```
    O backend estará rodando em `http://localhost:3000` (ou na porta definida em `.env`).

### 2. Configuração do Frontend (Aplicação React)

1.  Acesse a pasta do frontend em uma nova aba do terminal:
    ```bash
    cd ../crud-frontend
    ```
2.  Instale as dependências:
    ```bash
    npm install
    ```
3.  Inicie a aplicação React:
    ```bash
    npm run dev
    ```
    O frontend estará disponível em `http://localhost:5173` (ou na porta padrão do Vite).

---
## 🤝 Contribuição

Sinta-se à vontade para sugerir melhorias, reportar *bugs* ou contribuir com código.

1.  Faça um *fork* do projeto.
2.  Crie uma *branch* para sua funcionalidade (`git checkout -b feature/MinhaNovaFeature`).
3.  Comite suas alterações (`git commit -m 'feat: Adiciona nova feature'`).
4.  Faça *push* para a *branch* (`git push origin feature/MinhaNovaFeature`).
5.  Abra um *Pull Request*.

## 📄 Licença

Este projeto está licenciado sob a Licença **MIT** - veja o arquivo [LICENSE.md](LICENSE.md) para detalhes.

---
