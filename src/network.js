export function interceptRequest(method, url, alias) {
  cy.intercept(method, url).as(alias);
}

export function waitForApi(alias, timeout = 10000) {
  cy.wait(`@${alias}`, { timeout });
}