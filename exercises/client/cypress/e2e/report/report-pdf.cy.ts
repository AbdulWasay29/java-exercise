const employee = {
  id: 6,
  title: 'Mr.',
  firstName: 'Abdul',
  lastName: 'Wasay',
  phone: '555-5555',
  email: 'student@example.com'
};

const expense = {
  id: 1,
  employeeId: 6,
  categoryId: 'TRAV',
  description: 'Bus to Fanshawe',
  date: '2025-09-21',
  amount: 50
};

const report = {
  id: 15,
  employeeId: 6,
  items: [{ id: 1, reportId: 15, expenseId: 1 }],
  date: '2026-10-24@10:00:00'
};

describe('Report PDF', () => {
  beforeEach(() => {
    cy.intercept('GET', '**/api/employees', { body: [employee] }).as('getEmployees');
    cy.intercept('GET', '**/api/expenses/6', { body: [expense] }).as('getExpenses');
  });

  it('opens the generated report PDF from the generator', () => {
    cy.intercept('POST', '**/api/reports', { statusCode: 200, body: report }).as('createReport');
    cy.visit('/generator');
    cy.wait('@getEmployees');
    cy.get('mat-toolbar img')
      .should('have.attr', 'alt', 'Fanshawe College logo')
      .and(($image) => expect(($image[0] as HTMLImageElement).naturalWidth).to.be.greaterThan(0));
    cy.window().then((window) => cy.stub(window, 'open').as('openPdf'));

    cy.get('mat-select[formcontrolname="employeeId"]').click();
    cy.get('mat-option').contains('Abdul Wasay').click();
    cy.wait('@getExpenses');
    cy.get('mat-select[formcontrolname="expenseId"]').click();
    cy.get('mat-option').contains('Bus to Fanshawe').click();
    cy.contains('button', 'Add').click();
    cy.contains('button', 'Save Report').click();
    cy.wait('@createReport');
    cy.contains('button', 'View PDF').click();

    cy.get('@openPdf').should('have.been.calledWith', 'http://localhost:8080/api/reports/pdf/15', '_blank');
  });

  it('opens the selected report PDF from the viewer', () => {
    cy.intercept('GET', '**/api/reports/6', { body: [report] }).as('getReports');
    cy.visit('/viewer');
    cy.wait('@getEmployees');
    cy.get('mat-toolbar img')
      .should('have.attr', 'alt', 'Fanshawe College logo')
      .and(($image) => expect(($image[0] as HTMLImageElement).naturalWidth).to.be.greaterThan(0));
    cy.window().then((window) => cy.stub(window, 'open').as('openPdf'));

    cy.get('mat-select[formcontrolname="employee"]').click();
    cy.get('mat-option').contains('Abdul Wasay').click();
    cy.wait('@getExpenses');
    cy.wait('@getReports');
    cy.get('mat-select[formcontrolname="report"]').click();
    cy.get('mat-option').contains('#15').click();
    cy.contains('button', 'View PDF').click();

    cy.get('@openPdf').should('have.been.calledWith', 'http://localhost:8080/api/reports/pdf/15', '_blank');
  });
});
