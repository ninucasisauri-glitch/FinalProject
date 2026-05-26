describe('Zootopia Final Project', () => {

  it('Registration Test', () => {
    const uniqueNumber = Date.now();

    cy.visit('https://testzootopia.loremipsum.ge/ka')
    cy.viewport(1920, 1089)

    cy.contains('შესვლა').click({ force: true })
    cy.contains('რეგისტრაცია').click({ force: true })

    cy.get('input').eq(2).type('Ninuca sisauri')
    cy.get('input').eq(3).type(`ninuca${uniqueNumber}@gmail.com`)
    cy.get('input').eq(4).type(`01${uniqueNumber.toString().slice(-9)}`)
    cy.get('input').eq(5).type(`5${uniqueNumber.toString().slice(-4)}`)
    cy.get('input').eq(6).type('ninuca123')
    cy.get('input').eq(7).type('ninuca123')

    cy.get('input[type="checkbox"]').check({ force: true })

    cy.contains('button', 'რეგისტრაცია').click({ force: true })

    cy.contains('Sorry, the page you are looking for could not be found.')
      .should('be.visible')

    cy.contains('Go Home').click({ force: true })
  })


  it('Logout Test', () => {
    cy.viewport(1920, 1089)
    cy.login()

    cy.contains('გასვლა').click({ force: true })
    cy.contains('შესვლა').should('be.visible')
  })


  it('Login Test', () => {
    cy.viewport(1920, 1089)
    cy.login()

    cy.contains('გასვლა').should('be.visible')
  })


  it('search Test', () => {
    cy.viewport(1920, 1089)
    cy.login()

    cy.get('.opn').click()
    cy.get('.srch2-inp').type('თევზის ბადე')

    cy.contains('თევზის ბადე').should('be.visible')
    cy.get('.srch-res').contains('თევზის ბადე').click()
  })


  it('cart Test', () => {
    cy.viewport(1920, 1089)
    cy.login()

    cy.get('.opn').click()
    cy.get('.srch2-inp').type('თევზის ბადე')

    cy.contains('თევზის ბადე').should('be.visible')
    cy.get('.srch-res').contains('თევზის ბადე').click()

    cy.contains('კალათში დამატება').click()
    cy.contains('კალათა').click()

    cy.contains('თევზის ბადე').should('be.visible')
  })
})