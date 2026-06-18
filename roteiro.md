# Roteiro de Testes

Este documento explica a organização dos testes, convenções de nomes, como executar a suíte e onde encontrar relatórios.

**Objetivo**

- Fornecer um guia curto para entender e executar os testes automatizados do projeto.

**Visão geral da estrutura**

- `cypress/e2e/`: specs de ponta a ponta. Arquivos usam sufixo `.cy.js`.
- `cypress/e2e/practice/`: specs menores de exploração e validação rápida (renomeada para `practice`).
- `cypress/fixtures/`: dados de teste (ex.: `usuarios.json`).
- `cypress/support/commands.js`: comandos customizados (`cy.login`, `cy.signup`).
- `cypress/results/`: relatórios gerados (mochawesome). Vídeos em `cypress/videos/`.

**Convenções de nome**

- Arquivos em `kebab-case`, claros e em inglês: `signup-success.cy.js`, `login-failure.cy.js`, `practice/navigation.cy.js`.
- `describe` e `it` devem ser descritivos em inglês (ou na língua do time) e indicar intenção do teste.

**Tipos de teste presentes**

- API: `api-messages.cy.js` — valida respostas HTTP com `cy.request`.
- Fluxos de autenticação: `login-success`, `login-failure`.
- Cadastro: `signup-data` (data-driven via fixtures), `signup-success`, `signup-failure`.
- Smoke / UI checks e interações no diretório `practice/`.

**Comandos customizados**

- `cy.login(email, password)` — preenche e submete o formulário de login.
- `cy.signup(name, email, password, confirmPassword)` — preenche o formulário de cadastro.

Verifique `cypress/support/commands.js` para detalhes e manter comandos simples e reutilizáveis.

**Como rodar localmente**

- Executar toda a suíte (headless):

```bash
npx cypress run
```

- Abrir interface interativa:

```bash
npx cypress open
```

- Rodar um spec específico:

```bash
npx cypress run --spec "cypress/e2e/signup-success.cy.js"
```

**Relatórios e artefatos**

- Relatórios mochawesome são salvos em `cypress/results/` (JSON + HTML).
- Vídeos são salvos em `cypress/videos/` para cada spec executada.
- Antes de reexecutar a suíte, apague `cypress/results/*` para relatórios limpos.

**Como adicionar um novo teste**

1. Criar arquivo em `cypress/e2e/` ou subpasta apropriada com nome descritivo: `feature-action.cy.js`.
2. Usar `describe` e `it` claros e em inglês.
3. Preferir seletores estáveis (atributos `data-test`), evitar seletores frágeis como classes quando possível.
4. Reutilizar `cy.login`/`cy.signup` se adequado.
5. Rodar localmente e verificar relatório em `cypress/results/`.

**Boas práticas**

- Manter testes independentes e idempotentes.
- Evitar `cy.wait` explícitos; prefira `should` e `intercept` para sincronização.
- Centralizar dados de teste em `fixtures`.
- Nomear arquivos e testes de forma que qualquer colega entenda o objetivo rapidamente.

**Dicas de troubleshooting**

- Se um seletor falhar, abra a página com `npx cypress open` e inspecione o DOM.
- Verifique `cypress/support/commands.js` para typos em comandos customizados (ex.: `cy.l` já foi corrigido para `cy.get`).
- Conferir logs e vídeos em `cypress/videos/` para entender falhas intermitentes.

**Integração contínua (sugestões rápidas)**

- Rodar `npx cypress run` no pipeline e salvar `cypress/results` e `cypress/videos` como artefatos.
- Falhar build se `npx cypress run` retorna status não-zero.

---

Se quiser, eu adapto este roteiro para um README mais curto, um template de PR para adicionar novos testes, ou crio um script NPM para executar e limpar relatórios.
