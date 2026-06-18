# Adopet Cypress Tests

Repositório de testes end-to-end (E2E) para validar as funcionalidades do sistema Adopet.

Objetivo

- Automatizar a validação de fluxos críticos (cadastro, login, navegação, mensageria/API) e prevenir regressões.

O que contém

- Suites de teste em `cypress/e2e` (ex.: `signup-*.cy.js`, `login-*.cy.js`, `api-messages.cy.js`) e dados de exemplo em `cypress/fixtures`.

Como rodar localmente

```bash
npm install
npx cypress run --headless      # executa todos os testes em modo headless
# ou para abrir a UI interativa:
npx cypress open
```

Relatórios

- O reporter `mochawesome` gera relatórios em `cypress/results` (JSON/HTML). Essa pasta está listada no `.gitignore` porque contém artefatos gerados — não é necessário versioná-los.




