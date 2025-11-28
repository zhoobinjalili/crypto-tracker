import '../support/commands.ts';

describe('Happy Path', () => {
  beforeEach(() => {
    cy.intercept('GET', '**/api/v3/coins/markets**', { fixture: 'crypto-data.json' }).as(
      'getCryptos'
    );
    cy.visit('/');
    cy.wait('@getCryptos');
  });

  it('should load the home page and display the main elements', () => {
    cy.get('header').should('be.visible');
    cy.get('crypto-searcher').should('be.visible');
    cy.getByTestId('crypto-cards-container').should('be.visible');
  });

  it('should search for a cryptocurrency and display results', () => {
    cy.getByTestId('search-input').should('be.visible').type('Bitcoin');
    cy.get('crypto-card').should('have.length.at.least', 1);
  });

  it('should display cryptocurrency details when an item is clicked', () => {
    cy.get('crypto-card').first().click();
    cy.url().should('include', '/crypto-list/');
  });

  it('should handle loading state correctly', () => {
    cy.intercept('GET', '**/api/v3/coins/markets**', (req) => {
      req.reply({
        delay: 1000,
        fixture: 'crypto-data.json',
      });
    }).as('getCryptos');
    cy.reload();
    cy.get('crypto-loader').should('be.visible');
    cy.wait('@getCryptos');
    cy.get('crypto-loader').should('not.exist');
  });

  it('should handle error state correctly', () => {
    cy.intercept('GET', '**/api/v3/coins/markets**', {
      statusCode: 500,
      body: { error: 'Internal Server Error' },
    }).as('apiError');
    cy.reload();
    cy.wait('@apiError');
    cy.get('crypto-error-handler').should('be.visible');
    cy.get('crypto-card').should('not.exist');
  });

  it('should allow navigation back to the home page from details view', () => {
    cy.get('crypto-card').first().click();
    cy.url().should('include', '/crypto-list/');
    cy.getByTestId('crypto-detail-back-button').contains('Back').click();
    cy.url().should('not.include', '/crypto-list/');
  });

  it('should maintain state after page reload', () => {
    cy.getByTestId('search-input').type('Bitcoin');
    cy.reload();
    cy.wait('@getCryptos');
    cy.get('crypto-card').should('be.visible');
  });
});
