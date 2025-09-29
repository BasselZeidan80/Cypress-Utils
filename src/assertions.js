export function shouldHaveText(selector, text) {
  cy.get(selector).should("have.text", text);
}

export function shouldContainText(selector, text) {
  cy.get(selector).should("contain.text", text);
}

export function shouldBeVisible(selector) {
  cy.get(selector).should("be.visible");
}

export function shouldNotExist(selector) {
  cy.get(selector).should("not.exist");
}