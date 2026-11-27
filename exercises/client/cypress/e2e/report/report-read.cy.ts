describe('Report - View Report', () => {
  it('Visits the /viewer page and finds a report', () => {
    cy.visit('/');
    cy.get('button[aria-haspopup="menu"]').click();
    cy.contains('a', 'Viewer').click();
    cy.wait(1000);
    cy.get('mat-select[formControlName=employee]').click();
    cy.get('mat-option').contains('Wasay').click();
    cy.wait(1000);
    cy.get('mat-select[formControlName=report]').click();
    cy.get('mat-option').last().click();
    cy.contains('Bus to Fanshawe');
  });
});
