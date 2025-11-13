# 🌐 Networking Platform

Bem-vindo(a) ao **Networking Platform** — um projeto full stack que integra **backend** e **frontend** para oferecer uma solução moderna de rede e gestão.

Siga as instruções abaixo para configurar o ambiente e iniciar o projeto corretamente.

---

## 🧩 Pré-requisitos

Antes de começar, certifique-se de ter instalado em sua máquina:

- **Node.js** `v20.19.5`  
  👉 [Baixar Node.js](https://nodejs.org/en/download)

- **Yarn** (opcional, mas recomendado)
  ```bash
  npm install --global yarn
  ```

**MySQL**
👉 [Baixar MySQL](https://dev.mysql.com/downloads/mysql/)

⚙️ Configuração do ambiente

1. Clone o repositório

2. Configure o banco de dados

Crie um banco de dados MySQL local (ou remoto) e defina as credenciais no arquivo .env do backend.

Exemplo de .env:

DATABASE_URL="mysql://usuario:senha@localhost:3306/networking_platform"
PORT=3000 (ou de sua preferência)

🖥️ Backend
📁 Acesse a pasta do backend
cd backend

📦 Instale as dependências

Com yarn:

yarn

Ou com npm:

npm install

🚀 Inicie o servidor

Com yarn:

yarn dev

Ou com npm:

npm run dev

O backend deve iniciar em:

http://localhost:3000

💻 Frontend
📁 Acesse a pasta do frontend
cd frontend

📦 Instale as dependências

Com yarn:

yarn

Ou com npm:

npm install

🚀 Defina as credenciais no arquivo .env do frontend.

Exemplo de .env:

VITE_APP_BACKEND_URL="http://localhost:3000/"

DATABASE_URL="mysql://usuario:senha@localhost:3306/networking_platform"
PORT=3000 (ou de sua preferência)

🚀 Inicie o aplicativo

Com yarn:

yarn dev

Ou com npm:

npm run dev

O frontend deve iniciar em:

http://localhost:5173
