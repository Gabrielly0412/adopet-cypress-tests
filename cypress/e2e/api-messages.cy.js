describe('Adopet API', () => {
  it('should return a message object from the API', () => {
    cy.request({
      method: 'GET',
      url: 'https://adopet-api-i8qu.onrender.com/mensagem/2b4c2e09-bf37-4af4-84ce-b6e45c4ef757',
      headers: Cypress.env()
    }).then((res) => {
      expect(res.status).to.be.equal(200);
      expect(res.body).is.not.empty;
      expect(res.body).to.have.property('msg');
    });
  });
});