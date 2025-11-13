Plataforma de Networking

1. Gestão de Membros
   • Formulário público de intenção de participação.
   • Área de gestão para administradores aprovarem/recusarem intenções.
   • Formulário de cadastro completo para membros aceitos.
2. Comunicação e Engajamento:
   • Área de avisos e comunicados para os membros.
   • Controle de presença em reuniões (check-in).
3. Geração de Negócios:
   • Sistema de indicações e referências de negócios entre membros.
   • Avaliação e acompanhamento do status das indicações (ex: ,
   , ).
   • Registro de "obrigados" (agradecimentos públicos por negócios fechados).
4. Acompanhamento e Performance:
   • Controle de reuniões 1 a 1 entre membros.
   • Dashboards de desempenho individual e do grupo.
   • Relatórios por período (semanal, mensal, acumulado).
5. Financeiro:
   • Módulo de controle de mensalidades (geração, status de pagamento).

Diagrama da Arquitetura

                          +-----------------------------+
                          |         Usuário             |
                          |  (navegador / mobile)       |
                          +-------------+---------------+
                                        |
                                        v
                          +-----------------------------+
                          |         Frontend            |
                          |        (React App)          |
                          |  - Interface com usuário     |
                          |  - Consome a API REST/GraphQL|
                          +-------------+---------------+
                                        |
                                        | HTTP (REST / GraphQL)
                                        v
+--------------------------------------------------------------+
|                        Backend API                           |
|                        (NestJS App)                          |
|                                                              |
|  +---------------------+      +--------------------------+   |
|  |  Controllers        | ---> |  Services (Regras de Negócio)| |
|  +---------------------+      +--------------------------+   |
|                   |                          |               |
|                   | Prisma ORM               |               |
|                   v                          |               |
|  +------------------------------------------+                |
|  |                  Prisma                  |                |
|  |  - Mapeamento de modelos                 |                |
|  |  - Queries e migrations                  |                |
|  +------------------+-----------------------+                |
|                     |                                        |
|                     | SQL Queries                            |
|                     v                                        |
|          +---------------------------+                       |
|          |         MySQL DB          |                       |
|          | - Tabelas e relacionamentos|                      |
|          | - Dados persistidos        |                      |
|          +---------------------------+                       |
+--------------------------------------------------------------+

Modelo de Dados

+-----------------------------+
|         Network             |
+-----------------------------+
| id          (PK)            |
| name        (String)        |
| description (String?)       |
| status      (Boolean)       |
| createdAt   (DateTime)      |
| updatedAt   (DateTime)      |
+-----------------------------+
| Relations:                  |
|  - users (1:N) User         |
|  - registers (1:N) Register |
+-----------------------------+

            | 1
            |
            | N
+-----------------------------+
|           User              |
+-----------------------------+
| id         (PK)             |
| name       (String)         |
| lastName   (String)         |
| phone      (String?)        |
| email      (String)         |
| password   (String)         |
| status     (Boolean)        |
| role       (Enum: Role)     |
| networkId  (FK → Network.id)|
| createdAt  (DateTime)       |
| updatedAt  (DateTime)       |
+-----------------------------+

            | 1
            |
            | N
+-----------------------------+
|          Register           |
+-----------------------------+
| id          (PK)            |
| name        (String)        |
| email       (String)        |
| enterprise  (String)        |
| reason      (String)        |
| status      (Enum: RegisterStatus) |
| networkId   (FK → Network.id)      |
| createdAt   (DateTime)      |
| updatedAt   (DateTime)      |
+-----------------------------+

+-----------------------------+
|          Enum: Role         |
+-----------------------------+
| ADMIN                       |
| USER                        |
+-----------------------------+

+-----------------------------+
|   Enum: RegisterStatus      |
+-----------------------------+
| PRE_REGISTERED              |
| ACCEPTED                    |
| REGISTERED                  |
| REJECTED                    |
| DELETED                     |
+-----------------------------+

Estrutura do Backend

backend/
├── dist/
├── node_modules/
├── prisma/
├── src/
│   ├── app/
│   │   ├── modules/
│   │   │   ├── auth/
│   │   │   │   ├── dto/
│   │   │   │   ├── auth.controller.ts
│   │   │   │   ├── auth.module.ts
│   │   │   │   ├── auth.service.spec.ts
│   │   │   │   └── auth.service.ts
│   │   │   ├── network/
│   │   │   │   ├── dto/
│   │   │   │   ├── network.controller.ts
│   │   │   │   ├── network.module.ts
│   │   │   │   ├── network.service.spec.ts
│   │   │   │   └── network.service.ts
│   │   │   ├── register/
│   │   │   │   ├── dto/
│   │   │   │   ├── register.controller.ts
│   │   │   │   ├── register.module.ts
│   │   │   │   ├── register.service.spec.ts
│   │   │   │   └── register.service.ts
│   │   │   └── user/
│   │   │       ├── dto/
│   │   │       ├── user.controller.ts
│   │   │       ├── user.module.ts
│   │   │       ├── user.service.spec.ts
│   │   │       └── user.service.ts
│   │   ├── app.controller.ts
│   │   ├── app.module.ts
│   │   └── app.service.ts
│   ├── common/
│   ├── database/
│   │   └── prisma.service.ts
│   └── main.ts

Estrutura do Frontend

frontend/
├── dist/
├── image/
├── node_modules/
├── public/
├── src/
│   ├── components/
│   │   └── ContainerLoading.tsx
│   ├── helpers/
│   │   └── format.tsx
│   ├── pages/
│   │   ├── Home/
│   │   │   ├── components/
│   │   │   └── Home.tsx
│   │   ├── Reports/
│   │   │   ├── components/
│   │   │   ├── Reports.tsx
│   │   │   ├── Init.tsx
│   │   │   ├── InitialRegister.tsx
│   │   │   ├── Login.tsx
│   │   │   └── Register.tsx
│   ├── services/
│   │   ├── api.ts
│   │   ├── auth.ts
│   │   ├── network.ts
│   │   ├── register.ts
│   │   └── user.ts
│   ├── stores/
│   │   └── user.ts
│   ├── App.tsx
│   ├── main.tsx
│   └── routes.tsx