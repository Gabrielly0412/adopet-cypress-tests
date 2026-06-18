describe('Navigation and header interactions', () => {
  beforeEach(() => {
    cy.visit('https://adopet-frontend-cypress.vercel.app/');
  });

  it('should click the "View available pets" button', () => {
    cy.get('.button').should('be.visible').click();
  });

  it('should click the home button in the header', () => {
    cy.get('.header__home').should('be.visible').click();
  });

  it('should click the message button in the header', () => {
    cy.get('.header__message').should('be.visible').click();
  });

  it('should visit the /login page', () => {
    cy.visit('https://adopet-frontend-cypress.vercel.app/login');
  });

  it('should visit the /home page', () => {
    cy.visit('https://adopet-frontend-cypress.vercel.app/home');
  });

  it('should visit /home and click the "Talk to the guardian" button', () => {
    cy.visit('https://adopet-frontend-cypress.vercel.app/home');
    cy.get('.header__message').should('be.visible').click();
  });

});