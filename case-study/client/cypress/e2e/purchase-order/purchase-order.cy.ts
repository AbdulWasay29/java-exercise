const vendorId = 4;
const orderId = 42;
const product = {
  id: 'P-01',
  vendorId,
  name: 'Wireless Keyboard',
  cost: 100,
  msrp: 120,
  rop: 5,
  eoq: 5,
  qoh: 10,
  qoo: 0
};
const order = {
  ID: orderId,
  vendorId,
  date: '2025-11-16@19:17:02',
  items: [{ ID: 1, poId: orderId, productId: 'P-01', quantity: 2 }]
};
const vendor = {
  id: vendorId,
  name: 'Abdul Wasay',
  type: 'Trusted',
  address: '123 Streety St.',
  city: 'London',
  province: 'ON',
  postalCode: 'N1N-1N4',
  phone: '(555)555-55594',
  email: 'student@example.com'
};

describe('Purchase Order', () => {
  it('creates a purchase order for Abdul Wasay', () => {
    cy.intercept('GET', '**/api/vendors', { body: [vendor] }).as('getVendors');
    cy.intercept('GET', `**/api/products/vendor/${vendorId}`, { body: [product] }).as('getProducts');
    cy.intercept('POST', '**/api/purchase-orders', {
      statusCode: 200,
      body: { ...order, ID: orderId + 1, date: '2026-11-27@19:17:02' }
    }).as('createPurchaseOrder');
    cy.visit('/generator');
    cy.wait('@getVendors');
    cy.get('mat-toolbar img')
      .should('have.attr', 'alt', 'Case Study hummingbird logo')
      .and(($image) => expect(($image[0] as HTMLImageElement).naturalWidth).to.be.greaterThan(0));
    cy.window().then((window) => cy.stub(window, 'open').as('openPdf'));

    cy.get('mat-select[aria-label="Vendor"]').click();
    cy.get('mat-option').contains('Abdul Wasay').click();
    cy.wait('@getProducts');
    cy.get('mat-select[aria-label="Product"]').click();
    cy.get('mat-option').contains('P-01 - Wireless Keyboard').click();
    cy.get('input[aria-label="Quantity"]').clear().type('10');
    cy.contains('button', 'Update Purchase Order').click();
    cy.get('table').should('contain.text', 'P-01');
    cy.contains('button', 'Complete Purchase Order').click();

    cy.wait('@createPurchaseOrder').its('response.statusCode').should('eq', 200);
    cy.contains('Purchase order created successfully.').should('be.visible');
    cy.contains('PO ID:').should('be.visible');
    cy.contains('button', 'View PDF').click();
    cy.get('@openPdf').should('have.been.calledWithMatch', /\/api\/purchase-orders\/pdf\/\d+$/, '_blank');
  });

  it('views a purchase order belonging to Abdul Wasay', () => {
    cy.intercept('GET', '**/api/vendors', { body: [vendor] }).as('getVendors');
    cy.intercept('GET', '**/api/products', { body: [product] }).as('getProducts');
    cy.intercept('GET', `**/api/purchase-orders/${vendorId}`, { body: [order] }).as('getPurchaseOrders');
    cy.visit('/viewer');
    cy.wait('@getVendors');
    cy.wait('@getProducts');
    cy.get('mat-toolbar img')
      .should('have.attr', 'alt', 'Case Study hummingbird logo')
      .and(($image) => expect(($image[0] as HTMLImageElement).naturalWidth).to.be.greaterThan(0));
    cy.window().then((window) => cy.stub(window, 'open').as('openPdf'));
    cy.get('mat-select[aria-label="Vendor"]').click();
    cy.get('mat-option').contains('Abdul Wasay').click();
    cy.wait('@getPurchaseOrders').its('response.statusCode').should('eq', 200);

    cy.get('mat-select[aria-label="Purchase Order"]').click();
    cy.get('mat-option').contains(`[#${orderId}]`).click();
    cy.contains(`PO # ${orderId}`).should('be.visible');
    cy.get('table')
      .should('contain.text', 'P-01')
      .and('contain.text', 'Wireless Keyboard')
      .and('contain.text', '2');
    cy.contains('button', 'View PDF').click();
    cy.get('@openPdf').should(
      'have.been.calledWith',
      `http://localhost:8080/api/purchase-orders/pdf/${orderId}`,
      '_blank'
    );
  });
});

export {};
