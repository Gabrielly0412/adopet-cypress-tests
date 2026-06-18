describe('Header - message icon', () => {
  beforeEach(() => {
    cy.visit('https://adopet-frontend-cypress.vercel.app/');
  });

  it('should open message area when the message icon is clicked', () => {
    cy.get('.header__message').should('be.visible').click();
  });

});