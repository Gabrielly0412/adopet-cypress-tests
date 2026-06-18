import { usuarios } from '../fixtures/usuarios.json'

describe('Sign up page (data-driven)', () => {
  beforeEach(() => {
    cy.visit('https://adopet-frontend-cypress.vercel.app');
    cy.get('[data-test="register-button"]').click();
  });

  usuarios.forEach(usuario => {
    it('should fill the form correctly for each user from fixtures', () => {
      cy.get('[data-test="input-name"]').clear().type(usuario.name);
      cy.get('[data-test="input-email"]').clear().type(usuario.email);
      cy.get('[data-test="input-password"]').clear().type(usuario.password);
      cy.get('[data-test="input-confirm-password"]').clear().type(usuario.password);
      cy.get('[data-test="submit-button"]').click();
    });
  });
});