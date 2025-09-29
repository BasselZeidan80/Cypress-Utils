

export function longPress(selector, duration = 3000) {
  cy.get(selector).trigger("mousedown", { which: 1 });
  cy.wait(duration);
  cy.get(selector).trigger("mouseup", { force: true });
}