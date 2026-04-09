describe('Login', () => {
  const USERNAME = 'admin'
  const PASSWORD = 'admin'

  it('debe impedir el acceso a rutas protegidas sin autenticación', () => {
    cy.visit('/dashboard')
    cy.url().should('include', '/login')
  })

  it('debe permitir el login con credenciales válidas', () => {
    cy.visit('/login')

    cy.get('#username').type(USERNAME)
    cy.get('#password').type(PASSWORD)

    cy.get('[data-cy="login-button"]').click()

    cy.url().should('include', '/dashboard')

    cy.get('[data-cy="username-display"]')
      .should('be.visible')
      .and('contain', `Hola ${USERNAME}`)
  })

  it('debe impedir el login con credenciales inválidas', () => {
    cy.visit('/login')

    cy.get('#username').type('juanin')
    cy.get('#password').type('juanin')

    cy.get('[data-cy="login-button"]').click()

    cy.get('[data-cy="error-message"]')
      .should('be.visible')
      .and('contain', 'Credenciales inválidas')
    
    cy.url().should('include', '/login')
  })

  it('debe impedir el login con el formulario vacío', () => {
    cy.visit('/login')

    cy.get('#username').type(USERNAME)
    // Intencionalmente NO rellenamos el campo de contraseña

    cy.get('[data-cy="login-button"]').click()

    cy.get('[data-cy="error-message"]')
      .should('be.visible')
      .and('contain', 'Usuario y contraseña son obligatorios')
    
    cy.url().should('include', '/login')
  })
})