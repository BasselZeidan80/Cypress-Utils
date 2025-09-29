export function clickWithRetry(selector, retries = 3) {
  let attempt = 0;
  function click() {
    attempt++;
    cy.get(selector).click({ force: true }).then(() => {
      cy.log(`Clicked ${selector}`);
    }).catch(() => {
      if (attempt < retries) {
        cy.wait(500);
        click();
      } else {
        throw new Error(`Failed to click ${selector}`);
      }
    });
  }
  click();
}

export function typeAndEnter(selector, text) {
  cy.get(selector).type(`${text}{enter}`);
}

export function waitForVisible(selector, timeout = 5000) {
  cy.get(selector, { timeout }).should("be.visible");
}