let seededOrderId: number;
const vendorId = 4;

describe('Purchase Order', () => {
  before(() => {
    cy.request('POST', 'http://localhost:8080/api/purchase-orders', {
      ID: 0,
      vendorId,
      date: '2025-11-16@19:17:02',
      items: [{ ID: 0, poId: 0, productId: 'P-01', quantity: 2 }]
    }).then(({ body }) => {
      seededOrderId = body.id ?? body.ID;
      expect(seededOrderId).to.be.greaterThan(0);
    });
  });

  it('creates a purchase order for Abdul Wasay', () => {
    cy.intercept('GET', '**/api/vendors').as('getVendors');
    cy.visit('/generator');
    cy.wait('@getVendors');

    cy.get('mat-select[aria-label="Vendor"]').click();
    cy.get('mat-option').contains('Abdul Wasay').click();
    cy.get('mat-select[aria-label="Product"]').click();
    cy.get('mat-option').contains('P-01 - Product 1').click();
    cy.get('input[aria-label="Quantity"]').clear().type('10');
    cy.contains('button', 'Update Purchase Order').click();
    cy.get('table').should('contain.text', 'P-01');
    cy.intercept('POST', '**/api/purchase-orders').as('createPurchaseOrder');
    cy.window().then((window) => cy.stub(window, 'open').as('openPdf'));
    cy.contains('button', 'Complete Purchase Order').click();

    cy.wait('@createPurchaseOrder').its('response.statusCode').should('eq', 200);
    cy.contains('Purchase order created successfully.').should('be.visible');
    cy.contains('PO ID:').should('be.visible');
    cy.contains('button', 'View PDF').click();
    cy.get('@openPdf').should('have.been.calledWithMatch', /\/api\/purchase-orders\/pdf\/\d+$/, '_blank');
  });

  it('views a purchase order belonging to Abdul Wasay', () => {
    cy.intercept('GET', `**/api/purchase-orders/${vendorId}`).as('getPurchaseOrders');
    cy.visit('/viewer');
    cy.get('mat-select[aria-label="Vendor"]').click();
    cy.get('mat-option').contains('Abdul Wasay').click();
    cy.wait('@getPurchaseOrders').its('response.statusCode').should('eq', 200);

    cy.get('mat-select[aria-label="Purchase Order"]').click();
    cy.get('mat-option').contains(`[#${seededOrderId}]`).click();
    cy.contains(`PO # ${seededOrderId}`).should('be.visible');
    cy.get('table').should('contain.text', 'P-01').and('contain.text', '2');
    cy.window().then((window) => cy.stub(window, 'open').as('openPdf'));
    cy.contains('button', 'View PDF').click();
    cy.get('@openPdf').should(
      'have.been.calledWith',
      `http://localhost:8080/api/purchase-orders/pdf/${seededOrderId}`,
      '_blank'
    );
  });
});
