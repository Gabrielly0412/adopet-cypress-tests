describe('Home page - title', () => {
  beforeEach(() => {
    cy.visit('https://adopet-frontend-cypress.vercel.app/');
  });

  it('should have the title "AdoPet"', () => {
    cy.title().should('eq', 'AdoPet');
  });

});