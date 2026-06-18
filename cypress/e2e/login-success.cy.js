describe('Login page', () => {
  beforeEach(() => {
    cy.visit('https://adopet-frontend-cypress.vercel.app/');
    cy.get('[data-test="login-button"]').click();
  });

  it('should fill the login fields and authenticate the user', () => {
    cy.login('gayu@gmail.com', 'Naosei07');
  });
});