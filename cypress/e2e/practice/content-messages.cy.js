describe('Content - marketing messages', () => {
  beforeEach(() => {
    cy.visit('https://adopet-frontend-cypress.vercel.app/');
  });

  it('should display the "Quem ama adota!" message', () => {
    cy.contains('p', 'Quem ama adota!').should('be.visible');
  });

  it('should display the marketing paragraph about adopting', () => {
    cy.contains('p', 'Adotar pode mudar uma vida. Que tal buscar seu novo melhor amigo hoje? Vem com a gente!').should('be.visible');
  });

});
