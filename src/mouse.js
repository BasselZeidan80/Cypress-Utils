export function doubleClick(selector) {
  cy.get(selector).dblclick();
}

export function rightClick(selector) {
  cy.get(selector).rightclick();
}

export function dragAndDrop(source, target) {
  cy.get(source).trigger("mousedown", { which: 1 });
  cy.get(target).trigger("mousemove").trigger("mouseup", { force: true });
}

export function holdPress(selector, duration = 2000) {
  cy.get(selector).trigger("mousedown", { which: 1 });
  cy.wait(duration);
  cy.get(selector).trigger("mouseup", { force: true });
}