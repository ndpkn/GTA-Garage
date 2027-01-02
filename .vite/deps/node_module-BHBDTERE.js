import {
  __commonJS
} from "./chunk-BJ7B4R26.js";

// browser-external:node:module
var require_node_module = __commonJS({
  "browser-external:node:module"(exports, module) {
    module.exports = Object.create(new Proxy({}, {
      get(_, key) {
        if (key !== "__esModule" && key !== "__proto__" && key !== "constructor" && key !== "splice") {
          const path = "node:module";
          console.warn(`Module "${path}" has been externalized for browser compatibility. Cannot access "${path}.${key}" in client code. See https://vite.dev/guide/troubleshooting.html#module-externalized-for-browser-compatibility for more details.`);
        }
      }
    }));
  }
});
export default require_node_module();
//# sourceMappingURL=node_module-BHBDTERE.js.map
