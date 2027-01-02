import {
  L2 as L,
  Ue,
  u
} from "./chunk-BBQVKDEA.js";
import {
  require_path
} from "./chunk-RUWZP6V6.js";
import {
  require_fs
} from "./chunk-QRF73ZB5.js";
import {
  __toESM
} from "./chunk-BJ7B4R26.js";

// node_modules/@electric-sql/pglite/dist/fs/nodefs.js
var o = __toESM(require_fs(), 1);
var r = __toESM(require_path(), 1);
u();
var m = class extends Ue {
  constructor(t) {
    super(t), this.rootDir = r.resolve(t), o.existsSync(r.join(this.rootDir)) || o.mkdirSync(this.rootDir);
  }
  async init(t, e) {
    return this.pg = t, { emscriptenOpts: { ...e, preRun: [...e.preRun || [], (s) => {
      let c = s.NODEFS;
      s.FS.mkdirTree(L), s.FS.mount(c, { root: this.rootDir }, L);
    }] } };
  }
  async closeFs() {
    this.pg.Module.FS.quit();
  }
};
export {
  m as NodeFS
};
//# sourceMappingURL=nodefs-GX2QQ3UG.js.map
