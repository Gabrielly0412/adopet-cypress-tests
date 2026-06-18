describe('Sign up page', () => {
  it('should fill the form fields correctly to register a new user', () => {
    cy.visit('https://adopet-frontend-cypress.vercel.app/');
    cy.get('[data-test="register-button"]').click();
    cy.signup('gabi yuri', 'gayu@gmail.com', 'Naosei07', 'Naosei07')
  })
})