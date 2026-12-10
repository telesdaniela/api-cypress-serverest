# Testes de API – Login (ServeRest) com Cypress

Projeto de estudo em QA: testes automatizados do endpoint `POST /login` da [ServeRest](https://serverest.dev), uma API pública criada para treino de testes.

Os cenários foram **planejados com partição de equivalência**, **explorados na prática** para descobrir o comportamento real da API e só depois **automatizados** com `cy.request()` e `expect`.

## Tecnologias

- [Cypress](https://www.cypress.io/) (testes de API com `cy.request`)
- JavaScript
- API alvo: https://serverest.dev

## Como rodar

Pré-requisito: ter o [Node.js](https://nodejs.org/) instalado.

```bash
# 1. Clonar o repositório e entrar na pasta
git clone https://github.com/telesdaniela/api-cypress-serverest.git
cd api-cypress-serverest

# 2. Instalar as dependências
npm install

# 3. Rodar todos os testes pelo terminal
npx cypress run

# (opcional) Abrir a interface visual do Cypress
npx cypress open
```

A `baseUrl` (`https://serverest.dev`) já está configurada em `cypress.config.js`.

## Estrutura

```
cypress/
└── e2e/
    └── api/
        └── login.cy.js   # cenários do POST /login
cypress.config.js         # baseUrl da API
```

## Estratégia de teste

1. **Planejar:** listar os cenários pensando em cada campo (email e senha) e nos estados possíveis de cada um: correto, incorreto, vazio, ausente e com formato inválido.
2. **Explorar:** rodar cada cenário com `cy.log` para ver o status e a mensagem reais da API, já que a documentação não cobre todos os casos.
3. **Automatizar:** transformar o que foi descoberto em `expect`, conferindo status e mensagem.
4. **Agrupar:** usar partição de equivalência para entender quais cenários recebem a mesma resposta.

## Cenários testados

| ID | Cenário | Pré-condição | Status | Resposta esperada |
|---|---|---|---|---|
| CT01 | Email e senha válidos | Usuário cadastrado | 200 | `message: "Login realizado com sucesso"` e token em `authorization` |
| CT02 | Email sem `@` | Nenhuma | 400 | `email: "email deve ser um email válido"` |
| CT03 | Email com espaço no meio | Nenhuma | 400 | `email: "email deve ser um email válido"` |
| CT04 | Email vazio, senha preenchida | Nenhuma | 400 | `email: "email não pode ficar em branco"` |
| CT05 | Email preenchido, senha vazia | Nenhuma | 400 | `password: "password não pode ficar em branco"` |
| CT06 | Email e senha vazios | Nenhuma | 400 | `email` e `password: "... não pode ficar em branco"` |
| CT07 | Email com formato válido, não cadastrado | Email inexistente | 401 | `message: "Email e/ou senha inválidos"` |
| CT08 | Email cadastrado, senha incorreta | Usuário cadastrado | 401 | `message: "Email e/ou senha inválidos"` |
| CT09 | Campo `password` ausente | Nenhuma | 400 | `password: "password é obrigatório"` |
| CT10 | Campo `email` ausente | Nenhuma | 400 | `email: "email é obrigatório"` |

## Partições de equivalência

| Partição | Cenários | Resposta |
|---|---|---|
| Login válido | CT01 | 200 |
| Credenciais inválidas | CT07, CT08 | 401 |
| Email com formato inválido | CT02, CT03 | 400 |
| Email vazio | CT04 | 400 |
| Senha vazia | CT05 | 400 |
| Os dois campos vazios | CT06 | 400 |
| Campo ausente | CT09, CT10 | 400 |

## Decisões de teste

- **CT07 e CT08 têm a mesma resposta.** A API devolve 401 com a mesma mensagem para email inexistente e para senha errada, para não revelar quais emails têm conta no sistema. Mantive os dois testes porque protegem riscos diferentes (uma API com defeito poderia aceitar qualquer email desconhecido) e o CT07 é barato: uma requisição, sem cadastro.
- **CT04 e CT05 são testados separadamente.** Cada campo tem a sua própria validação. Isolar os campos evita que um erro mascare o outro. O CT06 fica como teste da combinação.
- **Campo vazio e campo ausente são cenários diferentes.** A API responde `"não pode ficar em branco"` para o vazio e `"é obrigatório"` para o ausente.
- **CT02 e CT03 caem na mesma partição.** Mantive os dois por terem custo baixo, mas só um seria suficiente como representante.
- **O token é validado pela existência, não pelo valor.** Ele é gerado de novo a cada login, então comparar o texto faria o teste falhar na execução seguinte.
- **A massa de dados é criada pelo próprio teste.** Antes do login, o CT01 e o CT08 cadastram um usuário via `POST /usuarios`, com email gerado por `Date.now()`. Assim o email nunca se repete, os testes são independentes e podem rodar em qualquer ordem.
- **As mensagens foram confirmadas na execução.** O texto de alguns erros da documentação não é idêntico ao que a API devolve, então os `expect` usam o texto real da resposta.
- **No 400 a mensagem vem na chave do campo** (`resposta.body.email`, `resposta.body.password`). No 200 e no 401 ela vem em `resposta.body.message`.

## Observações

- A ServeRest online é um ambiente compartilhado e tem limite de requisições. Este projeto **não é um teste de carga**.
- Fora do escopo por enquanto: cadastro de usuários, produtos e carrinhos.

## Próximos passos

- Refatorar o cadastro de usuário com `beforeEach`, para tirar a repetição entre o CT01 e o CT08.
- Apagar o usuário criado ao final dos testes (limpeza da massa de dados).
- Testar os endpoints de usuários e de produtos, usando o token do login.

## Autora

- GitHub: [telesdaniela](https://github.com/telesdaniela)
- LinkedIn: [telesdaniela](https://www.linkedin.com/in/telesdaniela/)
