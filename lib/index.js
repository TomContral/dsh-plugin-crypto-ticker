/**
 * Crypto ticker, node half. The empty apply exists so the plugin appears in
 * the host Loader; the browser half owns the right-sidebar tab through
 * exports["./client"], discovered from the package.json dsh.client declaration.
 * All market data is fetched by the browser directly from public exchange
 * APIs, so this half registers no service and opens no socket of its own.
 */
function apply() {}
export { apply };
