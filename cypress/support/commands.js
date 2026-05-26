Cypress.Commands.add ('login', () => {
    cy.fixture('loginInfo').then((data) => {
        cy.visit('https://testzootopia.loremipsum.ge/ka')
         cy.viewport(1920, 1089)
    cy.contains('შესვლა').click()
    cy.get('input[type="email"]:visible').first().type(data.email)
    cy.get('input[type="password"]:visible').first().type(data.password)
    cy.contains('button', 'ავტორიზაცია').click() 
})
})