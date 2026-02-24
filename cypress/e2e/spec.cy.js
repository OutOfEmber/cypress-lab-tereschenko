describe('template spec', () => {
  it('passes', () => {
    cy.visit('http://127.0.0.1:5500/cypress-lab-tereschenko/index.html')
    cy.get('a').contains('Glep loh').click();
  })
})