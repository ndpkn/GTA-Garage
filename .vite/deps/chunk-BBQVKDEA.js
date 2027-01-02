// node_modules/@electric-sql/pglite/dist/chunk-QYLHZBC4.js
var p = Object.create;
var i = Object.defineProperty;
var c = Object.getOwnPropertyDescriptor;
var f = Object.getOwnPropertyNames;
var l = Object.getPrototypeOf;
var s = Object.prototype.hasOwnProperty;
var a = (t) => {
  throw TypeError(t);
};
var _ = (t, e, o) => e in t ? i(t, e, { enumerable: true, configurable: true, writable: true, value: o }) : t[e] = o;
var d = (t, e) => () => (t && (e = t(t = 0)), e);
var D = (t, e) => () => (e || t((e = { exports: {} }).exports, e), e.exports);
var F = (t, e) => {
  for (var o in e) i(t, o, { get: e[o], enumerable: true });
};
var g = (t, e, o, m2) => {
  if (e && typeof e == "object" || typeof e == "function") for (let r of f(e)) !s.call(t, r) && r !== o && i(t, r, { get: () => e[r], enumerable: !(m2 = c(e, r)) || m2.enumerable });
  return t;
};
var L = (t, e, o) => (o = t != null ? p(l(t)) : {}, g(e || !t || !t.__esModule ? i(o, "default", { value: t, enumerable: true }) : o, t));
var P = (t, e, o) => _(t, typeof e != "symbol" ? e + "" : e, o);
var n = (t, e, o) => e.has(t) || a("Cannot " + o);
var h = (t, e, o) => (n(t, e, "read from private field"), o ? o.call(t) : e.get(t));
var R = (t, e, o) => e.has(t) ? a("Cannot add the same private member more than once") : e instanceof WeakSet ? e.add(t) : e.set(t, o);
var x = (t, e, o, m2) => (n(t, e, "write to private field"), m2 ? m2.call(t, o) : e.set(t, o), o);
var T = (t, e, o) => (n(t, e, "access private method"), o);
var U = (t, e, o, m2) => ({ set _(r) {
  x(t, e, r, o);
}, get _() {
  return h(t, e, m2);
} });
var u = d(() => {
  "use strict";
});

// node_modules/@electric-sql/pglite/dist/chunk-I3XONW5N.js
u();
var y = Object.defineProperty;
var h2 = (t, e) => {
  for (var r in e) y(t, r, { get: e[r], enumerable: true });
};
var w = {};
h2(w, { IN_NODE: () => u2, WASM_PREFIX: () => S, copyDir: () => p2, getFsBundle: () => k, instantiateWasm: () => v, pathExists: () => j, pgliteProc: () => T2, rmdirRecursive: () => g2, startArtifactDownload: () => d2, toPostgresName: () => W, uuid: () => D2 });
function b() {
  let t = process.type;
  return t === "renderer" || t === "worker" || t === "service-worker";
}
var u2 = typeof process == "object" && typeof process.versions == "object" && typeof process.versions.node == "string" && !b();
var S = "/pglite";
var T2 = globalThis && typeof globalThis.process < "u" ? globalThis.process : { exitCode: void 0 };
var l2 = /* @__PURE__ */ new Map();
async function d2(t) {
  u2 || l2.has(t.toString()) || l2.set(t.toString(), fetch(t));
}
var m = /* @__PURE__ */ new Map();
async function v(t, e) {
  if (typeof e != "function") return { instance: await WebAssembly.instantiate(e, t), module: e };
  let r = e();
  if (m.has(r.toString())) {
    let n2 = m.get(r.toString());
    return { instance: await WebAssembly.instantiate(n2, t), module: n2 };
  }
  if (u2) {
    let n2 = await (await import("./promises-SUXJYUDU.js")).readFile(r), { module: i2, instance: o } = await WebAssembly.instantiate(n2, t);
    return m.set(r.toString(), i2), { instance: o, module: i2 };
  } else {
    l2.has(r.toString()) || d2(r);
    let n2 = await l2.get(r.toString()), { module: i2, instance: o } = await WebAssembly.instantiateStreaming(n2.clone(), t);
    return m.set(r.toString(), i2), { instance: o, module: i2 };
  }
}
async function k(t) {
  return u2 ? (await (await import("./promises-SUXJYUDU.js")).readFile(t)).buffer : (d2(t), (await l2.get(t.toString())).clone().arrayBuffer());
}
var D2 = () => {
  if (globalThis.crypto?.randomUUID) return globalThis.crypto.randomUUID();
  let t = new Uint8Array(16);
  if (globalThis.crypto?.getRandomValues) globalThis.crypto.getRandomValues(t);
  else for (let r = 0; r < t.length; r++) t[r] = Math.floor(Math.random() * 256);
  t[6] = t[6] & 15 | 64, t[8] = t[8] & 63 | 128;
  let e = [];
  return t.forEach((r) => {
    e.push(r.toString(16).padStart(2, "0"));
  }), e.slice(0, 4).join("") + "-" + e.slice(4, 6).join("") + "-" + e.slice(6, 8).join("") + "-" + e.slice(8, 10).join("") + "-" + e.slice(10).join("");
};
function W(t) {
  let e;
  return t.startsWith('"') && t.endsWith('"') ? e = t.substring(1, t.length - 1) : e = t.toLowerCase(), e;
}
function g2(t, e) {
  try {
    let r = t.readdir(e).filter((n2) => n2 !== "." && n2 !== "..");
    for (let n2 of r) {
      let i2 = e + "/" + n2;
      try {
        t.readdir(i2), g2(t, i2);
      } catch {
        t.unlink(i2);
      }
    }
    t.rmdir(e);
  } catch {
    try {
      t.unlink(e);
    } catch {
    }
  }
}
function j(t, e) {
  try {
    return t.stat(e), true;
  } catch (r) {
    if (r.name === "ErrnoError" && r.errno === 44) return false;
    throw r;
  }
}
function p2(t, e, r, n2 = true) {
  let i2 = t.stat(e);
  if (!t.isDir(i2.mode)) throw new Error(`copyDir: '${e}' is not a directory`);
  t.mkdirTree(r, i2.mode);
  for (let o of t.readdir(e)) {
    if (o === "." || o === "..") continue;
    let c2 = `${e}/${o}`, s2 = `${r}/${o}`, a2 = t.lstat(c2);
    if (t.isDir(a2.mode)) n2 && p2(t, c2, s2, true);
    else if (t.isLink(a2.mode)) {
      try {
        t.unlink(s2);
      } catch {
      }
      t.symlink(t.readlink(c2), s2);
    } else t.isFile(a2.mode) && (t.writeFile(s2, t.readFile(c2), { mode: a2.mode, canOwn: true }), t.utime(s2, a2.atime.getTime(), a2.mtime.getTime()));
  }
  t.utime(r, i2.atime.getTime(), i2.mtime.getTime());
}

// node_modules/@electric-sql/pglite/dist/chunk-7UUTIDJI.js
var B = D((Ir, b2) => {
  "use strict";
  u();
  var se = 9007199254740991, le = /* @__PURE__ */ (function(e) {
    return e;
  })();
  function ze(e) {
    return e === le;
  }
  function ce(e) {
    return typeof e == "string" || Object.prototype.toString.call(e) == "[object String]";
  }
  function Be(e) {
    return Object.prototype.toString.call(e) == "[object Date]";
  }
  function G(e) {
    return e !== null && typeof e == "object";
  }
  function W2(e) {
    return typeof e == "function";
  }
  function je(e) {
    return typeof e == "number" && e > -1 && e % 1 == 0 && e <= se;
  }
  function Ye(e) {
    return Object.prototype.toString.call(e) == "[object Array]";
  }
  function ue(e) {
    return G(e) && !W2(e) && je(e.length);
  }
  function $(e) {
    return Object.prototype.toString.call(e) == "[object ArrayBuffer]";
  }
  function Ge(e, r) {
    return Array.prototype.map.call(e, r);
  }
  function We(e, r) {
    var t = le;
    return W2(r) && Array.prototype.every.call(e, function(n2, o, i2) {
      var a2 = r(n2, o, i2);
      return a2 && (t = n2), !a2;
    }), t;
  }
  function Ke(e) {
    return Object.assign.apply(null, arguments);
  }
  function de(e) {
    var r, t, n2;
    if (ce(e)) {
      for (t = e.length, n2 = new Uint8Array(t), r = 0; r < t; r++) n2[r] = e.charCodeAt(r) & 255;
      return n2;
    }
    return $(e) ? new Uint8Array(e) : G(e) && $(e.buffer) ? new Uint8Array(e.buffer) : ue(e) ? new Uint8Array(e) : G(e) && W2(e.toString) ? de(e.toString()) : new Uint8Array();
  }
  b2.exports.MAX_SAFE_INTEGER = se;
  b2.exports.isUndefined = ze;
  b2.exports.isString = ce;
  b2.exports.isObject = G;
  b2.exports.isDateTime = Be;
  b2.exports.isFunction = W2;
  b2.exports.isArray = Ye;
  b2.exports.isArrayLike = ue;
  b2.exports.isArrayBuffer = $;
  b2.exports.map = Ge;
  b2.exports.find = We;
  b2.exports.extend = Ke;
  b2.exports.toUint8Array = de;
});
var j2 = D((zr, _e) => {
  "use strict";
  u();
  var J = "\0";
  _e.exports = { NULL_CHAR: J, TMAGIC: "ustar" + J + "00", OLDGNU_MAGIC: "ustar  " + J, REGTYPE: 0, LNKTYPE: 1, SYMTYPE: 2, CHRTYPE: 3, BLKTYPE: 4, DIRTYPE: 5, FIFOTYPE: 6, CONTTYPE: 7, TSUID: parseInt("4000", 8), TSGID: parseInt("2000", 8), TSVTX: parseInt("1000", 8), TUREAD: parseInt("0400", 8), TUWRITE: parseInt("0200", 8), TUEXEC: parseInt("0100", 8), TGREAD: parseInt("0040", 8), TGWRITE: parseInt("0020", 8), TGEXEC: parseInt("0010", 8), TOREAD: parseInt("0004", 8), TOWRITE: parseInt("0002", 8), TOEXEC: parseInt("0001", 8), TPERMALL: parseInt("0777", 8), TPERMMASK: parseInt("0777", 8) };
});
var ee = D((jr, T3) => {
  "use strict";
  u();
  var fe = B(), A = j2(), Ve = 512, Q = A.TPERMALL, me = 0, pe = 0, Z = [["name", 100, 0, function(e, r) {
    return Y(e[r[0]], r[1]);
  }, function(e, r, t) {
    return H(e.slice(r, r + t[1]));
  }], ["mode", 8, 100, function(e, r) {
    var t = e[r[0]] || Q;
    return t = t & A.TPERMMASK, x2(t, r[1], Q);
  }, function(e, r, t) {
    var n2 = D3(e.slice(r, r + t[1]));
    return n2 &= A.TPERMMASK, n2;
  }], ["uid", 8, 108, function(e, r) {
    return x2(e[r[0]], r[1], me);
  }, function(e, r, t) {
    return D3(e.slice(r, r + t[1]));
  }], ["gid", 8, 116, function(e, r) {
    return x2(e[r[0]], r[1], pe);
  }, function(e, r, t) {
    return D3(e.slice(r, r + t[1]));
  }], ["size", 12, 124, function(e, r) {
    return x2(e.data.length, r[1]);
  }, function(e, r, t) {
    return D3(e.slice(r, r + t[1]));
  }], ["modifyTime", 12, 136, function(e, r) {
    return K(e[r[0]], r[1]);
  }, function(e, r, t) {
    return V(e.slice(r, r + t[1]));
  }], ["checksum", 8, 148, function(e, r) {
    return "        ";
  }, function(e, r, t) {
    return D3(e.slice(r, r + t[1]));
  }], ["type", 1, 156, function(e, r) {
    return "" + (parseInt(e[r[0]], 10) || 0) % 8;
  }, function(e, r, t) {
    return (parseInt(String.fromCharCode(e[r]), 10) || 0) % 8;
  }], ["linkName", 100, 157, function(e, r) {
    return "";
  }, function(e, r, t) {
    return H(e.slice(r, r + t[1]));
  }], ["ustar", 8, 257, function(e, r) {
    return A.TMAGIC;
  }, function(e, r, t) {
    return qe(H(e.slice(r, r + t[1]), true));
  }, function(e, r) {
    return e[r[0]] == A.TMAGIC || e[r[0]] == A.OLDGNU_MAGIC;
  }], ["owner", 32, 265, function(e, r) {
    return Y(e[r[0]], r[1]);
  }, function(e, r, t) {
    return H(e.slice(r, r + t[1]));
  }], ["group", 32, 297, function(e, r) {
    return Y(e[r[0]], r[1]);
  }, function(e, r, t) {
    return H(e.slice(r, r + t[1]));
  }], ["majorNumber", 8, 329, function(e, r) {
    return "";
  }, function(e, r, t) {
    return D3(e.slice(r, r + t[1]));
  }], ["minorNumber", 8, 337, function(e, r) {
    return "";
  }, function(e, r, t) {
    return D3(e.slice(r, r + t[1]));
  }], ["prefix", 131, 345, function(e, r) {
    return Y(e[r[0]], r[1]);
  }, function(e, r, t) {
    return H(e.slice(r, r + t[1]));
  }], ["accessTime", 12, 476, function(e, r) {
    return K(e[r[0]], r[1]);
  }, function(e, r, t) {
    return V(e.slice(r, r + t[1]));
  }], ["createTime", 12, 488, function(e, r) {
    return K(e[r[0]], r[1]);
  }, function(e, r, t) {
    return V(e.slice(r, r + t[1]));
  }]], Se = (function(e) {
    var r = e[e.length - 1];
    return r[2] + r[1];
  })(Z);
  function qe(e) {
    if (e.length == 8) {
      var r = e.split("");
      if (r[5] == A.NULL_CHAR) return (r[6] == " " || r[6] == A.NULL_CHAR) && (r[6] = "0"), (r[7] == " " || r[7] == A.NULL_CHAR) && (r[7] = "0"), r = r.join(""), r == A.TMAGIC ? r : e;
      if (r[7] == A.NULL_CHAR) return r[5] == A.NULL_CHAR && (r[5] = " "), r[6] == A.NULL_CHAR && (r[6] = " "), r == A.OLDGNU_MAGIC ? r : e;
    }
    return e;
  }
  function Y(e, r) {
    return r -= 1, fe.isUndefined(e) && (e = ""), e = ("" + e).substr(0, r), e + A.NULL_CHAR;
  }
  function x2(e, r, t) {
    for (t = parseInt(t) || 0, r -= 1, e = (parseInt(e) || t).toString(8).substr(-r, r); e.length < r; ) e = "0" + e;
    return e + A.NULL_CHAR;
  }
  function K(e, r) {
    if (fe.isDateTime(e)) e = Math.floor(1 * e / 1e3);
    else if (e = parseInt(e, 10), isFinite(e)) {
      if (e <= 0) return "";
    } else e = Math.floor(1 * /* @__PURE__ */ new Date() / 1e3);
    return x2(e, r, 0);
  }
  function H(e, r) {
    var t = String.fromCharCode.apply(null, e);
    if (r) return t;
    var n2 = t.indexOf(A.NULL_CHAR);
    return n2 >= 0 ? t.substr(0, n2) : t;
  }
  function D3(e) {
    var r = String.fromCharCode.apply(null, e);
    return parseInt(r.replace(/^0+$/g, ""), 8) || 0;
  }
  function V(e) {
    return e.length == 0 || e[0] == 0 ? null : new Date(1e3 * D3(e));
  }
  function Xe(e, r, t) {
    var n2 = parseInt(r, 10) || 0, o = Math.min(n2 + Se, e.length), i2 = 0, a2 = 0, s2 = 0;
    t && Z.every(function(d3) {
      return d3[0] == "checksum" ? (a2 = n2 + d3[2], s2 = a2 + d3[1], false) : true;
    });
    for (var l3 = 32, c2 = n2; c2 < o; c2++) {
      var u3 = c2 >= a2 && c2 < s2 ? l3 : e[c2];
      i2 = (i2 + u3) % 262144;
    }
    return i2;
  }
  T3.exports.recordSize = Ve;
  T3.exports.defaultFileMode = Q;
  T3.exports.defaultUid = me;
  T3.exports.defaultGid = pe;
  T3.exports.posixHeader = Z;
  T3.exports.effectiveHeaderSize = Se;
  T3.exports.calculateChecksum = Xe;
  T3.exports.formatTarString = Y;
  T3.exports.formatTarNumber = x2;
  T3.exports.formatTarDateTime = K;
  T3.exports.parseTarString = H;
  T3.exports.parseTarNumber = D3;
  T3.exports.parseTarDateTime = V;
});
var Fe = D((Gr, Ee) => {
  "use strict";
  u();
  var $e = j2(), q = B(), C = ee();
  function ve(e) {
    return C.recordSize;
  }
  function ge(e) {
    return Math.ceil(e.data.length / C.recordSize) * C.recordSize;
  }
  function Je(e) {
    var r = 0;
    return e.forEach(function(t) {
      r += ve(t) + ge(t);
    }), r += C.recordSize * 2, new Uint8Array(r);
  }
  function Qe(e, r, t) {
    t = parseInt(t) || 0;
    var n2 = t;
    C.posixHeader.forEach(function(l3) {
      for (var c2 = l3[3](r, l3), u3 = c2.length, d3 = 0; d3 < u3; d3 += 1) e[n2 + d3] = c2.charCodeAt(d3) & 255;
      n2 += l3[1];
    });
    var o = q.find(C.posixHeader, function(l3) {
      return l3[0] == "checksum";
    });
    if (o) {
      var i2 = C.calculateChecksum(e, t, true), a2 = C.formatTarNumber(i2, o[1] - 2) + $e.NULL_CHAR + " ";
      n2 = t + o[2];
      for (var s2 = 0; s2 < a2.length; s2 += 1) e[n2] = a2.charCodeAt(s2) & 255, n2++;
    }
    return t + ve(r);
  }
  function Ze(e, r, t) {
    return t = parseInt(t, 10) || 0, e.set(r.data, t), t + ge(r);
  }
  function er(e) {
    e = q.map(e, function(n2) {
      return q.extend({}, n2, { data: q.toUint8Array(n2.data) });
    });
    var r = Je(e), t = 0;
    return e.forEach(function(n2) {
      t = Qe(r, n2, t), t = Ze(r, n2, t);
    }), r;
  }
  Ee.exports.tar = er;
});
var he = D((Kr, ye) => {
  "use strict";
  u();
  var rr = j2(), te = B(), N = ee(), tr = { extractData: true, checkHeader: true, checkChecksum: true, checkFileSize: true }, nr = { size: true, checksum: true, ustar: true }, re = { unexpectedEndOfFile: "Unexpected end of file.", fileCorrupted: "File is corrupted.", checksumCheckFailed: "Checksum check failed." };
  function or(e) {
    return N.recordSize;
  }
  function ir(e) {
    return Math.ceil(e / N.recordSize) * N.recordSize;
  }
  function ar(e, r) {
    for (var t = r, n2 = Math.min(e.length, r + N.recordSize * 2), o = t; o < n2; o++) if (e[o] != 0) return false;
    return true;
  }
  function sr(e, r, t) {
    if (e.length - r < N.recordSize) {
      if (t.checkFileSize) throw new Error(re.unexpectedEndOfFile);
      return null;
    }
    r = parseInt(r) || 0;
    var n2 = {}, o = r;
    if (N.posixHeader.forEach(function(s2) {
      n2[s2[0]] = s2[4](e, o, s2), o += s2[1];
    }), n2.type != 0 && (n2.size = 0), t.checkHeader && N.posixHeader.forEach(function(s2) {
      if (te.isFunction(s2[5]) && !s2[5](n2, s2)) {
        var l3 = new Error(re.fileCorrupted);
        throw l3.data = { offset: r + s2[2], field: s2[0] }, l3;
      }
    }), t.checkChecksum) {
      var i2 = N.calculateChecksum(e, r, true);
      if (i2 != n2.checksum) {
        var a2 = new Error(re.checksumCheckFailed);
        throw a2.data = { offset: r, header: n2, checksum: i2 }, a2;
      }
    }
    return n2;
  }
  function lr(e, r, t, n2) {
    return n2.extractData ? t.size <= 0 ? new Uint8Array() : e.slice(r, r + t.size) : null;
  }
  function cr(e, r) {
    var t = {};
    return N.posixHeader.forEach(function(n2) {
      var o = n2[0];
      nr[o] || (t[o] = e[o]);
    }), t.isOldGNUFormat = e.ustar == rr.OLDGNU_MAGIC, r && (t.data = r), t;
  }
  function ur(e, r) {
    r = te.extend({}, tr, r);
    for (var t = [], n2 = 0, o = e.length; o - n2 >= N.recordSize; ) {
      e = te.toUint8Array(e);
      var i2 = sr(e, n2, r);
      if (!i2) break;
      n2 += or(i2);
      var a2 = lr(e, n2, i2, r);
      if (t.push(cr(i2, a2)), n2 += ir(i2.size), ar(e, n2)) break;
    }
    return t;
  }
  ye.exports.untar = ur;
});
var Ae = D((qr, we) => {
  "use strict";
  u();
  var dr = B(), _r = j2(), fr = Fe(), mr = he();
  dr.extend(we.exports, fr, mr, _r);
});
u();
u();
var O = L(Ae(), 1);
async function ne(e, r, t = "pgdata", n2 = "auto") {
  let o = vr(e, r), [i2, a2] = await gr(o, n2), s2 = t + (a2 ? ".tar.gz" : ".tar"), l3 = a2 ? "application/x-gzip" : "application/x-tar";
  return typeof File < "u" ? new File([i2], s2, { type: l3 }) : new Blob([i2], { type: l3 });
}
var pr = ["application/x-gtar", "application/x-tar+gzip", "application/x-gzip", "application/gzip"];
async function $r(e, r, t) {
  let n2 = new Uint8Array(await r.arrayBuffer()), o = typeof File < "u" && r instanceof File ? r.name : void 0;
  (pr.includes(r.type) || o?.endsWith(".tgz") || o?.endsWith(".tar.gz")) && (n2 = await be(n2));
  let a2;
  try {
    a2 = (0, O.untar)(n2);
  } catch (c2) {
    if (c2 instanceof Error && c2.message.includes("File is corrupted")) n2 = await be(n2), a2 = (0, O.untar)(n2);
    else throw c2;
  }
  let s2 = /* @__PURE__ */ new Set(), l3 = (c2) => {
    let u3 = c2.replace(/\/+$/, "");
    u3.length && !s2.has(u3) && (e.mkdirTree(u3), s2.add(u3));
  };
  for (let c2 of a2) {
    let u3 = `${t}/${c2.name}`;
    if (l3(u3.split("/").slice(0, -1).join("/")), c2.type === O.REGTYPE) {
      e.writeFile(u3, c2.data);
      let d3 = wr(c2.modifyTime);
      e.utime(u3, d3, d3);
    } else c2.type === O.DIRTYPE && l3(u3);
  }
}
function Sr(e, r) {
  let t = [], n2 = (o) => {
    e.readdir(o).forEach((a2) => {
      if (a2 === "." || a2 === "..") return;
      let s2 = o + "/" + a2, l3 = e.stat(s2), c2 = e.isFile(l3.mode) ? e.readFile(s2, { encoding: "binary" }) : new Uint8Array(0);
      t.push({ name: s2.substring(r.length), mode: l3.mode, size: l3.size, type: e.isFile(l3.mode) ? O.REGTYPE : O.DIRTYPE, modifyTime: l3.mtime, data: c2 }), e.isDir(l3.mode) && n2(s2);
    });
  };
  return n2(r), t;
}
function vr(e, r) {
  let t = Sr(e, r);
  return (0, O.tar)(t);
}
async function gr(e, r = "auto") {
  if (r === "none") return [e, false];
  if (typeof CompressionStream < "u") return [await Er(e), true];
  if (typeof process < "u" && process.versions && process.versions.node) return [await Fr(e), true];
  if (r === "auto") return [e, false];
  throw new Error("Compression not supported in this environment");
}
async function Er(e) {
  let r = new CompressionStream("gzip"), t = r.writable.getWriter(), n2 = r.readable.getReader();
  t.write(e), t.close();
  let o = [];
  for (; ; ) {
    let { value: s2, done: l3 } = await n2.read();
    if (l3) break;
    s2 && o.push(s2);
  }
  let i2 = new Uint8Array(o.reduce((s2, l3) => s2 + l3.length, 0)), a2 = 0;
  return o.forEach((s2) => {
    i2.set(s2, a2), a2 += s2.length;
  }), i2;
}
async function Fr(e) {
  let { promisify: r } = await import("./util-I3RTW67E.js"), { gzip: t } = await import("./zlib-GTAZBQUO.js");
  return await r(t)(e);
}
async function be(e) {
  if (typeof CompressionStream < "u") return await yr(e);
  if (typeof process < "u" && process.versions && process.versions.node) return await hr(e);
  throw new Error("Unsupported environment for decompression");
}
async function yr(e) {
  let r = new DecompressionStream("gzip"), t = r.writable.getWriter(), n2 = r.readable.getReader();
  t.write(e), t.close();
  let o = [];
  for (; ; ) {
    let { value: s2, done: l3 } = await n2.read();
    if (l3) break;
    s2 && o.push(s2);
  }
  let i2 = new Uint8Array(o.reduce((s2, l3) => s2 + l3.length, 0)), a2 = 0;
  return o.forEach((s2) => {
    i2.set(s2, a2), a2 += s2.length;
  }), i2;
}
async function hr(e) {
  let { promisify: r } = await import("./util-I3RTW67E.js"), { gunzip: t } = await import("./zlib-GTAZBQUO.js");
  return await r(t)(e);
}
function wr(e) {
  return e ? typeof e == "number" ? e * 1e3 : e.getTime() : Date.now();
}
u();
u();
u();
async function Ar(moduleArg = {}) {
  var Module = moduleArg, ENVIRONMENT_IS_WEB = !!globalThis.window, ENVIRONMENT_IS_WORKER = !!globalThis.WorkerGlobalScope, ENVIRONMENT_IS_NODE = globalThis.process?.versions?.node && globalThis.process?.type != "renderer";
  if (ENVIRONMENT_IS_NODE) {
    let { createRequire: e } = await import("./node_module-BHBDTERE.js");
    var require = e(import.meta.url);
  }
  var programArgs = [], thisProgram = "./this.program", quit_ = (e, r) => {
    throw r;
  }, _scriptName = import.meta.url, scriptDirectory = "";
  function locateFile(e) {
    return Module.locateFile ? Module.locateFile(e, scriptDirectory) : scriptDirectory + e;
  }
  var readAsync, readBinary;
  if (ENVIRONMENT_IS_NODE) {
    var fs = require("node:fs");
    _scriptName.startsWith("file:") && (scriptDirectory = require("node:path").dirname(require("node:url").fileURLToPath(_scriptName)) + "/"), readBinary = (e) => {
      e = isFileURI(e) ? new URL(e) : e;
      var r = fs.readFileSync(e);
      return r;
    }, readAsync = async (e, r = true) => {
      e = isFileURI(e) ? new URL(e) : e;
      var t = fs.readFileSync(e, r ? void 0 : "utf8");
      return t;
    }, process.argv.length > 1 && (thisProgram = process.argv[1].replace(/\\/g, "/")), programArgs = process.argv.slice(2), quit_ = (e, r) => {
      throw process.exitCode = e, r;
    };
  } else if (ENVIRONMENT_IS_WEB || ENVIRONMENT_IS_WORKER) {
    try {
      scriptDirectory = new URL(".", _scriptName).href;
    } catch {
    }
    ENVIRONMENT_IS_WORKER && (readBinary = (e) => {
      var r = new XMLHttpRequest();
      return r.open("GET", e, false), r.responseType = "arraybuffer", r.send(null), new Uint8Array(r.response);
    }), readAsync = async (e) => {
      var r = await fetch(e, { credentials: "same-origin" });
      if (r.ok) return r.arrayBuffer();
      throw new Error(r.status + " : " + r.url);
    };
  }
  var out = console.log.bind(console), err = console.error.bind(console), dynamicLibraries = [], wasmBinary, ABORT = false, EXITSTATUS, isFileURI = (e) => e.startsWith("file://");
  class EmscriptenEH {
  }
  class EmscriptenSjLj extends EmscriptenEH {
  }
  var runtimeInitialized = false, runtimeExited = false;
  function getMemoryBuffer() {
    return wasmMemory.buffer;
  }
  function updateMemoryViews() {
    if (!HEAP8?.buffer?.resizable) {
      var e = getMemoryBuffer();
      HEAP8 = new Int8Array(e), HEAP16 = new Int16Array(e), Module.HEAPU8 = HEAPU8 = new Uint8Array(e), HEAPU16 = new Uint16Array(e), HEAP32 = new Int32Array(e), HEAPU32 = new Uint32Array(e), HEAPF32 = new Float32Array(e), HEAPF64 = new Float64Array(e), HEAP64 = new BigInt64Array(e), HEAPU64 = new BigUint64Array(e);
    }
  }
  function initMemory() {
    if (Module.wasmMemory) wasmMemory = Module.wasmMemory;
    else {
      var e = Module.INITIAL_MEMORY || 18874368;
      wasmMemory = new WebAssembly.Memory({ initial: e / 65536, maximum: 32768 });
    }
    updateMemoryViews();
  }
  var __RELOC_FUNCS__ = [];
  function preRun() {
    var e = Module.preRun;
    e && (typeof e == "function" && (e = [e]), onPreRuns.push(...e)), callRuntimeCallbacks(onPreRuns);
  }
  function initRuntime() {
    runtimeInitialized = true, callRuntimeCallbacks(__RELOC_FUNCS__), !Module.noFSInit && !FS.initialized && FS.init(), TTY.init(), SOCKFS.root = FS.mount(SOCKFS, {}, null), wasmExports.__wasm_call_ctors(), callRuntimeCallbacks(onPostCtors), FS.ignorePermissions = false;
  }
  function exitRuntime() {
    ___funcs_on_exit(), FS.quit(), TTY.shutdown(), clearTimers(), runtimeExited = true;
  }
  function postRun() {
    var e = Module.postRun;
    e && (typeof e == "function" && (e = [e]), onPostRuns.push(...e)), callRuntimeCallbacks(onPostRuns);
  }
  function abort(e) {
    throw Module.onAbort?.(e), e = `Aborted(${e})`, err(e), ABORT = true, e += ". Build with -sASSERTIONS for more info.", new WebAssembly.RuntimeError(e);
  }
  var wasmBinaryFile;
  function findWasmBinary() {
    return Module.locateFile ? locateFile("initdb.wasm") : new URL("initdb.wasm", import.meta.url).href;
  }
  function getBinarySync(e) {
    if (readBinary) return readBinary(e);
    throw "both async and sync fetching of the wasm failed";
  }
  async function getWasmBinary(e) {
    if (!wasmBinary) try {
      var r = await readAsync(e);
      return new Uint8Array(r);
    } catch {
    }
    return getBinarySync(e);
  }
  async function instantiateArrayBuffer(e, r) {
    try {
      var t = await getWasmBinary(e), n2 = await WebAssembly.instantiate(t, r);
      return n2;
    } catch (o) {
      err(`failed to asynchronously prepare wasm: ${o}`), abort(o);
    }
  }
  async function instantiateAsync(e, r, t) {
    if (!e && !ENVIRONMENT_IS_NODE) try {
      var n2 = fetch(r, { credentials: "same-origin" }), o = await WebAssembly.instantiateStreaming(n2, t);
      return o;
    } catch (i2) {
      err(`wasm streaming compile failed: ${i2}`), err("falling back to ArrayBuffer instantiation");
    }
    return instantiateArrayBuffer(r, t);
  }
  function getWasmImports() {
    var e = new Proxy(/* @__PURE__ */ new Set([]), GOTHandler), r = { env: wasmImports, wasi_snapshot_preview1: wasmImports, "GOT.mem": e, "GOT.func": e };
    return r;
  }
  async function createWasm() {
    async function e(i2, a2) {
      wasmExports = i2.exports;
      var s2 = wasmExports;
      mergeLibSymbols(wasmExports, "main");
      var l3 = getDylinkMetadata(a2);
      return l3.neededDynlibs && (dynamicLibraries = l3.neededDynlibs.concat(dynamicLibraries)), assignWasmExports(wasmExports), updateGOT(s2), LDSO.init(), await loadDylibs(), wasmExports;
    }
    var r = getWasmImports(), t = Module.instantiateWasm;
    if (t) return new Promise((i2) => {
      t(r, (a2, s2) => i2(e(a2, s2)));
    });
    wasmBinaryFile ?? (wasmBinaryFile = findWasmBinary());
    var n2 = await instantiateAsync(wasmBinary, wasmBinaryFile, r), o = await (function(i2) {
      return e(i2.instance, i2.module);
    })(n2);
    return o;
  }
  class ExitStatus {
    constructor(r) {
      P(this, "name", "ExitStatus");
      this.message = `Program terminated with exit(${r})`, this.status = r;
    }
  }
  var GOT = {}, GOTHandler = { get(e, r) {
    var t = GOT[r];
    return t || (t = GOT[r] = new WebAssembly.Global({ value: "i32", mutable: true }, -1)), e.has(r) || (t.required = true), t;
  } }, HEAP16, HEAP32, HEAP64, HEAP8, HEAPF32, HEAPF64, HEAPU16, HEAPU32, HEAPU64, HEAPU8, callRuntimeCallbacks = (e) => {
    for (; e.length > 0; ) e.shift()(Module);
  }, onPostRuns = [], onPreRuns = [], UTF8Decoder = globalThis.TextDecoder && new TextDecoder(), findStringEnd = (e, r, t, n2) => {
    var o = r + t;
    if (n2) return o;
    for (; e[r] && !(r >= o); ) ++r;
    return r;
  }, UTF8ArrayToString = (e, r = 0, t, n2) => {
    var o = findStringEnd(e, r, t, n2);
    if (o - r > 16 && e.buffer && UTF8Decoder) return UTF8Decoder.decode(e.subarray(r, o));
    for (var i2 = ""; r < o; ) {
      var a2 = e[r++];
      if (!(a2 & 128)) {
        i2 += String.fromCharCode(a2);
        continue;
      }
      var s2 = e[r++] & 63;
      if ((a2 & 224) == 192) {
        i2 += String.fromCharCode((a2 & 31) << 6 | s2);
        continue;
      }
      var l3 = e[r++] & 63;
      if ((a2 & 240) == 224 ? a2 = (a2 & 15) << 12 | s2 << 6 | l3 : a2 = (a2 & 7) << 18 | s2 << 12 | l3 << 6 | e[r++] & 63, a2 < 65536) i2 += String.fromCharCode(a2);
      else {
        var c2 = a2 - 65536;
        i2 += String.fromCharCode(55296 | c2 >> 10, 56320 | c2 & 1023);
      }
    }
    return i2;
  }, getDylinkMetadata = (e) => {
    var r = 0, t = 0;
    function n2() {
      return e[r++];
    }
    function o() {
      for (var S2 = 0, y2 = 1; ; ) {
        var E = e[r++];
        if (S2 += (E & 127) * y2, y2 *= 128, !(E & 128)) break;
      }
      return S2;
    }
    function i2() {
      var S2 = o();
      return r += S2, UTF8ArrayToString(e, r - S2, S2);
    }
    function a2() {
      for (var S2 = o(), y2 = []; S2--; ) y2.push(i2());
      return y2;
    }
    function s2(S2, y2) {
      if (S2) throw new Error(y2);
    }
    if (e instanceof WebAssembly.Module) {
      var l3 = WebAssembly.Module.customSections(e, "dylink.0");
      s2(!l3.length, "need dylink section"), e = new Uint8Array(l3[0]), t = e.length;
    } else {
      var c2 = new Uint32Array(new Uint8Array(e.subarray(0, 24)).buffer), u3 = c2[0] == 1836278016;
      s2(!u3, "need to see wasm magic number"), s2(e[8], "need the dylink section to be first"), r = 9;
      var d3 = o();
      t = r + d3;
      var f2 = i2();
      s2(f2 !== "dylink.0");
    }
    for (var _2 = { neededDynlibs: [], tlsExports: /* @__PURE__ */ new Set(), weakImports: /* @__PURE__ */ new Set(), runtimePaths: [] }; r < t; ) {
      var m2 = n2(), F2 = o();
      if (m2 === 1) _2.memorySize = o(), _2.memoryAlign = o(), _2.tableSize = o(), _2.tableAlign = o();
      else if (m2 === 2) _2.neededDynlibs = a2();
      else if (m2 === 3) for (var v2 = o(); v2--; ) {
        var g3 = i2(), h3 = o();
        h3 & 256 && _2.tlsExports.add(g3);
      }
      else if (m2 === 4) for (v2 = o(); v2--; ) i2(), g3 = i2(), h3 = o(), (h3 & 3) == 1 && _2.weakImports.add(g3);
      else if (m2 === 5) _2.runtimePaths = a2();
      else if (m2 === 6) {
        var p3 = i2();
        s2(p3 !== "wasm32", `incorrect architecture (${p3} vs wasm32)`);
      } else r += F2;
    }
    return _2;
  }, newDSO = (e, r, t) => {
    var n2 = { refcount: 1 / 0, name: e, exports: t, global: true };
    return LDSO.loadedLibsByName[e] = n2, r != null && (LDSO.loadedLibsByHandle[r] = n2), n2;
  }, LDSO = { loadedLibsByName: {}, loadedLibsByHandle: {}, init() {
    newDSO("__main__", 0, wasmImports);
  } }, alignMemory = (e, r) => Math.ceil(e / r) * r, getMemory = (e) => {
    if (runtimeInitialized) return _calloc(e, 1);
    var r = ___heap_base, t = r + alignMemory(e, 16);
    ___heap_base = t;
    var n2 = _emscripten_get_sbrk_ptr();
    return HEAPU32[n2 >> 2] = t, r;
  }, isInternalSym = (e) => ["memory", "__memory_base", "__table_base", "__stack_pointer", "__indirect_function_table", "__cpp_exception", "__c_longjmp", "__wasm_apply_data_relocs", "__dso_handle", "__tls_size", "__tls_align", "__set_stack_limits", "_emscripten_tls_init", "__wasm_init_tls", "__wasm_call_ctors", "__start_em_asm", "__stop_em_asm", "__start_em_js", "__stop_em_js"].includes(e) || e.startsWith("__em_js__"), wasmTableMirror = [], getWasmTableEntry = (e) => {
    var r = wasmTableMirror[e];
    return r || (wasmTableMirror[e] = r = wasmTable.get(e)), r;
  }, updateTableMap = (e, r) => {
    if (functionsInTableMap) for (var t = e; t < e + r; t++) {
      var n2 = getWasmTableEntry(t);
      n2 && functionsInTableMap.set(n2, t);
    }
  }, functionsInTableMap, getFunctionAddress = (e) => (functionsInTableMap || (functionsInTableMap = /* @__PURE__ */ new WeakMap(), updateTableMap(0, wasmTable.length)), functionsInTableMap.get(e) || 0), freeTableIndexes = [], getEmptyTableSlot = () => freeTableIndexes.length ? freeTableIndexes.pop() : wasmTable.grow(1), setWasmTableEntry = (e, r) => {
    wasmTable.set(e, r), wasmTableMirror[e] = wasmTable.get(e);
  }, uleb128EncodeWithLen = (e) => {
    let r = e.length;
    return [r % 128 | 128, r >> 7, ...e];
  }, wasmTypeCodes = { i: 127, p: 127, j: 126, f: 125, d: 124, e: 111 }, generateTypePack = (e) => uleb128EncodeWithLen(Array.from(e, (r) => {
    var t = wasmTypeCodes[r];
    return t;
  })), convertJsFunctionToWasm = (e, r) => {
    var t = Uint8Array.of(0, 97, 115, 109, 1, 0, 0, 0, 1, ...uleb128EncodeWithLen([1, 96, ...generateTypePack(r.slice(1)), ...generateTypePack(r[0] === "v" ? "" : r[0])]), 2, 7, 1, 1, 101, 1, 102, 0, 0, 7, 5, 1, 1, 102, 0, 0), n2 = new WebAssembly.Module(t), o = new WebAssembly.Instance(n2, { e: { f: e } }), i2 = o.exports.f;
    return i2;
  }, addFunction = (e, r) => {
    var t = getFunctionAddress(e);
    if (t) return t;
    var n2 = getEmptyTableSlot();
    try {
      setWasmTableEntry(n2, e);
    } catch (i2) {
      if (!(i2 instanceof TypeError)) throw i2;
      var o = convertJsFunctionToWasm(e, r);
      setWasmTableEntry(n2, o);
    }
    return functionsInTableMap.set(e, n2), n2;
  }, updateGOT = (e, r) => {
    for (var t in e) if (!isInternalSym(t)) {
      var n2 = e[t], o = GOT[t] && GOT[t].value != -1;
      if (r || !o) {
        var i2;
        if (typeof n2 == "function") i2 = addFunction(n2);
        else if (typeof n2.value == "number") i2 = n2;
        else continue;
        GOT[t] ?? (GOT[t] = new WebAssembly.Global({ value: "i32", mutable: true })), GOT[t].value = i2;
      }
    }
  }, isImmutableGlobal = (e) => {
    if (e instanceof WebAssembly.Global) try {
      e.value = e.value;
    } catch {
      return true;
    }
    return false;
  }, relocateExports = (e, r = 0) => {
    function t(i2, a2) {
      return isImmutableGlobal(a2) ? new WebAssembly.Global({ value: "i32" }, a2.value + r) : a2;
    }
    var n2 = {};
    for (var o in e) n2[o] = t(0, e[o]);
    return n2;
  }, isSymbolDefined = (e) => {
    var r = wasmImports[e];
    return !(!r || r.stub);
  }, createNamedFunction = (e, r) => Object.defineProperty(r, "name", { value: e }), dynCall = (e, r, t = []) => {
    var n2 = getWasmTableEntry(r), o = n2(...t);
    return /* @__PURE__ */ (function(i2) {
      return i2;
    })(o);
  }, stackSave = () => _emscripten_stack_get_current(), stackRestore = (e) => __emscripten_stack_restore(e), createInvokeFunction = (e) => (r, ...t) => {
    var n2 = stackSave();
    try {
      return dynCall(e, r, t);
    } catch (o) {
      if (stackRestore(n2), !(o instanceof EmscriptenEH)) throw o;
      if (_setThrew(1, 0), e[0] == "j") return 0n;
    }
  }, resolveGlobalSymbol = (e) => {
    var r;
    return isSymbolDefined(e) ? r = wasmImports[e] : e.startsWith("invoke_") && (r = wasmImports[e] = createNamedFunction(e, createInvokeFunction(e.split("_")[1]))), { sym: r, name: e };
  }, onPostCtors = [], addOnPostCtor = (e) => {
    onPostCtors.push(e);
  }, UTF8ToString = (e, r, t) => e ? UTF8ArrayToString(HEAPU8, e, r, t) : "", loadWebAssemblyModule = (binary, flags, libName, localScope, handle) => {
    var metadata = getDylinkMetadata(binary);
    function loadModule() {
      var memAlign = Math.pow(2, metadata.memoryAlign), memoryBase = metadata.memorySize ? alignMemory(getMemory(metadata.memorySize + memAlign), memAlign) : 0, tableBase = metadata.tableSize ? wasmTable.length : 0;
      handle && (HEAP8[handle + 8] = 1, HEAPU32[handle + 12 >> 2] = memoryBase, HEAP32[handle + 16 >> 2] = metadata.memorySize, HEAPU32[handle + 20 >> 2] = tableBase, HEAP32[handle + 24 >> 2] = metadata.tableSize), metadata.tableSize && wasmTable.grow(metadata.tableSize);
      var moduleExports;
      function resolveSymbol(e) {
        var r = resolveGlobalSymbol(e).sym;
        return !r && localScope && (r = localScope[e]), r || (r = moduleExports[e]), r;
      }
      var proxyHandler = { get(e, r) {
        switch (r) {
          case "__memory_base":
            return memoryBase;
          case "__table_base":
            return tableBase;
        }
        if (r in wasmImports && !wasmImports[r].stub) {
          var t = wasmImports[r];
          return t;
        }
        if (!(r in e)) {
          var n2;
          e[r] = (...o) => (n2 || (n2 = resolveSymbol(r)), n2(...o));
        }
        return e[r];
      } }, proxy = new Proxy({}, proxyHandler), GOTProxy = new Proxy(metadata.weakImports, GOTHandler), info = { "GOT.mem": GOTProxy, "GOT.func": GOTProxy, env: proxy, wasi_snapshot_preview1: proxy };
      function postInstantiation(module, instance) {
        updateTableMap(tableBase, metadata.tableSize), moduleExports = relocateExports(instance.exports, memoryBase), updateGOT(moduleExports), flags.allowUndefined || reportUndefinedSymbols();
        function addEmAsm(addr, body) {
          for (var args = [], arity = 0; ; arity++) {
            var argName = "$" + arity;
            if (!body.includes(argName)) break;
            args.push(argName);
          }
          args = args.join();
          var func = `(${args}) => { ${body} };`;
          ASM_CONSTS[start] = eval(func);
        }
        if ("__start_em_asm" in moduleExports) for (var start = moduleExports.__start_em_asm.value, stop = moduleExports.__stop_em_asm.value; start < stop; ) {
          var jsString = UTF8ToString(start);
          addEmAsm(start, jsString), start = HEAPU8.indexOf(0, start) + 1;
        }
        function addEmJs(name, cSig, body) {
          var jsArgs = [];
          if (cSig = cSig.slice(1, -1), cSig != "void") {
            cSig = cSig.split(",");
            for (var arg of cSig) {
              var jsArg = arg.split(" ").pop();
              jsArgs.push(jsArg.replaceAll("*", ""));
            }
          }
          var func = `(${jsArgs}) => ${body};`;
          moduleExports[name] = eval(func);
        }
        for (var name in moduleExports) if (name.startsWith("__em_js__")) {
          var start = moduleExports[name].value, jsString = UTF8ToString(start), [sig, body] = jsString.split("<::>");
          addEmJs(name.replace("__em_js__", ""), sig, body), delete moduleExports[name];
        }
        var applyRelocs = moduleExports.__wasm_apply_data_relocs;
        applyRelocs && (runtimeInitialized ? applyRelocs() : __RELOC_FUNCS__.push(applyRelocs));
        var init = moduleExports.__wasm_call_ctors;
        return init && (runtimeInitialized ? init() : addOnPostCtor(init)), moduleExports;
      }
      if (flags.loadAsync) return (async () => {
        var e;
        return binary instanceof WebAssembly.Module ? e = new WebAssembly.Instance(binary, info) : { module: binary, instance: e } = await WebAssembly.instantiate(binary, info), postInstantiation(binary, e);
      })();
      var module = binary instanceof WebAssembly.Module ? binary : new WebAssembly.Module(binary), instance = new WebAssembly.Instance(module, info);
      return postInstantiation(module, instance);
    }
    if (flags = { ...flags, rpath: { parentLibPath: libName, paths: metadata.runtimePaths } }, flags.loadAsync) return metadata.neededDynlibs.reduce((e, r) => e.then(() => (r = findLibraryFS(r, flags.rpath) ?? r, loadDynamicLibrary(r, flags, localScope))), Promise.resolve()).then(loadModule);
    for (var needed of metadata.neededDynlibs) needed = findLibraryFS(needed, flags.rpath) ?? needed, loadDynamicLibrary(needed, flags, localScope);
    return loadModule();
  }, mergeLibSymbols = (e) => {
    for (var [r, t] of Object.entries(e)) {
      let n2 = (i2) => {
        isSymbolDefined(i2) || (wasmImports[i2] = t);
      };
      n2(r);
      let o = "__main_argc_argv";
      r == "main" && n2(o), r == o && n2("main");
    }
  }, asyncLoad = async (e) => {
    var r = await readAsync(e);
    return new Uint8Array(r);
  }, preloadPlugins = [], registerWasmPlugin = () => {
    var e = { canHandle: (r) => !Module.noWasmDecoding && r.endsWith(".so"), handle: async (r, t) => {
      try {
        var n2 = await loadWebAssemblyModule(r, { loadAsync: true, nodelete: true }, t, {});
      } catch (o) {
        throw new Error(`failed to instantiate wasm: ${t}: ${o}`);
      }
      return preloadedWasm[t] = n2, r;
    } };
    preloadPlugins.push(e);
  }, preloadedWasm = {}, PATH = { isAbs: (e) => e.charAt(0) === "/", splitPath: (e) => /^(\/?|)([\s\S]*?)((?:\.{1,2}|[^\/]+?|)(\.[^.\/]*|))(?:[\/]*)$/.exec(e).slice(1), normalizeArray: (e, r) => {
    for (var t = 0, n2 = e.length - 1; n2 >= 0; n2--) {
      var o = e[n2];
      o === "." ? e.splice(n2, 1) : o === ".." ? (e.splice(n2, 1), t++) : t && (e.splice(n2, 1), t--);
    }
    if (r) for (; t; t--) e.unshift("..");
    return e;
  }, normalize: (e) => {
    var r = PATH.isAbs(e), t = e.slice(-1) === "/";
    return e = PATH.normalizeArray(e.split("/").filter((n2) => !!n2), !r).join("/"), !e && !r && (e = "."), e && t && (e += "/"), (r ? "/" : "") + e;
  }, dirname: (e) => {
    var r = PATH.splitPath(e), t = r[0], n2 = r[1];
    return !t && !n2 ? "." : (n2 && (n2 = n2.slice(0, -1)), t + n2);
  }, basename: (e) => e && e.match(/([^\/]+|\/)\/*$/)[1], join: (...e) => PATH.normalize(e.join("/")), join2: (e, r) => PATH.normalize(e + "/" + r) }, replaceORIGIN = (e, r) => {
    if (r.startsWith("$ORIGIN")) {
      var t = PATH.dirname(e);
      return r.replace("$ORIGIN", t);
    }
    return r;
  }, withStackSave = (e) => {
    var r = stackSave(), t = e();
    return stackRestore(r), t;
  }, stackAlloc = (e) => __emscripten_stack_alloc(e), lengthBytesUTF8 = (e) => {
    for (var r = 0, t = 0; t < e.length; ++t) {
      var n2 = e.charCodeAt(t);
      n2 <= 127 ? r++ : n2 <= 2047 ? r += 2 : n2 >= 55296 && n2 <= 57343 ? (r += 4, ++t) : r += 3;
    }
    return r;
  }, stringToUTF8Array = (e, r, t, n2) => {
    if (!(n2 > 0)) return 0;
    for (var o = t, i2 = t + n2 - 1, a2 = 0; a2 < e.length; ++a2) {
      var s2 = e.codePointAt(a2);
      if (s2 <= 127) {
        if (t >= i2) break;
        r[t++] = s2;
      } else if (s2 <= 2047) {
        if (t + 1 >= i2) break;
        r[t++] = 192 | s2 >> 6, r[t++] = 128 | s2 & 63;
      } else if (s2 <= 65535) {
        if (t + 2 >= i2) break;
        r[t++] = 224 | s2 >> 12, r[t++] = 128 | s2 >> 6 & 63, r[t++] = 128 | s2 & 63;
      } else {
        if (t + 3 >= i2) break;
        r[t++] = 240 | s2 >> 18, r[t++] = 128 | s2 >> 12 & 63, r[t++] = 128 | s2 >> 6 & 63, r[t++] = 128 | s2 & 63, a2++;
      }
    }
    return r[t] = 0, t - o;
  }, stringToUTF8 = (e, r, t) => stringToUTF8Array(e, HEAPU8, r, t), stringToUTF8OnStack = (e) => {
    var r = lengthBytesUTF8(e) + 1, t = stackAlloc(r);
    return stringToUTF8(e, t, r), t;
  }, initRandomFill = () => {
    if (ENVIRONMENT_IS_NODE) {
      var e = require("node:crypto");
      return (r) => (e.randomFillSync(r), 0);
    }
    return (r) => (crypto.getRandomValues(r), 0);
  }, randomFill = (e) => (randomFill = initRandomFill())(e), PATH_FS = { resolve: (...e) => {
    for (var r = "", t = false, n2 = e.length - 1; n2 >= -1 && !t; n2--) {
      var o = n2 >= 0 ? e[n2] : FS.cwd();
      if (typeof o != "string") throw new TypeError("Arguments to path.resolve must be strings");
      if (!o) return "";
      r = o + "/" + r, t = PATH.isAbs(o);
    }
    return r = PATH.normalizeArray(r.split("/").filter((i2) => !!i2), !t).join("/"), (t ? "/" : "") + r || ".";
  }, relative: (e, r) => {
    e = PATH_FS.resolve(e).slice(1), r = PATH_FS.resolve(r).slice(1);
    function t(c2) {
      for (var u3 = 0; u3 < c2.length && c2[u3] === ""; u3++) ;
      for (var d3 = c2.length - 1; d3 >= 0 && c2[d3] === ""; d3--) ;
      return u3 > d3 ? [] : c2.slice(u3, d3 - u3 + 1);
    }
    for (var n2 = t(e.split("/")), o = t(r.split("/")), i2 = Math.min(n2.length, o.length), a2 = i2, s2 = 0; s2 < i2; s2++) if (n2[s2] !== o[s2]) {
      a2 = s2;
      break;
    }
    var l3 = [];
    for (s2 = a2; s2 < n2.length; s2++) l3.push("..");
    return l3 = l3.concat(o.slice(a2)), l3.join("/");
  } }, FS_stdin_getChar_buffer = [], intArrayFromString = (e, r, t) => {
    var n2 = t > 0 ? t : lengthBytesUTF8(e) + 1, o = new Array(n2), i2 = stringToUTF8Array(e, o, 0, o.length);
    return r && (o.length = i2), o;
  }, FS_stdin_getChar = () => {
    if (!FS_stdin_getChar_buffer.length) {
      var e = null;
      if (ENVIRONMENT_IS_NODE) {
        var r = Buffer.alloc(256), t = 0;
        try {
          t = fs.readSync(process.stdin.fd, r, 0, 256);
        } catch (n2) {
          if (n2.toString().includes("EOF")) t = 0;
          else throw n2;
        }
        t > 0 && (e = r.toString("utf-8", 0, t));
      } else globalThis.window?.prompt && (e = window.prompt("Input: "), e !== null && (e += `
`));
      if (!e) return null;
      FS_stdin_getChar_buffer = intArrayFromString(e, true);
    }
    return FS_stdin_getChar_buffer.shift();
  }, TTY = { ttys: [], init() {
  }, shutdown() {
  }, register(e, r) {
    TTY.ttys[e] = { input: [], output: [], ops: r }, FS.registerDevice(e, TTY.stream_ops);
  }, stream_ops: { open(e) {
    var r = TTY.ttys[e.node.rdev];
    if (!r) throw new FS.ErrnoError(43);
    e.tty = r, e.seekable = false;
  }, close(e) {
    e.tty.ops.fsync(e.tty);
  }, fsync(e) {
    e.tty.ops.fsync(e.tty);
  }, read(e, r, t, n2, o) {
    if (!e.tty || !e.tty.ops.get_char) throw new FS.ErrnoError(60);
    for (var i2 = 0, a2 = 0; a2 < n2; a2++) {
      var s2;
      try {
        s2 = e.tty.ops.get_char(e.tty);
      } catch {
        throw new FS.ErrnoError(29);
      }
      if (s2 === void 0 && !i2) throw new FS.ErrnoError(6);
      if (s2 == null || (i2++, r[t + a2] = s2, s2 === 10)) break;
    }
    return i2 && (e.node.atime = Date.now()), i2;
  }, write(e, r, t, n2, o) {
    if (!e.tty || !e.tty.ops.put_char) throw new FS.ErrnoError(60);
    try {
      for (var i2 = 0; i2 < n2; i2++) e.tty.ops.put_char(e.tty, r[t + i2]);
    } catch {
      throw new FS.ErrnoError(29);
    }
    return n2 && (e.node.mtime = e.node.ctime = Date.now()), i2;
  } }, default_tty_ops: { get_char(e) {
    return FS_stdin_getChar();
  }, put_char(e, r) {
    r === null || r === 10 ? (out(UTF8ArrayToString(e.output)), e.output = []) : r != 0 && e.output.push(r);
  }, fsync(e) {
    e.output?.length > 0 && (out(UTF8ArrayToString(e.output)), e.output = []);
  }, ioctl_tcgets(e) {
    return { c_iflag: 25856, c_oflag: 5, c_cflag: 191, c_lflag: 35387, c_cc: [3, 28, 127, 21, 4, 0, 1, 0, 17, 19, 26, 0, 18, 15, 23, 22, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0] };
  }, ioctl_tcsets(e, r, t) {
    return 0;
  }, ioctl_tiocgwinsz(e) {
    return [24, 80];
  } }, default_tty1_ops: { put_char(e, r) {
    r === null || r === 10 ? (err(UTF8ArrayToString(e.output)), e.output = []) : r != 0 && e.output.push(r);
  }, fsync(e) {
    e.output?.length > 0 && (err(UTF8ArrayToString(e.output)), e.output = []);
  } } }, zeroMemory = (e, r) => HEAPU8.fill(0, e, e + r), mmapAlloc = (e) => {
    e = alignMemory(e, 65536);
    var r = _emscripten_builtin_memalign(65536, e);
    return r && zeroMemory(r, e), r;
  }, MEMFS = { ops_table: null, mount(e) {
    return MEMFS.createNode(null, "/", 16895, 0);
  }, createNode(e, r, t, n2) {
    if (FS.isBlkdev(t) || FS.isFIFO(t)) throw new FS.ErrnoError(63);
    MEMFS.ops_table || (MEMFS.ops_table = { dir: { node: { getattr: MEMFS.node_ops.getattr, setattr: MEMFS.node_ops.setattr, lookup: MEMFS.node_ops.lookup, mknod: MEMFS.node_ops.mknod, rename: MEMFS.node_ops.rename, unlink: MEMFS.node_ops.unlink, rmdir: MEMFS.node_ops.rmdir, readdir: MEMFS.node_ops.readdir, symlink: MEMFS.node_ops.symlink }, stream: { llseek: MEMFS.stream_ops.llseek } }, file: { node: { getattr: MEMFS.node_ops.getattr, setattr: MEMFS.node_ops.setattr }, stream: { llseek: MEMFS.stream_ops.llseek, read: MEMFS.stream_ops.read, write: MEMFS.stream_ops.write, mmap: MEMFS.stream_ops.mmap, msync: MEMFS.stream_ops.msync } }, link: { node: { getattr: MEMFS.node_ops.getattr, setattr: MEMFS.node_ops.setattr, readlink: MEMFS.node_ops.readlink }, stream: {} }, chrdev: { node: { getattr: MEMFS.node_ops.getattr, setattr: MEMFS.node_ops.setattr }, stream: FS.chrdev_stream_ops } });
    var o = FS.createNode(e, r, t, n2);
    return FS.isDir(o.mode) ? (o.node_ops = MEMFS.ops_table.dir.node, o.stream_ops = MEMFS.ops_table.dir.stream, o.contents = {}) : FS.isFile(o.mode) ? (o.node_ops = MEMFS.ops_table.file.node, o.stream_ops = MEMFS.ops_table.file.stream, o.usedBytes = 0, o.contents = MEMFS.emptyFileContents ?? (MEMFS.emptyFileContents = new Uint8Array(0))) : FS.isLink(o.mode) ? (o.node_ops = MEMFS.ops_table.link.node, o.stream_ops = MEMFS.ops_table.link.stream) : FS.isChrdev(o.mode) && (o.node_ops = MEMFS.ops_table.chrdev.node, o.stream_ops = MEMFS.ops_table.chrdev.stream), o.atime = o.mtime = o.ctime = Date.now(), e && (e.contents[r] = o, e.atime = e.mtime = e.ctime = o.atime), o;
  }, getFileDataAsTypedArray(e) {
    return e.contents.subarray(0, e.usedBytes);
  }, expandFileStorage(e, r) {
    var t = e.contents.length;
    if (!(t >= r)) {
      r = Math.max(r, t * (t < 1048576 ? 2 : 1.125) >>> 0), t && (r = Math.max(r, 256));
      var n2 = MEMFS.getFileDataAsTypedArray(e);
      e.contents = new Uint8Array(r), e.contents.set(n2);
    }
  }, resizeFileStorage(e, r) {
    if (e.usedBytes != r) {
      var t = e.contents;
      e.contents = new Uint8Array(r), e.contents.set(t.subarray(0, Math.min(r, e.usedBytes))), e.usedBytes = r;
    }
  }, node_ops: { getattr(e) {
    var r = {};
    return r.dev = FS.isChrdev(e.mode) ? e.id : 1, r.ino = e.id, r.mode = e.mode, r.nlink = 1, r.uid = 0, r.gid = 0, r.rdev = e.rdev, FS.isDir(e.mode) ? r.size = 4096 : FS.isFile(e.mode) ? r.size = e.usedBytes : FS.isLink(e.mode) ? r.size = e.link.length : r.size = 0, r.atime = new Date(e.atime), r.mtime = new Date(e.mtime), r.ctime = new Date(e.ctime), r.blksize = 4096, r.blocks = Math.ceil(r.size / r.blksize), r;
  }, setattr(e, r) {
    for (let t of ["mode", "atime", "mtime", "ctime"]) r[t] != null && (e[t] = r[t]);
    r.size !== void 0 && MEMFS.resizeFileStorage(e, r.size);
  }, lookup(e, r) {
    throw MEMFS.doesNotExistError || (MEMFS.doesNotExistError = new FS.ErrnoError(44), MEMFS.doesNotExistError.stack = "<generic error, no stack>"), MEMFS.doesNotExistError;
  }, mknod(e, r, t, n2) {
    return MEMFS.createNode(e, r, t, n2);
  }, rename(e, r, t) {
    var n2;
    try {
      n2 = FS.lookupNode(r, t);
    } catch {
    }
    if (n2 && FS.isDir(e.mode)) for (var o in n2.contents) throw new FS.ErrnoError(55);
    delete e.parent.contents[e.name], r.contents[t] = e, e.name = t, r.ctime = r.mtime = e.parent.ctime = e.parent.mtime = Date.now();
  }, unlink(e, r) {
    delete e.contents[r], e.ctime = e.mtime = Date.now();
  }, rmdir(e, r) {
    var t = FS.lookupNode(e, r);
    for (var n2 in t.contents) throw new FS.ErrnoError(55);
    delete e.contents[r], e.ctime = e.mtime = Date.now();
  }, readdir(e) {
    return [".", "..", ...Object.keys(e.contents)];
  }, symlink(e, r, t) {
    var n2 = MEMFS.createNode(e, r, 41471, 0);
    return n2.link = t, n2;
  }, readlink(e) {
    if (!FS.isLink(e.mode)) throw new FS.ErrnoError(28);
    return e.link;
  } }, stream_ops: { read(e, r, t, n2, o) {
    var i2 = e.node.contents;
    if (o >= e.node.usedBytes) return 0;
    var a2 = Math.min(e.node.usedBytes - o, n2);
    return r.set(i2.subarray(o, o + a2), t), a2;
  }, write(e, r, t, n2, o, i2) {
    if (r.buffer === HEAP8.buffer && (i2 = false), !n2) return 0;
    var a2 = e.node;
    return a2.mtime = a2.ctime = Date.now(), i2 ? (a2.contents = r.subarray(t, t + n2), a2.usedBytes = n2) : !a2.usedBytes && !o ? (a2.contents = r.slice(t, t + n2), a2.usedBytes = n2) : (MEMFS.expandFileStorage(a2, o + n2), a2.contents.set(r.subarray(t, t + n2), o), a2.usedBytes = Math.max(a2.usedBytes, o + n2)), n2;
  }, llseek(e, r, t) {
    var n2 = r;
    if (t === 1 ? n2 += e.position : t === 2 && FS.isFile(e.node.mode) && (n2 += e.node.usedBytes), n2 < 0) throw new FS.ErrnoError(28);
    return n2;
  }, mmap(e, r, t, n2, o) {
    if (!FS.isFile(e.node.mode)) throw new FS.ErrnoError(43);
    var i2, a2, s2 = e.node.contents;
    if (!(o & 2) && s2.buffer === HEAP8.buffer) a2 = false, i2 = s2.byteOffset;
    else {
      if (a2 = true, i2 = mmapAlloc(r), !i2) throw new FS.ErrnoError(48);
      s2 && ((t > 0 || t + r < s2.length) && (s2.subarray ? s2 = s2.subarray(t, t + r) : s2 = Array.prototype.slice.call(s2, t, t + r)), HEAP8.set(s2, i2));
    }
    return { ptr: i2, allocated: a2 };
  }, msync(e, r, t, n2, o) {
    return MEMFS.stream_ops.write(e, r, 0, n2, t, false), 0;
  } } }, FS_modeStringToFlags = (e) => {
    if (typeof e != "string") return e;
    var r = { r: 0, "r+": 2, w: 577, "w+": 578, a: 1089, "a+": 1090 }[e];
    if (typeof r > "u") throw new Error(`Unknown file open mode: ${e}`);
    return r;
  }, FS_fileDataToTypedArray = (e) => (typeof e == "string" && (e = intArrayFromString(e, true)), e.subarray || (e = new Uint8Array(e)), e), FS_getMode = (e, r) => {
    var t = 0;
    return e && (t |= 365), r && (t |= 146), t;
  }, ERRNO_CODES = { EPERM: 63, ENOENT: 44, ESRCH: 71, EINTR: 27, EIO: 29, ENXIO: 60, E2BIG: 1, ENOEXEC: 45, EBADF: 8, ECHILD: 12, EAGAIN: 6, EWOULDBLOCK: 6, ENOMEM: 48, EACCES: 2, EFAULT: 21, ENOTBLK: 105, EBUSY: 10, EEXIST: 20, EXDEV: 75, ENODEV: 43, ENOTDIR: 54, EISDIR: 31, EINVAL: 28, ENFILE: 41, EMFILE: 33, ENOTTY: 59, ETXTBSY: 74, EFBIG: 22, ENOSPC: 51, ESPIPE: 70, EROFS: 69, EMLINK: 34, EPIPE: 64, EDOM: 18, ERANGE: 68, ENOMSG: 49, EIDRM: 24, ECHRNG: 106, EL2NSYNC: 156, EL3HLT: 107, EL3RST: 108, ELNRNG: 109, EUNATCH: 110, ENOCSI: 111, EL2HLT: 112, EDEADLK: 16, ENOLCK: 46, EBADE: 113, EBADR: 114, EXFULL: 115, ENOANO: 104, EBADRQC: 103, EBADSLT: 102, EDEADLOCK: 16, EBFONT: 101, ENOSTR: 100, ENODATA: 116, ETIME: 117, ENOSR: 118, ENONET: 119, ENOPKG: 120, EREMOTE: 121, ENOLINK: 47, EADV: 122, ESRMNT: 123, ECOMM: 124, EPROTO: 65, EMULTIHOP: 36, EDOTDOT: 125, EBADMSG: 9, ENOTUNIQ: 126, EBADFD: 127, EREMCHG: 128, ELIBACC: 129, ELIBBAD: 130, ELIBSCN: 131, ELIBMAX: 132, ELIBEXEC: 133, ENOSYS: 52, ENOTEMPTY: 55, ENAMETOOLONG: 37, ELOOP: 32, EOPNOTSUPP: 138, EPFNOSUPPORT: 139, ECONNRESET: 15, ENOBUFS: 42, EAFNOSUPPORT: 5, EPROTOTYPE: 67, ENOTSOCK: 57, ENOPROTOOPT: 50, ESHUTDOWN: 140, ECONNREFUSED: 14, EADDRINUSE: 3, ECONNABORTED: 13, ENETUNREACH: 40, ENETDOWN: 38, ETIMEDOUT: 73, EHOSTDOWN: 142, EHOSTUNREACH: 23, EINPROGRESS: 26, EALREADY: 7, EDESTADDRREQ: 17, EMSGSIZE: 35, EPROTONOSUPPORT: 66, ESOCKTNOSUPPORT: 137, EADDRNOTAVAIL: 4, ENETRESET: 39, EISCONN: 30, ENOTCONN: 53, ETOOMANYREFS: 141, EUSERS: 136, EDQUOT: 19, ESTALE: 72, ENOTSUP: 138, ENOMEDIUM: 148, EILSEQ: 25, EOVERFLOW: 61, ECANCELED: 11, ENOTRECOVERABLE: 56, EOWNERDEAD: 62, ESTRPIPE: 135 }, PROXYFS = { mount(e) {
    return PROXYFS.createNode(null, "/", e.opts.fs.lstat(e.opts.root).mode, 0);
  }, createNode(e, r, t, n2) {
    if (!FS.isDir(t) && !FS.isFile(t) && !FS.isLink(t)) throw new FS.ErrnoError(ERRNO_CODES.EINVAL);
    var o = FS.createNode(e, r, t);
    return o.node_ops = PROXYFS.node_ops, o.stream_ops = PROXYFS.stream_ops, o;
  }, realPath(e) {
    for (var r = []; e.parent !== e; ) r.push(e.name), e = e.parent;
    return r.push(e.mount.opts.root), r.reverse(), PATH.join(...r);
  }, node_ops: { getattr(e) {
    var r = PROXYFS.realPath(e), t;
    try {
      t = e.mount.opts.fs.lstat(r);
    } catch (n2) {
      throw n2.code ? new FS.ErrnoError(ERRNO_CODES[n2.code]) : n2;
    }
    return { dev: t.dev, ino: t.ino, mode: t.mode, nlink: t.nlink, uid: t.uid, gid: t.gid, rdev: t.rdev, size: t.size, atime: t.atime, mtime: t.mtime, ctime: t.ctime, blksize: t.blksize, blocks: t.blocks };
  }, setattr(e, r) {
    var t = PROXYFS.realPath(e);
    try {
      if (r.mode !== void 0 && (e.mount.opts.fs.chmod(t, r.mode), e.mode = r.mode), r.atime || r.mtime) {
        var n2 = new Date(r.atime || r.mtime), o = new Date(r.mtime || r.atime);
        e.mount.opts.fs.utime(t, n2, o);
      }
      r.size !== void 0 && e.mount.opts.fs.truncate(t, r.size);
    } catch (i2) {
      throw i2.code ? new FS.ErrnoError(ERRNO_CODES[i2.code]) : i2;
    }
  }, lookup(e, r) {
    try {
      var t = PATH.join2(PROXYFS.realPath(e), r), n2 = e.mount.opts.fs.lstat(t).mode, o = PROXYFS.createNode(e, r, n2);
      return o;
    } catch (i2) {
      throw i2.code ? new FS.ErrnoError(ERRNO_CODES[i2.code]) : i2;
    }
  }, mknod(e, r, t, n2) {
    var o = PROXYFS.createNode(e, r, t, n2), i2 = PROXYFS.realPath(o);
    try {
      FS.isDir(o.mode) ? o.mount.opts.fs.mkdir(i2, o.mode) : o.mount.opts.fs.writeFile(i2, "", { mode: o.mode });
    } catch (a2) {
      throw a2.code ? new FS.ErrnoError(ERRNO_CODES[a2.code]) : a2;
    }
    return o;
  }, rename(e, r, t) {
    var n2 = PROXYFS.realPath(e), o = PATH.join2(PROXYFS.realPath(r), t);
    try {
      e.mount.opts.fs.rename(n2, o), e.name = t;
    } catch (i2) {
      throw i2.code ? new FS.ErrnoError(ERRNO_CODES[i2.code]) : i2;
    }
  }, unlink(e, r) {
    var t = PATH.join2(PROXYFS.realPath(e), r);
    try {
      e.mount.opts.fs.unlink(t);
    } catch (n2) {
      throw n2.code ? new FS.ErrnoError(ERRNO_CODES[n2.code]) : n2;
    }
  }, rmdir(e, r) {
    var t = PATH.join2(PROXYFS.realPath(e), r);
    try {
      e.mount.opts.fs.rmdir(t);
    } catch (n2) {
      throw n2.code ? new FS.ErrnoError(ERRNO_CODES[n2.code]) : n2;
    }
  }, readdir(e) {
    var r = PROXYFS.realPath(e);
    try {
      return e.mount.opts.fs.readdir(r);
    } catch (t) {
      throw t.code ? new FS.ErrnoError(ERRNO_CODES[t.code]) : t;
    }
  }, symlink(e, r, t) {
    var n2 = PATH.join2(PROXYFS.realPath(e), r);
    try {
      e.mount.opts.fs.symlink(t, n2);
    } catch (o) {
      throw o.code ? new FS.ErrnoError(ERRNO_CODES[o.code]) : o;
    }
  }, readlink(e) {
    var r = PROXYFS.realPath(e);
    try {
      return e.mount.opts.fs.readlink(r);
    } catch (t) {
      throw t.code ? new FS.ErrnoError(ERRNO_CODES[t.code]) : t;
    }
  } }, stream_ops: { open(e) {
    var r = PROXYFS.realPath(e.node);
    try {
      e.nfd = e.node.mount.opts.fs.open(r, e.flags);
    } catch (t) {
      throw t.code ? new FS.ErrnoError(ERRNO_CODES[t.code]) : t;
    }
  }, close(e) {
    try {
      e.node.mount.opts.fs.close(e.nfd);
    } catch (r) {
      throw r.code ? new FS.ErrnoError(ERRNO_CODES[r.code]) : r;
    }
  }, read(e, r, t, n2, o) {
    try {
      return e.node.mount.opts.fs.read(e.nfd, r, t, n2, o);
    } catch (i2) {
      throw i2.code ? new FS.ErrnoError(ERRNO_CODES[i2.code]) : i2;
    }
  }, write(e, r, t, n2, o) {
    try {
      return e.node.mount.opts.fs.write(e.nfd, r, t, n2, o);
    } catch (i2) {
      throw i2.code ? new FS.ErrnoError(ERRNO_CODES[i2.code]) : i2;
    }
  }, llseek(e, r, t) {
    var n2 = r;
    if (t === 1) n2 += e.position;
    else if (t === 2 && FS.isFile(e.node.mode)) try {
      var o = e.node.node_ops.getattr(e.node);
      n2 += o.size;
    } catch (i2) {
      throw new FS.ErrnoError(ERRNO_CODES[i2.code]);
    }
    if (n2 < 0) throw new FS.ErrnoError(ERRNO_CODES.EINVAL);
    return n2;
  } } }, FS_createDataFile = (...e) => FS.createDataFile(...e), getUniqueRunDependency = (e) => e, dependenciesPromise = null, resolveRunDependencies = async () => dependenciesPromise, runDependencies = 0, dependenciesPromiseResolve = null, removeRunDependency = () => {
    runDependencies--, runDependencies || dependenciesPromiseResolve();
  }, addRunDependency = () => {
    runDependencies || (dependenciesPromise = new Promise((e) => dependenciesPromiseResolve = e)), runDependencies++;
  }, FS_handledByPreloadPlugin = async (e, r) => {
    typeof Browser < "u" && Browser.init();
    for (var t of preloadPlugins) if (t.canHandle(r)) return t.handle(e, r);
    return e;
  }, FS_preloadFile = async (e, r, t, n2, o, i2, a2, s2) => {
    var l3 = r ? PATH_FS.resolve(PATH.join2(e, r)) : e, c2 = getUniqueRunDependency(`cp ${l3}`);
    addRunDependency(c2);
    try {
      var u3 = t;
      typeof t == "string" && (u3 = await asyncLoad(t)), u3 = await FS_handledByPreloadPlugin(u3, l3), s2?.(), i2 || FS_createDataFile(e, r, u3, n2, o, a2);
    } finally {
      removeRunDependency(c2);
    }
  }, FS_createPreloadedFile = (e, r, t, n2, o, i2, a2, s2, l3, c2) => {
    FS_preloadFile(e, r, t, n2, o, s2, l3, c2).then(i2).catch(a2);
  }, FS = { root: null, mounts: [], devices: {}, streams: [], nextInode: 1, nameTable: [], currentPath: "/", initialized: false, ignorePermissions: true, syncFSRequests: 0, ErrnoError: class {
    constructor(e) {
      P(this, "name", "ErrnoError");
      this.errno = e;
    }
  }, FSStream: class {
    constructor() {
      P(this, "shared", {});
    }
    get object() {
      return this.node;
    }
    set object(e) {
      this.node = e;
    }
    get isRead() {
      return (this.flags & 2097155) !== 1;
    }
    get isWrite() {
      return (this.flags & 2097155) !== 0;
    }
    get isAppend() {
      return this.flags & 1024;
    }
    get flags() {
      return this.shared.flags;
    }
    set flags(e) {
      this.shared.flags = e;
    }
    get position() {
      return this.shared.position;
    }
    set position(e) {
      this.shared.position = e;
    }
  }, FSNode: class {
    constructor(e, r, t, n2) {
      P(this, "node_ops", {});
      P(this, "stream_ops", {});
      P(this, "readMode", 365);
      P(this, "writeMode", 146);
      P(this, "mounted", null);
      e || (e = this), this.parent = e, this.mount = e.mount, this.id = FS.nextInode++, this.name = r, this.mode = t, this.rdev = n2, this.atime = this.mtime = this.ctime = Date.now();
    }
    get read() {
      return (this.mode & this.readMode) === this.readMode;
    }
    set read(e) {
      e ? this.mode |= this.readMode : this.mode &= ~this.readMode;
    }
    get write() {
      return (this.mode & this.writeMode) === this.writeMode;
    }
    set write(e) {
      e ? this.mode |= this.writeMode : this.mode &= ~this.writeMode;
    }
    get isFolder() {
      return FS.isDir(this.mode);
    }
    get isDevice() {
      return FS.isChrdev(this.mode);
    }
    addListener(e, r = false) {
      var t = { cb: e, exclusive: r }, n2 = this.listeners ?? (this.listeners = /* @__PURE__ */ new Set());
      return n2.add(t), { listeners: n2, entry: t };
    }
    notifyListeners(e) {
      if (this.listeners) {
        var r;
        for (var t of this.listeners) t.exclusive ? (r || (r = [])).push(t) : t.cb(e);
        if (r) {
          var n2 = (this.exclTurn || 0) % r.length;
          this.exclTurn = n2 + 1, r[n2].cb(e);
        }
      }
    }
  }, lookupPath(e, r = {}) {
    if (!e) throw new FS.ErrnoError(44);
    r.follow_mount ?? (r.follow_mount = true), PATH.isAbs(e) || (e = FS.cwd() + "/" + e);
    e: for (var t = 0; t < 40; t++) {
      for (var n2 = e.split("/").filter((c2) => !!c2), o = FS.root, i2 = "/", a2 = 0; a2 < n2.length; a2++) {
        var s2 = a2 === n2.length - 1;
        if (s2 && r.parent) break;
        if (n2[a2] !== ".") {
          if (n2[a2] === "..") {
            if (i2 = PATH.dirname(i2), FS.isRoot(o)) {
              e = i2 + "/" + n2.slice(a2 + 1).join("/"), t--;
              continue e;
            } else o = o.parent;
            continue;
          }
          i2 = PATH.join2(i2, n2[a2]);
          try {
            o = FS.lookupNode(o, n2[a2]);
          } catch (c2) {
            if (c2?.errno === 44 && s2 && r.noent_okay) return { path: i2 };
            throw c2;
          }
          if (FS.isMountpoint(o) && (!s2 || r.follow_mount) && (o = o.mounted.root), FS.isLink(o.mode) && (!s2 || r.follow)) {
            if (!o.node_ops.readlink) throw new FS.ErrnoError(52);
            var l3 = o.node_ops.readlink(o);
            PATH.isAbs(l3) || (l3 = PATH.dirname(i2) + "/" + l3), e = l3 + "/" + n2.slice(a2 + 1).join("/");
            continue e;
          }
        }
      }
      return { path: i2, node: o };
    }
    throw new FS.ErrnoError(32);
  }, getPath(e) {
    for (var r; ; ) {
      if (FS.isRoot(e)) {
        var t = e.mount.mountpoint;
        return r ? t[t.length - 1] !== "/" ? `${t}/${r}` : t + r : t;
      }
      r = r ? `${e.name}/${r}` : e.name, e = e.parent;
    }
  }, hashName(e, r) {
    for (var t = 0, n2 = 0; n2 < r.length; n2++) t = (t << 5) - t + r.charCodeAt(n2) | 0;
    return (e + t >>> 0) % FS.nameTable.length;
  }, hashAddNode(e) {
    var r = FS.hashName(e.parent.id, e.name);
    e.name_next = FS.nameTable[r], FS.nameTable[r] = e;
  }, hashRemoveNode(e) {
    var r = FS.hashName(e.parent.id, e.name);
    if (FS.nameTable[r] === e) FS.nameTable[r] = e.name_next;
    else for (var t = FS.nameTable[r]; t; ) {
      if (t.name_next === e) {
        t.name_next = e.name_next;
        break;
      }
      t = t.name_next;
    }
  }, lookupNode(e, r) {
    var t = FS.mayLookup(e);
    if (t) throw new FS.ErrnoError(t);
    for (var n2 = FS.hashName(e.id, r), o = FS.nameTable[n2]; o; o = o.name_next) {
      var i2 = o.name;
      if (o.parent.id === e.id && i2 === r) return o;
    }
    return FS.lookup(e, r);
  }, createNode(e, r, t, n2) {
    var o = new FS.FSNode(e, r, t, n2);
    return FS.hashAddNode(o), o;
  }, destroyNode(e) {
    FS.hashRemoveNode(e);
  }, isRoot(e) {
    return e === e.parent;
  }, isMountpoint(e) {
    return !!e.mounted;
  }, isFile(e) {
    return (e & 61440) === 32768;
  }, isDir(e) {
    return (e & 61440) === 16384;
  }, isLink(e) {
    return (e & 61440) === 40960;
  }, isChrdev(e) {
    return (e & 61440) === 8192;
  }, isBlkdev(e) {
    return (e & 61440) === 24576;
  }, isFIFO(e) {
    return (e & 61440) === 4096;
  }, isSocket(e) {
    return (e & 49152) === 49152;
  }, flagsToPermissionString(e) {
    var r = ["r", "w", "rw"][e & 3];
    return e & 512 && (r += "w"), r;
  }, nodePermissions(e, r) {
    return FS.ignorePermissions ? 0 : r.includes("r") && !(e.mode & 292) || r.includes("w") && !(e.mode & 146) || r.includes("x") && !(e.mode & 73) ? 2 : 0;
  }, mayLookup(e) {
    if (!FS.isDir(e.mode)) return 54;
    var r = FS.nodePermissions(e, "x");
    return r || (e.node_ops.lookup ? 0 : 2);
  }, mayCreate(e, r) {
    if (!FS.isDir(e.mode)) return 54;
    try {
      return FS.lookupNode(e, r), 20;
    } catch {
    }
    return FS.nodePermissions(e, "wx");
  }, mayDelete(e, r, t) {
    var n2;
    try {
      n2 = FS.lookupNode(e, r);
    } catch (i2) {
      return i2.errno;
    }
    var o = FS.nodePermissions(e, "wx");
    if (o) return o;
    if (t) {
      if (!FS.isDir(n2.mode)) return 54;
      if (FS.isRoot(n2) || FS.getPath(n2) === FS.cwd()) return 10;
    } else if (FS.isDir(n2.mode)) return 31;
    return 0;
  }, mayOpen(e, r) {
    if (!e) return 44;
    if (FS.isLink(e.mode)) return 32;
    var t = FS.flagsToPermissionString(r);
    return FS.isDir(e.mode) && (t !== "r" || r & 576) ? 31 : FS.nodePermissions(e, t);
  }, checkOpExists(e, r) {
    if (!e) throw new FS.ErrnoError(r);
    return e;
  }, MAX_OPEN_FDS: 4096, nextfd() {
    for (var e = 0; e <= FS.MAX_OPEN_FDS; e++) if (!FS.streams[e]) return e;
    throw new FS.ErrnoError(33);
  }, getStreamChecked(e) {
    var r = FS.getStream(e);
    if (!r) throw new FS.ErrnoError(8);
    return r;
  }, getStream: (e) => FS.streams[e], createStream(e, r = -1) {
    return e = Object.assign(new FS.FSStream(), e), r == -1 && (r = FS.nextfd()), e.fd = r, FS.streams[r] = e, e;
  }, closeStream(e) {
    FS.streams[e] = null;
  }, dupStream(e, r = -1) {
    var t = FS.createStream(e, r);
    return t.stream_ops?.dup?.(t), t;
  }, doSetAttr(e, r, t) {
    var n2 = e?.stream_ops.setattr, o = n2 ? e : r;
    n2 ?? (n2 = r.node_ops.setattr), FS.checkOpExists(n2, 63);
    try {
      n2(o, t);
    } catch (i2) {
      throw i2 instanceof RangeError ? new FS.ErrnoError(22) : i2;
    }
  }, chrdev_stream_ops: { open(e) {
    var r = FS.getDevice(e.node.rdev);
    e.stream_ops = r.stream_ops, e.stream_ops.open?.(e);
  }, llseek() {
    throw new FS.ErrnoError(70);
  } }, major: (e) => e >> 8, minor: (e) => e & 255, makedev: (e, r) => e << 8 | r, registerDevice(e, r) {
    FS.devices[e] = { stream_ops: r };
  }, getDevice: (e) => FS.devices[e], getMounts(e) {
    for (var r = [], t = [e]; t.length; ) {
      var n2 = t.pop();
      r.push(n2), t.push(...n2.mounts);
    }
    return r;
  }, syncfs(e, r) {
    typeof e == "function" && (r = e, e = false), FS.syncFSRequests++, FS.syncFSRequests > 1 && err(`warning: ${FS.syncFSRequests} FS.syncfs operations in flight at once, probably just doing extra work`);
    var t = FS.getMounts(FS.root.mount), n2 = 0;
    function o(s2) {
      return FS.syncFSRequests--, r(s2);
    }
    function i2(s2) {
      if (s2) return i2.errored ? void 0 : (i2.errored = true, o(s2));
      ++n2 >= t.length && o(null);
    }
    for (var a2 of t) a2.type.syncfs ? a2.type.syncfs(a2, e, i2) : i2(null);
  }, mount(e, r, t) {
    var n2 = t === "/", o = !t, i2;
    if (n2 && FS.root) throw new FS.ErrnoError(10);
    if (!n2 && !o) {
      var a2 = FS.lookupPath(t, { follow_mount: false });
      if (t = a2.path, i2 = a2.node, FS.isMountpoint(i2)) throw new FS.ErrnoError(10);
      if (!FS.isDir(i2.mode)) throw new FS.ErrnoError(54);
    }
    var s2 = { type: e, opts: r, mountpoint: t, mounts: [] }, l3 = e.mount(s2);
    return l3.mount = s2, s2.root = l3, n2 ? FS.root = l3 : i2 && (i2.mounted = s2, i2.mount && i2.mount.mounts.push(s2)), l3;
  }, unmount(e) {
    var r = FS.lookupPath(e, { follow_mount: false });
    if (!FS.isMountpoint(r.node)) throw new FS.ErrnoError(28);
    var t = r.node, n2 = t.mounted, o = FS.getMounts(n2);
    for (var [i2, a2] of Object.entries(FS.nameTable)) for (; a2; ) {
      var s2 = a2.name_next;
      o.includes(a2.mount) && FS.destroyNode(a2), a2 = s2;
    }
    t.mounted = null;
    var l3 = t.mount.mounts.indexOf(n2);
    t.mount.mounts.splice(l3, 1);
  }, lookup(e, r) {
    return e.node_ops.lookup(e, r);
  }, mknod(e, r, t) {
    var n2 = FS.lookupPath(e, { parent: true }), o = n2.node, i2 = PATH.basename(e);
    if (!i2) throw new FS.ErrnoError(28);
    if (i2 === "." || i2 === "..") throw new FS.ErrnoError(20);
    var a2 = FS.mayCreate(o, i2);
    if (a2) throw new FS.ErrnoError(a2);
    if (!o.node_ops.mknod) throw new FS.ErrnoError(63);
    return o.node_ops.mknod(o, i2, r, t);
  }, statfs(e) {
    return FS.statfsNode(FS.lookupPath(e, { follow: true }).node);
  }, statfsStream(e) {
    return FS.statfsNode(e.node);
  }, statfsNode(e) {
    var r = { bsize: 4096, frsize: 4096, blocks: 1e6, bfree: 5e5, bavail: 5e5, files: FS.nextInode, ffree: FS.nextInode - 1, fsid: 42, flags: 2, namelen: 255 };
    return e.node_ops.statfs && Object.assign(r, e.node_ops.statfs(e.mount.opts.root)), r;
  }, create(e, r = 438) {
    return r &= 4095, r |= 32768, FS.mknod(e, r, 0);
  }, mkdir(e, r = 511) {
    return r &= 1023, r |= 16384, FS.mknod(e, r, 0);
  }, mkdirTree(e, r = 511) {
    var t = e.split("/"), n2 = "";
    for (var o of t) if (o) {
      (n2 || PATH.isAbs(e)) && (n2 += "/"), n2 += o;
      try {
        FS.mkdir(n2, r);
      } catch (i2) {
        if (i2.errno != 20) throw i2;
      }
    }
  }, mkdev(e, r, t) {
    return typeof t > "u" && (t = r, r = 438), r |= 8192, FS.mknod(e, r, t);
  }, symlink(e, r) {
    if (!PATH_FS.resolve(e)) throw new FS.ErrnoError(44);
    var t = FS.lookupPath(r, { parent: true }), n2 = t.node;
    if (!n2) throw new FS.ErrnoError(44);
    var o = PATH.basename(r), i2 = FS.mayCreate(n2, o);
    if (i2) throw new FS.ErrnoError(i2);
    if (!n2.node_ops.symlink) throw new FS.ErrnoError(63);
    return n2.node_ops.symlink(n2, o, e);
  }, link(e, r, t) {
    var n2 = FS.lookupPath(r, { parent: true }), o = n2.node;
    if (!o) throw new FS.ErrnoError(44);
    var i2 = PATH.basename(r), a2 = FS.mayCreate(o, i2);
    if (a2) throw new FS.ErrnoError(a2);
    if (!o.node_ops.link) throw new FS.ErrnoError(34);
    return o.node_ops.link(o, i2, e, t);
  }, rename(e, r) {
    var t = PATH.dirname(e), n2 = PATH.dirname(r), o = PATH.basename(e), i2 = PATH.basename(r), a2, s2, l3;
    if (a2 = FS.lookupPath(e, { parent: true }), s2 = a2.node, a2 = FS.lookupPath(r, { parent: true }), l3 = a2.node, !s2 || !l3) throw new FS.ErrnoError(44);
    if (s2.mount !== l3.mount) throw new FS.ErrnoError(75);
    var c2 = FS.lookupNode(s2, o), u3 = PATH_FS.relative(e, n2);
    if (u3.charAt(0) !== ".") throw new FS.ErrnoError(28);
    if (u3 = PATH_FS.relative(r, t), u3.charAt(0) !== ".") throw new FS.ErrnoError(55);
    var d3;
    try {
      d3 = FS.lookupNode(l3, i2);
    } catch {
    }
    if (c2 !== d3) {
      var f2 = FS.isDir(c2.mode), _2 = FS.mayDelete(s2, o, f2);
      if (_2) throw new FS.ErrnoError(_2);
      if (_2 = d3 ? FS.mayDelete(l3, i2, f2) : FS.mayCreate(l3, i2), _2) throw new FS.ErrnoError(_2);
      if (!s2.node_ops.rename) throw new FS.ErrnoError(63);
      if (FS.isMountpoint(c2) || d3 && FS.isMountpoint(d3)) throw new FS.ErrnoError(10);
      if (l3 !== s2 && (_2 = FS.nodePermissions(s2, "w"), _2)) throw new FS.ErrnoError(_2);
      FS.hashRemoveNode(c2);
      try {
        s2.node_ops.rename(c2, l3, i2), d3 && FS.hashRemoveNode(d3), c2.parent = l3;
      } catch (m2) {
        throw m2;
      } finally {
        FS.hashAddNode(c2);
      }
    }
  }, rmdir(e) {
    var r = FS.lookupPath(e, { parent: true }), t = r.node, n2 = PATH.basename(e), o = FS.lookupNode(t, n2), i2 = FS.mayDelete(t, n2, true);
    if (i2) throw new FS.ErrnoError(i2);
    if (!t.node_ops.rmdir) throw new FS.ErrnoError(63);
    if (FS.isMountpoint(o)) throw new FS.ErrnoError(10);
    t.node_ops.rmdir(t, n2), FS.destroyNode(o);
  }, readdir(e) {
    var r = FS.lookupPath(e, { follow: true }), t = r.node, n2 = FS.checkOpExists(t.node_ops.readdir, 54);
    return n2(t);
  }, unlink(e) {
    var r = FS.lookupPath(e, { parent: true }), t = r.node;
    if (!t) throw new FS.ErrnoError(44);
    var n2 = PATH.basename(e), o = FS.lookupNode(t, n2), i2 = FS.mayDelete(t, n2, false);
    if (i2) throw new FS.ErrnoError(i2);
    if (!t.node_ops.unlink) throw new FS.ErrnoError(63);
    if (FS.isMountpoint(o)) throw new FS.ErrnoError(10);
    t.node_ops.unlink(t, n2), FS.destroyNode(o);
  }, readlink(e) {
    var r = FS.lookupPath(e), t = r.node;
    if (!t) throw new FS.ErrnoError(44);
    if (!t.node_ops.readlink) throw new FS.ErrnoError(28);
    return t.node_ops.readlink(t);
  }, stat(e, r = false) {
    var t = FS.lookupPath(e, { follow: !r }), n2 = t.node, o = FS.checkOpExists(n2.node_ops.getattr, 63);
    return o(n2);
  }, fstat(e) {
    var r = FS.getStreamChecked(e), t = r.node, n2 = r.stream_ops.getattr, o = n2 ? r : t;
    return n2 ?? (n2 = t.node_ops.getattr), FS.checkOpExists(n2, 63), n2(o);
  }, lstat(e) {
    return FS.stat(e, true);
  }, doChmod(e, r, t, n2 = false) {
    FS.doSetAttr(e, r, { mode: t & 4095 | r.mode & -4096, ctime: Date.now(), dontFollow: n2 });
  }, chmod(e, r, t = false) {
    var n2;
    if (typeof e == "string") {
      var o = FS.lookupPath(e, { follow: !t });
      n2 = o.node;
    } else n2 = e;
    FS.doChmod(null, n2, r, t);
  }, lchmod(e, r) {
    FS.chmod(e, r, true);
  }, fchmod(e, r) {
    var t = FS.getStreamChecked(e);
    FS.doChmod(t, t.node, r, false);
  }, doChown(e, r, t = false) {
    FS.doSetAttr(e, r, { timestamp: Date.now(), dontFollow: t });
  }, chown(e, r, t, n2 = false) {
    var o;
    if (typeof e == "string") {
      var i2 = FS.lookupPath(e, { follow: !n2 });
      o = i2.node;
    } else o = e;
    FS.doChown(null, o, n2);
  }, lchown(e, r, t) {
    FS.chown(e, r, t, true);
  }, fchown(e, r, t) {
    var n2 = FS.getStreamChecked(e);
    FS.doChown(n2, n2.node, false);
  }, doTruncate(e, r, t) {
    if (FS.isDir(r.mode)) throw new FS.ErrnoError(31);
    if (!FS.isFile(r.mode)) throw new FS.ErrnoError(28);
    var n2 = FS.nodePermissions(r, "w");
    if (n2) throw new FS.ErrnoError(n2);
    FS.doSetAttr(e, r, { size: t, timestamp: Date.now() });
  }, truncate(e, r) {
    if (r < 0) throw new FS.ErrnoError(28);
    var t;
    if (typeof e == "string") {
      var n2 = FS.lookupPath(e, { follow: true });
      t = n2.node;
    } else t = e;
    FS.doTruncate(null, t, r);
  }, ftruncate(e, r) {
    var t = FS.getStreamChecked(e);
    if (r < 0 || (t.flags & 2097155) === 0) throw new FS.ErrnoError(28);
    FS.doTruncate(t, t.node, r);
  }, utime(e, r, t, n2 = false) {
    var o = FS.lookupPath(e, { follow: !n2 });
    FS.doSetAttr(null, o.node, { atime: r, mtime: t, dontFollow: n2 });
  }, open(e, r, t = 438) {
    if (e === "") throw new FS.ErrnoError(44);
    r = FS_modeStringToFlags(r), r & 64 ? t = t & 4095 | 32768 : t = 0;
    var n2, o;
    if (typeof e == "object") n2 = e;
    else {
      o = e.endsWith("/");
      var i2 = FS.lookupPath(e, { follow: !(r & 131072), noent_okay: true });
      n2 = i2.node, e = i2.path;
    }
    var a2 = false;
    if (r & 64) if (n2) {
      if (r & 128) throw new FS.ErrnoError(20);
    } else {
      if (o) throw new FS.ErrnoError(31);
      n2 = FS.mknod(e, t | 511, 0), a2 = true;
    }
    if (!n2) throw new FS.ErrnoError(44);
    if (FS.isChrdev(n2.mode) && (r &= -513), r & 65536 && !FS.isDir(n2.mode)) throw new FS.ErrnoError(54);
    if (!a2) {
      var s2 = FS.mayOpen(n2, r);
      if (s2) throw new FS.ErrnoError(s2);
    }
    r & 512 && !a2 && FS.truncate(n2, 0), r &= -131713;
    var l3 = FS.createStream({ node: n2, path: FS.getPath(n2), flags: r, seekable: true, position: 0, stream_ops: n2.stream_ops, ungotten: [], error: false });
    return l3.stream_ops.open && l3.stream_ops.open(l3), a2 && FS.chmod(n2, t & 511), l3;
  }, close(e) {
    if (FS.isClosed(e)) throw new FS.ErrnoError(8);
    e.getdents && (e.getdents = null), e.node?.notifyListeners(32);
    try {
      e.stream_ops.close && e.stream_ops.close(e);
    } catch (r) {
      throw r;
    } finally {
      FS.closeStream(e.fd);
    }
    e.fd = null;
  }, isClosed(e) {
    return e.fd === null;
  }, llseek(e, r, t) {
    if (FS.isClosed(e)) throw new FS.ErrnoError(8);
    if (!e.seekable || !e.stream_ops.llseek) throw new FS.ErrnoError(70);
    if (t != 0 && t != 1 && t != 2) throw new FS.ErrnoError(28);
    return e.position = e.stream_ops.llseek(e, r, t), e.ungotten = [], e.position;
  }, read(e, r, t, n2, o) {
    if (n2 < 0 || o < 0) throw new FS.ErrnoError(28);
    if (FS.isClosed(e)) throw new FS.ErrnoError(8);
    if ((e.flags & 2097155) === 1) throw new FS.ErrnoError(8);
    if (FS.isDir(e.node.mode)) throw new FS.ErrnoError(31);
    if (!e.stream_ops.read) throw new FS.ErrnoError(28);
    var i2 = typeof o < "u";
    if (!i2) o = e.position;
    else if (!e.seekable) throw new FS.ErrnoError(70);
    var a2 = e.stream_ops.read(e, r, t, n2, o);
    return i2 || (e.position += a2), a2;
  }, write(e, r, t, n2, o, i2) {
    if (n2 < 0 || o < 0) throw new FS.ErrnoError(28);
    if (FS.isClosed(e)) throw new FS.ErrnoError(8);
    if ((e.flags & 2097155) === 0) throw new FS.ErrnoError(8);
    if (FS.isDir(e.node.mode)) throw new FS.ErrnoError(31);
    if (!e.stream_ops.write) throw new FS.ErrnoError(28);
    e.seekable && e.flags & 1024 && FS.llseek(e, 0, 2);
    var a2 = typeof o < "u";
    if (!a2) o = e.position;
    else if (!e.seekable) throw new FS.ErrnoError(70);
    var s2 = e.stream_ops.write(e, r, t, n2, o, i2);
    return a2 || (e.position += s2), s2;
  }, mmap(e, r, t, n2, o) {
    if (n2 & 2 && !(o & 2) && (e.flags & 2097155) !== 2) throw new FS.ErrnoError(2);
    if ((e.flags & 2097155) === 1) throw new FS.ErrnoError(2);
    if (!e.stream_ops.mmap) throw new FS.ErrnoError(43);
    if (!r) throw new FS.ErrnoError(28);
    return e.stream_ops.mmap(e, r, t, n2, o);
  }, msync(e, r, t, n2, o) {
    return e.stream_ops.msync ? e.stream_ops.msync(e, r, t, n2, o) : 0;
  }, ioctl(e, r, t) {
    if (!e.stream_ops.ioctl) throw new FS.ErrnoError(59);
    return e.stream_ops.ioctl(e, r, t);
  }, readFile(e, r = {}) {
    r.flags ?? (r.flags = 0), r.encoding ?? (r.encoding = "binary"), r.encoding !== "utf8" && r.encoding !== "binary" && abort(`Invalid encoding type "${r.encoding}"`);
    var t = FS.open(e, r.flags), n2 = FS.stat(e), o = n2.size, i2 = new Uint8Array(o);
    return FS.read(t, i2, 0, o, 0), r.encoding === "utf8" && (i2 = UTF8ArrayToString(i2)), FS.close(t), i2;
  }, writeFile(e, r, t = {}) {
    t.flags ?? (t.flags = 577);
    var n2 = FS.open(e, t.flags, t.mode);
    r = FS_fileDataToTypedArray(r), FS.write(n2, r, 0, r.byteLength, void 0, t.canOwn), FS.close(n2);
  }, cwd: () => FS.currentPath, chdir(e) {
    var r = FS.lookupPath(e, { follow: true });
    if (r.node === null) throw new FS.ErrnoError(44);
    if (!FS.isDir(r.node.mode)) throw new FS.ErrnoError(54);
    var t = FS.nodePermissions(r.node, "x");
    if (t) throw new FS.ErrnoError(t);
    FS.currentPath = r.path;
  }, createDefaultDirectories() {
    FS.mkdir("/tmp"), FS.mkdir("/home"), FS.mkdir("/home/web_user");
  }, createDefaultDevices() {
    FS.mkdir("/dev"), FS.registerDevice(FS.makedev(1, 3), { read: () => 0, write: (n2, o, i2, a2) => a2, llseek: () => 0 }), FS.mkdev("/dev/null", FS.makedev(1, 3)), TTY.register(FS.makedev(5, 0), TTY.default_tty_ops), TTY.register(FS.makedev(6, 0), TTY.default_tty1_ops), FS.mkdev("/dev/tty", FS.makedev(5, 0)), FS.mkdev("/dev/tty1", FS.makedev(6, 0));
    var e = new Uint8Array(1024), r = 0, t = () => (r || (randomFill(e), r = e.byteLength), e[--r]);
    FS.createDevice("/dev", "random", t), FS.createDevice("/dev", "urandom", t), FS.mkdir("/dev/shm"), FS.mkdir("/dev/shm/tmp");
  }, createSpecialDirectories() {
    FS.mkdir("/proc");
    var e = FS.mkdir("/proc/self");
    FS.mkdir("/proc/self/fd"), FS.mount({ mount() {
      var r = FS.createNode(e, "fd", 16895, 73);
      return r.stream_ops = { llseek: MEMFS.stream_ops.llseek }, r.node_ops = { lookup(t, n2) {
        var o = +n2, i2 = FS.getStreamChecked(o), a2 = { parent: null, mount: { mountpoint: "fake" }, node_ops: { readlink: () => i2.path }, id: o + 1 };
        return a2.parent = a2, a2;
      }, readdir() {
        return Array.from(FS.streams.entries()).filter(([t, n2]) => n2).map(([t, n2]) => t.toString());
      } }, r;
    } }, {}, "/proc/self/fd");
  }, createStandardStreams(e, r, t) {
    e ? FS.createDevice("/dev", "stdin", e) : FS.symlink("/dev/tty", "/dev/stdin"), r ? FS.createDevice("/dev", "stdout", null, r) : FS.symlink("/dev/tty", "/dev/stdout"), t ? FS.createDevice("/dev", "stderr", null, t) : FS.symlink("/dev/tty1", "/dev/stderr"), FS.open("/dev/stdin", 0), FS.open("/dev/stdout", 1), FS.open("/dev/stderr", 1);
  }, staticInit() {
    FS.nameTable.length = 4096, FS.mount(MEMFS, {}, "/"), FS.createDefaultDirectories(), FS.createDefaultDevices(), FS.createSpecialDirectories();
  }, init(e, r, t) {
    FS.initialized = true, e ?? (e = Module.stdin), r ?? (r = Module.stdout), FS.createStandardStreams(e, r, t);
  }, quit() {
    FS.initialized = false, _fflush(0);
    for (var e of FS.streams) e && FS.close(e);
  }, analyzePath(e, r = false) {
    try {
      var t = FS.lookupPath(e, { follow: !r });
      e = t.path;
    } catch {
    }
    var n2 = { isRoot: false, exists: false, error: 0, name: null, path: null, object: null, parentExists: false, parentPath: null, parentObject: null };
    try {
      t = FS.lookupPath(e, { parent: true }), n2.parentExists = true, n2.parentPath = t.path, n2.parentObject = t.node, n2.name = PATH.basename(e), t = FS.lookupPath(e, { follow: !r }), n2.exists = true, n2.path = t.path, n2.object = t.node, n2.name = t.node.name, n2.isRoot = t.path === "/";
    } catch (o) {
      n2.error = o.errno;
    }
    return n2;
  }, createPath(e, r, t, n2) {
    e = typeof e == "string" ? e : FS.getPath(e);
    for (var o = r.split("/").reverse(); o.length; ) {
      var i2 = o.pop();
      if (i2) {
        var a2 = PATH.join2(e, i2);
        try {
          FS.mkdir(a2);
        } catch (s2) {
          if (s2.errno != 20) throw s2;
        }
        e = a2;
      }
    }
    return a2;
  }, createFile(e, r, t, n2, o) {
    var i2 = PATH.join2(typeof e == "string" ? e : FS.getPath(e), r), a2 = FS_getMode(n2, o);
    return FS.create(i2, a2);
  }, createDataFile(e, r, t, n2, o, i2) {
    var a2 = r;
    e && (e = typeof e == "string" ? e : FS.getPath(e), a2 = r ? PATH.join2(e, r) : e);
    var s2 = FS_getMode(n2, o), l3 = FS.create(a2, s2);
    if (t) {
      t = FS_fileDataToTypedArray(t), FS.chmod(l3, s2 | 146);
      var c2 = FS.open(l3, 577);
      FS.write(c2, t, 0, t.length, 0, i2), FS.close(c2), FS.chmod(l3, s2);
    }
  }, createDevice(e, r, t, n2) {
    var s2;
    var o = PATH.join2(typeof e == "string" ? e : FS.getPath(e), r), i2 = FS_getMode(!!t, !!n2);
    (s2 = FS.createDevice).major ?? (s2.major = 64);
    var a2 = FS.makedev(FS.createDevice.major++, 0);
    return FS.registerDevice(a2, { open(l3) {
      l3.seekable = false;
    }, close(l3) {
      n2?.buffer?.length && n2(10);
    }, read(l3, c2, u3, d3, f2) {
      for (var _2 = 0, m2 = 0; m2 < d3; m2++) {
        var F2;
        try {
          F2 = t();
        } catch {
          throw new FS.ErrnoError(29);
        }
        if (F2 === void 0 && !_2) throw new FS.ErrnoError(6);
        if (F2 == null) break;
        _2++, c2[u3 + m2] = F2;
      }
      return _2 && (l3.node.atime = Date.now()), _2;
    }, write(l3, c2, u3, d3, f2) {
      for (var _2 = 0; _2 < d3; _2++) try {
        n2(c2[u3 + _2]);
      } catch {
        throw new FS.ErrnoError(29);
      }
      return d3 && (l3.node.mtime = l3.node.ctime = Date.now()), _2;
    } }), FS.mkdev(o, i2, a2);
  }, forceLoadFile(e) {
    if (e.isDevice || e.isFolder || e.link || e.contents) return true;
    if (globalThis.XMLHttpRequest) abort("Lazy loading should have been performed (contents set) in createLazyFile, but it was not. Lazy loading only works in web workers. Use --embed-file or --preload-file in emcc on the main thread.");
    else try {
      e.contents = readBinary(e.url);
    } catch {
      throw new FS.ErrnoError(29);
    }
  }, createLazyFile(e, r, t, n2, o) {
    class i2 {
      constructor() {
        P(this, "lengthKnown", false);
        P(this, "chunks", []);
      }
      get(f2) {
        if (!(f2 > this.length - 1 || f2 < 0)) {
          var _2 = f2 % this.chunkSize, m2 = f2 / this.chunkSize | 0;
          return this.getter(m2)[_2];
        }
      }
      setDataGetter(f2) {
        this.getter = f2;
      }
      cacheLength() {
        var f2 = new XMLHttpRequest();
        f2.open("HEAD", t, false), f2.send(null), f2.status >= 200 && f2.status < 300 || f2.status === 304 || abort(`Couldn't load ${t}. Status: ${f2.status}`);
        var _2 = Number(f2.getResponseHeader("Content-length")), m2, F2 = (m2 = f2.getResponseHeader("Accept-Ranges")) && m2 === "bytes", v2 = (m2 = f2.getResponseHeader("Content-Encoding")) && m2 === "gzip", g3 = 1048576;
        F2 || (g3 = _2);
        var h3 = (S2, y2) => {
          S2 > y2 && abort(`invalid range (${S2}, ${y2}) or no bytes requested!`), y2 > _2 - 1 && abort(`only ${_2} bytes available! programmer error!`);
          var E = new XMLHttpRequest();
          return E.open("GET", t, false), _2 !== g3 && E.setRequestHeader("Range", `bytes=${S2}-${y2}`), E.responseType = "arraybuffer", E.overrideMimeType && E.overrideMimeType("text/plain; charset=x-user-defined"), E.send(null), E.status >= 200 && E.status < 300 || E.status === 304 || abort(`Couldn't load ${t}. Status: ${E.status}`), E.response !== void 0 ? new Uint8Array(E.response || []) : intArrayFromString(E.responseText ?? "", true);
        }, p3 = this;
        p3.setDataGetter((S2) => {
          var y2 = S2 * g3, E = (S2 + 1) * g3 - 1;
          return E = Math.min(E, _2 - 1), typeof p3.chunks[S2] > "u" && (p3.chunks[S2] = h3(y2, E)), typeof p3.chunks[S2] > "u" && abort("doXHR failed!"), p3.chunks[S2];
        }), (v2 || !_2) && (g3 = _2 = 1, _2 = this.getter(0).length, g3 = _2, out("LazyFiles on gzip forces download of the whole file when length is accessed")), this._length = _2, this._chunkSize = g3, this.lengthKnown = true;
      }
      get length() {
        return this.lengthKnown || this.cacheLength(), this._length;
      }
      get chunkSize() {
        return this.lengthKnown || this.cacheLength(), this._chunkSize;
      }
    }
    if (globalThis.XMLHttpRequest) {
      ENVIRONMENT_IS_WORKER || abort("Cannot do synchronous binary XHRs outside webworkers in modern browsers. Use --embed-file or --preload-file in emcc");
      var a2 = new i2(), s2 = { isDevice: false, contents: a2 };
    } else s2 = { isDevice: false, url: t };
    var l3 = FS.createFile(e, r, s2, n2, o);
    s2.contents ? l3.contents = s2.contents : s2.url && (l3.contents = null, l3.url = s2.url), Object.defineProperties(l3, { usedBytes: { get: function() {
      return this.contents.length;
    } } });
    var c2 = {};
    for (let [d3, f2] of Object.entries(l3.stream_ops)) c2[d3] = (..._2) => (FS.forceLoadFile(l3), f2(..._2));
    function u3(d3, f2, _2, m2, F2) {
      var v2 = d3.node.contents;
      if (F2 >= v2.length) return 0;
      var g3 = Math.min(v2.length - F2, m2);
      if (v2.slice) for (var h3 = 0; h3 < g3; h3++) f2[_2 + h3] = v2[F2 + h3];
      else for (h3 = 0; h3 < g3; h3++) f2[_2 + h3] = v2.get(F2 + h3);
      return g3;
    }
    return c2.read = (d3, f2, _2, m2, F2) => (FS.forceLoadFile(l3), u3(d3, f2, _2, m2, F2)), c2.mmap = (d3, f2, _2) => {
      FS.forceLoadFile(l3);
      var m2 = mmapAlloc(f2);
      if (!m2) throw new FS.ErrnoError(48);
      return u3(d3, HEAP8, m2, f2, _2), { ptr: m2, allocated: true };
    }, l3.stream_ops = c2, l3;
  } }, findLibraryFS = (e, r) => {
    if (runtimeInitialized) {
      if (PATH.isAbs(e)) try {
        return FS.lookupPath(e), e;
      } catch {
        return;
      }
      var t = (r?.paths || []).map((n2) => replaceORIGIN(r?.parentLibPath, n2));
      return withStackSave(() => {
        var n2 = stackAlloc(512), o = stringToUTF8OnStack(t.join(":")), i2 = stringToUTF8OnStack(e), a2 = __emscripten_find_dylib(n2, o, i2, 512);
        return a2 ? UTF8ToString(a2) : void 0;
      });
    }
  };
  function loadDynamicLibrary(e, r = { global: true, nodelete: true }, t, n2) {
    var o = LDSO.loadedLibsByName[e];
    if (o) return r.global ? o.global || (o.global = true, mergeLibSymbols(o.exports, e)) : t && Object.assign(t, o.exports), r.nodelete && o.refcount !== 1 / 0 && (o.refcount = 1 / 0), o.refcount++, n2 && (LDSO.loadedLibsByHandle[n2] = o), r.loadAsync ? Promise.resolve(true) : true;
    o = newDSO(e, n2, "loading"), o.refcount = r.nodelete ? 1 / 0 : 1, o.global = r.global;
    function i2() {
      if (n2) {
        var l3 = HEAPU32[n2 + 28 >> 2], c2 = HEAPU32[n2 + 32 >> 2];
        if (l3 && c2) {
          var u3 = HEAP8.slice(l3, l3 + c2);
          return r.loadAsync ? Promise.resolve(u3) : u3;
        }
      }
      var d3 = findLibraryFS(e, r.rpath);
      if (d3) return u3 = FS.readFile(d3, { encoding: "binary" }), r.loadAsync ? Promise.resolve(u3) : u3;
      var f2 = locateFile(e);
      if (r.loadAsync) return asyncLoad(f2);
      if (!readBinary) throw new Error(`${f2}: file not found, and synchronous loading of external files is not available`);
      return readBinary(f2);
    }
    function a2() {
      var l3 = preloadedWasm[e];
      return l3 ? r.loadAsync ? Promise.resolve(l3) : l3 : r.loadAsync ? i2().then((c2) => loadWebAssemblyModule(c2, r, e, t, n2)) : loadWebAssemblyModule(i2(), r, e, t, n2);
    }
    function s2(l3) {
      o.global ? mergeLibSymbols(l3, e) : t && Object.assign(t, l3), o.exports = l3;
    }
    return r.loadAsync ? a2().then((l3) => (s2(l3), true)) : (s2(a2()), true);
  }
  var reportUndefinedSymbols = () => {
    for (var [e, r] of Object.entries(GOT)) if (r.value == -1) {
      var t = resolveGlobalSymbol(e, true).sym;
      if (!t && !r.required) {
        r.value = 0;
        continue;
      }
      if (typeof t == "function") r.value = addFunction(t, t.sig);
      else if (typeof t == "number") r.value = t;
      else if (typeof t.value == "number") r.value = t;
      else throw new Error(`bad export type for '${e}': ${typeof t} (${t})`);
    }
  }, loadDylibs = async () => {
    if (!dynamicLibraries.length) {
      reportUndefinedSymbols();
      return;
    }
    for (var e of dynamicLibraries) await loadDynamicLibrary(e, { loadAsync: true, global: true, nodelete: true, allowUndefined: true });
    reportUndefinedSymbols();
  }, noExitRuntime = false, wasmMemory, ___call_sighandler = (e, r) => getWasmTableEntry(e)(r);
  ___call_sighandler.sig = "vpi";
  var SYSCALLS = { currentUmask: 18, calculateAt(e, r, t = false) {
    if (PATH.isAbs(r)) return r;
    var n2;
    if (e === -100) n2 = FS.cwd();
    else {
      var o = SYSCALLS.getStreamFromFD(e);
      n2 = o.path;
    }
    if (r.length == 0) {
      if (!t) throw new FS.ErrnoError(44);
      return n2;
    }
    return n2 + "/" + r;
  }, writeStat(e, r) {
    HEAPU32[e >> 2] = r.dev, HEAPU32[e + 4 >> 2] = r.mode, HEAPU32[e + 8 >> 2] = r.nlink, HEAPU32[e + 12 >> 2] = r.uid, HEAPU32[e + 16 >> 2] = r.gid, HEAPU32[e + 20 >> 2] = r.rdev, HEAP64[e + 24 >> 3] = BigInt(r.size), HEAP32[e + 32 >> 2] = 4096, HEAP32[e + 36 >> 2] = r.blocks;
    var t = r.atime.getTime(), n2 = r.mtime.getTime(), o = r.ctime.getTime();
    return HEAP64[e + 40 >> 3] = BigInt(Math.floor(t / 1e3)), HEAPU32[e + 48 >> 2] = t % 1e3 * 1e3 * 1e3, HEAP64[e + 56 >> 3] = BigInt(Math.floor(n2 / 1e3)), HEAPU32[e + 64 >> 2] = n2 % 1e3 * 1e3 * 1e3, HEAP64[e + 72 >> 3] = BigInt(Math.floor(o / 1e3)), HEAPU32[e + 80 >> 2] = o % 1e3 * 1e3 * 1e3, HEAP64[e + 88 >> 3] = BigInt(r.ino), 0;
  }, writeStatFs(e, r) {
    HEAPU32[e + 4 >> 2] = r.bsize, HEAPU32[e + 60 >> 2] = r.bsize, HEAP64[e + 8 >> 3] = BigInt(r.blocks), HEAP64[e + 16 >> 3] = BigInt(r.bfree), HEAP64[e + 24 >> 3] = BigInt(r.bavail), HEAP64[e + 32 >> 3] = BigInt(r.files), HEAP64[e + 40 >> 3] = BigInt(r.ffree), HEAPU32[e + 48 >> 2] = r.fsid, HEAPU32[e + 64 >> 2] = r.flags, HEAPU32[e + 56 >> 2] = r.namelen;
  }, doMsync(e, r, t, n2, o) {
    if (!FS.isFile(r.node.mode)) throw new FS.ErrnoError(43);
    if (n2 & 2) return 0;
    var i2 = HEAPU8.subarray(e, e + t);
    FS.msync(r, i2, o, t, n2);
  }, getStreamFromFD(e) {
    var r = FS.getStreamChecked(e);
    return r;
  }, varargs: void 0, getStr(e) {
    var r = UTF8ToString(e);
    return r;
  } };
  function ___syscall_chmod(e, r) {
    try {
      return e = SYSCALLS.getStr(e), FS.chmod(e, r), 0;
    } catch (t) {
      if (typeof FS > "u" || t.name !== "ErrnoError") throw t;
      return -t.errno;
    }
  }
  ___syscall_chmod.sig = "ipi";
  var SOCKFS = { callbacks: {}, on(e, r) {
    SOCKFS.callbacks[e] = r;
  }, emit(e, r) {
    SOCKFS.callbacks[e]?.(r);
    var t = e === "error" ? r[0] : r, n2 = { message: 65, open: 4, connection: 65, close: 17, error: 8 }[e];
    n2 && FS.getStream(t)?.node.notifyListeners(n2);
  }, mount(e) {
    return FS.createNode(null, "/", 16895, 0);
  }, createSocket(e, r, t) {
    if (e != 2) throw new FS.ErrnoError(5);
    if (r &= -526337, r != 1 && r != 2) throw new FS.ErrnoError(28);
    var n2 = r == 1;
    if (n2 && t && t != 6) throw new FS.ErrnoError(66);
    var o = { family: e, type: r, protocol: t, server: null, error: null, peers: {}, pending: [], recv_queue: [], sock_ops: SOCKFS.websocket_sock_ops }, i2 = SOCKFS.nextname(), a2 = FS.createNode(SOCKFS.root, i2, 49152, 0);
    a2.sock = o;
    var s2 = FS.createStream({ path: i2, node: a2, flags: 2, seekable: false, stream_ops: SOCKFS.stream_ops });
    return o.stream = s2, o;
  }, getSocket(e) {
    var r = FS.getStream(e);
    return !r || !FS.isSocket(r.node.mode) ? null : r.node.sock;
  }, stream_ops: { getattr(e) {
    var r = e.node;
    return { dev: 1, ino: r.id, mode: 49663, nlink: 1, uid: 0, gid: 0, rdev: 0, size: 0, atime: /* @__PURE__ */ new Date(0), mtime: /* @__PURE__ */ new Date(0), ctime: /* @__PURE__ */ new Date(0), blksize: 4096, blocks: 0 };
  }, poll(e) {
    var r = e.node.sock;
    return r.sock_ops.poll(r);
  }, ioctl(e, r, t) {
    var n2 = e.node.sock;
    return n2.sock_ops.ioctl(n2, r, t);
  }, read(e, r, t, n2, o) {
    var i2 = e.node.sock, a2 = i2.sock_ops.recvmsg(i2, n2);
    return a2 ? (r.set(a2.buffer, t), a2.buffer.length) : 0;
  }, write(e, r, t, n2, o) {
    var i2 = e.node.sock;
    return i2.sock_ops.sendmsg(i2, r, t, n2);
  }, close(e) {
    var r = e.node.sock;
    r.sock_ops.close(r);
  } }, nextname() {
    return SOCKFS.nextname.current || (SOCKFS.nextname.current = 0), `socket[${SOCKFS.nextname.current++}]`;
  }, websocket_sock_ops: { createPeer(e, r, t) {
    var n2;
    if (typeof r == "object" && (n2 = r, r = null, t = null), n2) if (n2._socket) r = n2._socket.remoteAddress, t = n2._socket.remotePort;
    else {
      var o = /ws[s]?:\/\/([^:]+):(\d+)/.exec(n2.url);
      if (!o) throw new Error("WebSocket URL must be in the format ws(s)://address:port");
      r = o[1], t = parseInt(o[2], 10);
    }
    else try {
      var i2 = "ws://".replace("#", "//"), a2 = "binary", s2 = void 0;
      if (i2 === "ws://" || i2 === "wss://") {
        var l3 = r.split("/");
        i2 = i2 + l3[0] + ":" + t + "/" + l3.slice(1).join("/");
      }
      a2 !== "null" && (a2 = a2.replace(/^ +| +$/g, "").split(/ *, */), s2 = a2);
      var c2;
      ENVIRONMENT_IS_NODE ? c2 = require("ws") : c2 = WebSocket, n2 = new c2(i2, s2), n2.binaryType = "arraybuffer";
    } catch {
      throw new FS.ErrnoError(23);
    }
    var u3 = { addr: r, port: t, socket: n2, msg_send_queue: [] };
    return SOCKFS.websocket_sock_ops.addPeer(e, u3), SOCKFS.websocket_sock_ops.handlePeerEvents(e, u3), e.type === 2 && typeof e.sport < "u" && u3.msg_send_queue.push(new Uint8Array([255, 255, 255, 255, 112, 111, 114, 116, (e.sport & 65280) >> 8, e.sport & 255])), u3;
  }, getPeer(e, r, t) {
    return e.peers[r + ":" + t];
  }, addPeer(e, r) {
    e.peers[r.addr + ":" + r.port] = r;
  }, removePeer(e, r) {
    delete e.peers[r.addr + ":" + r.port];
  }, handlePeerEvents(e, r) {
    var t = true;
    function n2() {
      e.connecting = false, SOCKFS.emit("open", e.stream.fd);
      try {
        for (var i2 = r.msg_send_queue.shift(); i2; ) r.socket.send(i2), i2 = r.msg_send_queue.shift();
      } catch {
        r.socket.close();
      }
    }
    function o(i2) {
      if (typeof i2 == "string") {
        var a2 = new TextEncoder();
        i2 = a2.encode(i2);
      } else {
        if (i2.byteLength == 0) return;
        i2 = new Uint8Array(i2);
      }
      var s2 = t;
      if (t = false, s2 && i2.length === 10 && i2[0] === 255 && i2[1] === 255 && i2[2] === 255 && i2[3] === 255 && i2[4] === 112 && i2[5] === 111 && i2[6] === 114 && i2[7] === 116) {
        var l3 = i2[8] << 8 | i2[9];
        SOCKFS.websocket_sock_ops.removePeer(e, r), r.port = l3, SOCKFS.websocket_sock_ops.addPeer(e, r);
        return;
      }
      e.recv_queue.push({ addr: r.addr, port: r.port, data: i2 }), SOCKFS.emit("message", e.stream.fd);
    }
    if (ENVIRONMENT_IS_NODE) {
      r.socket.on("open", n2), r.socket.on("message", (i2, a2) => {
        a2 && o(new Uint8Array(i2).buffer);
      }), r.socket.on("close", () => SOCKFS.emit("close", e.stream.fd)), r.socket.on("error", () => {
        e.error = 14, SOCKFS.emit("error", [e.stream.fd, e.error, "ECONNREFUSED: Connection refused"]);
      });
      return;
    }
    r.socket.onopen = n2, r.socket.onclose = () => SOCKFS.emit("close", e.stream.fd), r.socket.onmessage = (i2) => o(i2.data), r.socket.onerror = () => {
      e.error = 14, SOCKFS.emit("error", [e.stream.fd, e.error, "ECONNREFUSED: Connection refused"]);
    };
  }, poll(e) {
    if (e.type === 1 && (e.server || e.listening)) return e.error ? 8 : e.server ? e.pending.length ? 65 : 0 : 16;
    var r = 0;
    e.error && (r |= 8);
    var t = e.type === 1 ? SOCKFS.websocket_sock_ops.getPeer(e, e.daddr, e.dport) : null;
    return (e.recv_queue.length || !t || t && t.socket.readyState === t.socket.CLOSING || t && t.socket.readyState === t.socket.CLOSED) && (r |= 65), (!t || t && t.socket.readyState === t.socket.OPEN) && (r |= 4), (t && t.socket.readyState === t.socket.CLOSING || t && t.socket.readyState === t.socket.CLOSED) && (e.connecting ? r |= 4 : r |= 8208), r;
  }, ioctl(e, r, t) {
    switch (r) {
      case 21531:
        var n2 = 0;
        return e.recv_queue.length && (n2 = e.recv_queue[0].data.length), HEAP32[t >> 2] = n2, 0;
      case 21537:
        var o = HEAP32[t >> 2];
        return o ? e.stream.flags |= 2048 : e.stream.flags &= -2049, 0;
      default:
        return 28;
    }
  }, close(e) {
    if (e.listening = false, e.server) {
      try {
        e.server.close();
      } catch {
      }
      e.server = null;
    }
    for (var r of Object.values(e.peers)) {
      try {
        r.socket.close();
      } catch {
      }
      SOCKFS.websocket_sock_ops.removePeer(e, r);
    }
    return 0;
  }, bind(e, r, t) {
    if (typeof e.saddr < "u" || typeof e.sport < "u") throw new FS.ErrnoError(28);
    if (e.saddr = r, e.sport = t, e.type === 2) {
      e.server && (e.server.close(), e.server = null);
      try {
        e.sock_ops.listen(e, 0);
      } catch (n2) {
        if (n2.name !== "ErrnoError" || n2.errno !== 138) throw n2;
      }
    }
  }, connect(e, r, t) {
    if (e.server) throw new FS.ErrnoError(138);
    if (typeof e.daddr < "u" && typeof e.dport < "u") {
      var n2 = SOCKFS.websocket_sock_ops.getPeer(e, e.daddr, e.dport);
      if (n2) throw n2.socket.readyState === n2.socket.CONNECTING ? new FS.ErrnoError(7) : new FS.ErrnoError(30);
    }
    var o = SOCKFS.websocket_sock_ops.createPeer(e, r, t);
    e.daddr = o.addr, e.dport = o.port, e.connecting = true;
  }, listen(e, r) {
    if (!ENVIRONMENT_IS_NODE) throw new FS.ErrnoError(138);
    if (e.server || e.listening) throw new FS.ErrnoError(28);
    var t = require("ws").Server, n2 = e.saddr;
    e.server = new t({ host: n2, port: e.sport }), e.listening = true, SOCKFS.emit("listen", e.stream.fd), e.server.on("connection", (o) => {
      if (e.type === 1) {
        var i2 = SOCKFS.createSocket(e.family, e.type, e.protocol), a2 = SOCKFS.websocket_sock_ops.createPeer(i2, o);
        i2.daddr = a2.addr, i2.dport = a2.port, e.pending.push(i2), SOCKFS.emit("connection", i2.stream.fd), e.stream.node.notifyListeners(65);
      } else SOCKFS.websocket_sock_ops.createPeer(e, o), SOCKFS.emit("connection", e.stream.fd);
    }), e.server.on("close", () => {
      SOCKFS.emit("close", e.stream.fd), e.server = null;
    }), e.server.on("error", (o) => {
      if (e.error = o.code && ERRNO_CODES[o.code] || 29, SOCKFS.emit("error", [e.stream.fd, e.error, o.message || o.code || "Server error"]), e.server) {
        try {
          e.server.close();
        } catch {
        }
        e.server = null;
      }
    });
  }, accept(e) {
    if (e.error) {
      var r = e.error;
      throw e.error = null, new FS.ErrnoError(r);
    }
    if (!e.server || !e.pending.length) throw new FS.ErrnoError(28);
    var t = e.pending.shift();
    return t.stream.flags = e.stream.flags, t;
  }, getname(e, r) {
    var t, n2;
    if (r) {
      if (e.daddr === void 0 || e.dport === void 0) throw new FS.ErrnoError(53);
      t = e.daddr, n2 = e.dport;
    } else t = e.saddr || 0, n2 = e.sport || 0;
    return { addr: t, port: n2 };
  }, sendmsg(e, r, t, n2, o, i2) {
    if (e.type === 2) {
      if ((o === void 0 || i2 === void 0) && (o = e.daddr, i2 = e.dport), o === void 0 || i2 === void 0) throw new FS.ErrnoError(17);
    } else o = e.daddr, i2 = e.dport;
    var a2 = SOCKFS.websocket_sock_ops.getPeer(e, o, i2);
    if (e.type === 1 && (!a2 || a2.socket.readyState === a2.socket.CLOSING || a2.socket.readyState === a2.socket.CLOSED)) throw new FS.ErrnoError(53);
    ArrayBuffer.isView(r) && (t += r.byteOffset, r = r.buffer);
    var s2 = r.slice(t, t + n2);
    if (!a2 || a2.socket.readyState !== a2.socket.OPEN) return e.type === 2 && (!a2 || a2.socket.readyState === a2.socket.CLOSING || a2.socket.readyState === a2.socket.CLOSED) && (a2 = SOCKFS.websocket_sock_ops.createPeer(e, o, i2)), a2.msg_send_queue.push(s2), n2;
    try {
      return a2.socket.send(s2), n2;
    } catch {
      throw new FS.ErrnoError(28);
    }
  }, recvmsg(e, r, t) {
    if (e.type === 1 && e.server) throw new FS.ErrnoError(53);
    var n2 = t & 2, o = e.recv_queue[0];
    if (!o) {
      if (e.type === 1) {
        var i2 = SOCKFS.websocket_sock_ops.getPeer(e, e.daddr, e.dport);
        if (!i2) throw new FS.ErrnoError(53);
        if (i2.socket.readyState === i2.socket.CLOSING || i2.socket.readyState === i2.socket.CLOSED) return null;
        throw new FS.ErrnoError(6);
      }
      throw new FS.ErrnoError(6);
    }
    var a2 = o.data.byteLength || o.data.length, s2 = o.data.byteOffset || 0, l3 = o.data.buffer || o.data, c2 = Math.min(r, a2), u3 = { buffer: new Uint8Array(l3, s2, c2), addr: o.addr, port: o.port };
    if (n2) return u3;
    if (e.recv_queue.shift(), e.type === 1 && c2 < a2) {
      var d3 = a2 - c2;
      o.data = new Uint8Array(l3, s2 + c2, d3), e.recv_queue.unshift(o);
    }
    return u3;
  } } }, getSocketFromFD = (e) => {
    var r = SOCKFS.getSocket(e);
    if (!r) throw new FS.ErrnoError(8);
    return r;
  }, inetNtop4 = (e) => (e & 255) + "." + (e >> 8 & 255) + "." + (e >> 16 & 255) + "." + (e >> 24 & 255), inetNtop6 = (e) => {
    var r = "", t = 0, n2 = 0, o = 0, i2 = 0, a2 = 0, s2 = 0, l3 = [e[0] & 65535, e[0] >> 16, e[1] & 65535, e[1] >> 16, e[2] & 65535, e[2] >> 16, e[3] & 65535, e[3] >> 16], c2 = true, u3 = "";
    for (s2 = 0; s2 < 5; s2++) if (l3[s2]) {
      c2 = false;
      break;
    }
    if (c2) {
      if (u3 = inetNtop4(l3[6] | l3[7] << 16), l3[5] === -1) return r = "::ffff:", r += u3, r;
      if (!l3[5]) return r = "::", u3 === "0.0.0.0" && (u3 = ""), u3 === "0.0.0.1" && (u3 = "1"), r += u3, r;
    }
    for (t = 0; t < 8; t++) l3[t] || (t - o > 1 && (a2 = 0), o = t, a2++), a2 > n2 && (n2 = a2, i2 = t - n2 + 1);
    for (t = 0; t < 8; t++) {
      if (n2 > 1 && !l3[t] && t >= i2 && t < i2 + n2) {
        t === i2 && (r += ":", i2 || (r += ":"));
        continue;
      }
      r += Number(_ntohs(l3[t] & 65535)).toString(16), r += t < 7 ? ":" : "";
    }
    return r;
  }, readSockaddr = (e, r) => {
    var t = HEAP16[e >> 1], n2 = _ntohs(HEAPU16[e + 2 >> 1]), o;
    switch (t) {
      case 2:
        if (r !== 16) return { errno: 28 };
        o = HEAP32[e + 4 >> 2], o = inetNtop4(o);
        break;
      case 10:
        if (r !== 28) return { errno: 28 };
        o = [HEAP32[e + 8 >> 2], HEAP32[e + 12 >> 2], HEAP32[e + 16 >> 2], HEAP32[e + 20 >> 2]], o = inetNtop6(o);
        break;
      default:
        return { errno: 5 };
    }
    return { family: t, addr: o, port: n2 };
  }, inetPton4 = (e) => {
    for (var r = e.split("."), t = 0; t < 4; t++) {
      var n2 = Number(r[t]);
      if (isNaN(n2)) return null;
      r[t] = n2;
    }
    return (r[0] | r[1] << 8 | r[2] << 16 | r[3] << 24) >>> 0;
  }, inetPton6 = (e) => {
    var r, t, n2, o, i2 = [];
    if (!/^((?=.*::)(?!.*::.+::)(::)?([\dA-F]{1,4}:(:|\b)|){5}|([\dA-F]{1,4}:){6})((([\dA-F]{1,4}((?!\3)::|:\b|$))|(?!\2\3)){2}|(((2[0-4]|1\d|[1-9])?\d|25[0-5])\.?\b){4})$/i.test(e)) return null;
    if (e === "::") return [0, 0, 0, 0, 0, 0, 0, 0];
    for (e.startsWith("::") ? e = e.replace("::", "Z:") : e = e.replace("::", ":Z:"), e.indexOf(".") > 0 ? (e = e.replace(new RegExp("[.]", "g"), ":"), r = e.split(":"), r[r.length - 4] = Number(r[r.length - 4]) + Number(r[r.length - 3]) * 256, r[r.length - 3] = Number(r[r.length - 2]) + Number(r[r.length - 1]) * 256, r = r.slice(0, r.length - 2)) : r = e.split(":"), n2 = 0, o = 0, t = 0; t < r.length; t++) if (typeof r[t] == "string") if (r[t] === "Z") {
      for (o = 0; o < 8 - r.length + 1; o++) i2[t + o] = 0;
      n2 = o - 1;
    } else i2[t + n2] = _htons(parseInt(r[t], 16));
    else i2[t + n2] = r[t];
    return [i2[1] << 16 | i2[0], i2[3] << 16 | i2[2], i2[5] << 16 | i2[4], i2[7] << 16 | i2[6]];
  }, DNS = { address_map: { id: 1, addrs: {}, names: {} }, lookup_name(e) {
    var r = inetPton4(e);
    if (r !== null || (r = inetPton6(e), r !== null)) return e;
    var t;
    if (DNS.address_map.addrs[e]) t = DNS.address_map.addrs[e];
    else {
      var n2 = DNS.address_map.id++;
      t = "172.29." + (n2 & 255) + "." + (n2 & 65280), DNS.address_map.names[t] = e, DNS.address_map.addrs[e] = t;
    }
    return t;
  }, lookup_addr(e) {
    return DNS.address_map.names[e] ? DNS.address_map.names[e] : null;
  } }, getSocketAddress = (e, r) => {
    var t = readSockaddr(e, r);
    if (t.errno) throw new FS.ErrnoError(t.errno);
    return t.addr = DNS.lookup_addr(t.addr) || t.addr, t;
  };
  function ___syscall_connect(e, r, t) {
    try {
      var n2 = getSocketFromFD(e), o = getSocketAddress(r, t);
      return n2.sock_ops.connect(n2, o.addr, o.port), 0;
    } catch (i2) {
      if (typeof FS > "u" || i2.name !== "ErrnoError") throw i2;
      return -i2.errno;
    }
  }
  ___syscall_connect.sig = "iipiiii";
  function ___syscall_dup3(e, r, t) {
    try {
      if (e === r || t & -524289) return -28;
      var n2 = SYSCALLS.getStreamFromFD(e);
      if (r < 0 || r >= FS.MAX_OPEN_FDS) return -8;
      var o = FS.getStream(r);
      o && FS.close(o);
      var i2 = FS.dupStream(n2, r);
      return t & 524288 && (i2.flags |= 524288), i2.fd;
    } catch (a2) {
      if (typeof FS > "u" || a2.name !== "ErrnoError") throw a2;
      return -a2.errno;
    }
  }
  ___syscall_dup3.sig = "iiii";
  function ___syscall_faccessat(e, r, t) {
    try {
      if (r = SYSCALLS.getStr(r), r = SYSCALLS.calculateAt(e, r), t & -8) return -28;
      var n2 = FS.lookupPath(r, { follow: true }), o = n2.node;
      if (!o) return -44;
      var i2 = "";
      return t & 4 && (i2 += "r"), t & 2 && (i2 += "w"), t & 1 && (i2 += "x"), i2 && FS.nodePermissions(o, i2) ? -2 : 0;
    } catch (a2) {
      if (typeof FS > "u" || a2.name !== "ErrnoError") throw a2;
      return -a2.errno;
    }
  }
  ___syscall_faccessat.sig = "iipii";
  var INT53_MAX = 9007199254740992, INT53_MIN = -9007199254740992, bigintToI53Checked = (e) => e < INT53_MIN || e > INT53_MAX ? NaN : Number(e);
  function ___syscall_fadvise64(e, r, t) {
    r = bigintToI53Checked(r), t = bigintToI53Checked(t);
    try {
      return SYSCALLS.getStreamFromFD(e).seekable ? 0 : -70;
    } catch (n2) {
      if (typeof FS > "u" || n2.name !== "ErrnoError") throw n2;
      return -n2.errno;
    }
  }
  ___syscall_fadvise64.sig = "iijji";
  var syscallGetVarargI = () => {
    var e = HEAP32[+SYSCALLS.varargs >> 2];
    return SYSCALLS.varargs += 4, e;
  }, syscallGetVarargP = syscallGetVarargI;
  function ___syscall_fcntl64(e, r, t) {
    SYSCALLS.varargs = t;
    try {
      var n2 = SYSCALLS.getStreamFromFD(e);
      switch (r) {
        case 0:
          var o = syscallGetVarargI();
          if (o < 0) return -28;
          for (; FS.streams[o]; ) o++;
          var i2;
          return i2 = FS.dupStream(n2, o), i2.fd;
        case 1:
        case 2:
          return 0;
        case 3:
          return n2.flags;
        case 4:
          return o = syscallGetVarargI(), n2.flags = n2.flags & -289793 | o & 289792, 0;
        case 12:
          return o = syscallGetVarargP(), HEAP16[o + 0 >> 1] = 2, 0;
        case 13:
        case 14:
          return 0;
      }
      return -28;
    } catch (a2) {
      if (typeof FS > "u" || a2.name !== "ErrnoError") throw a2;
      return -a2.errno;
    }
  }
  ___syscall_fcntl64.sig = "iiip";
  function ___syscall_fstat64(e, r) {
    try {
      return SYSCALLS.writeStat(r, FS.fstat(e));
    } catch (t) {
      if (typeof FS > "u" || t.name !== "ErrnoError") throw t;
      return -t.errno;
    }
  }
  ___syscall_fstat64.sig = "iip";
  function ___syscall_getcwd(e, r) {
    try {
      if (!r) return -28;
      var t = FS.cwd(), n2 = lengthBytesUTF8(t) + 1;
      return r < n2 ? -68 : (stringToUTF8(t, e, r), n2);
    } catch (o) {
      if (typeof FS > "u" || o.name !== "ErrnoError") throw o;
      return -o.errno;
    }
  }
  ___syscall_getcwd.sig = "ipp";
  function ___syscall_getdents64(e, r, t) {
    try {
      var n2 = SYSCALLS.getStreamFromFD(e);
      n2.getdents || (n2.getdents = FS.readdir(n2.path));
      for (var o = 0, i2 = FS.llseek(n2, 0, 1), a2 = Math.floor(i2 / 280), s2 = Math.min(n2.getdents.length, a2 + Math.floor(t / 280)), l3 = a2; l3 < s2; l3++) {
        var c2, u3, d3 = n2.getdents[l3];
        if (d3 === ".") c2 = n2.node.id, u3 = 4;
        else if (d3 === "..") {
          var f2 = FS.lookupPath(n2.path, { parent: true });
          c2 = f2.node.id, u3 = 4;
        } else {
          var _2;
          try {
            _2 = FS.lookupNode(n2.node, d3);
          } catch (m2) {
            if (m2?.errno === 28) continue;
            throw m2;
          }
          c2 = _2.id, u3 = FS.isChrdev(_2.mode) ? 2 : FS.isDir(_2.mode) ? 4 : FS.isLink(_2.mode) ? 10 : 8;
        }
        HEAP64[r + o >> 3] = BigInt(c2), HEAP64[r + o + 8 >> 3] = BigInt((l3 + 1) * 280), HEAP16[r + o + 16 >> 1] = 280, HEAP8[r + o + 18] = u3, stringToUTF8(d3, r + o + 19, 256), o += 280;
      }
      return FS.llseek(n2, l3 * 280, 0), o;
    } catch (m2) {
      if (typeof FS > "u" || m2.name !== "ErrnoError") throw m2;
      return -m2.errno;
    }
  }
  ___syscall_getdents64.sig = "iipp";
  var writeSockaddr = (e, r, t, n2, o) => {
    switch (r) {
      case 2:
        t = inetPton4(DNS.lookup_name(t)), zeroMemory(e, 16), o && (HEAP32[o >> 2] = 16), HEAP16[e >> 1] = r, HEAP32[e + 4 >> 2] = t, HEAP16[e + 2 >> 1] = _htons(n2);
        break;
      case 10:
        t = inetPton6(DNS.lookup_name(t)), zeroMemory(e, 28), o && (HEAP32[o >> 2] = 28), HEAP32[e >> 2] = r, HEAP32[e + 8 >> 2] = t[0], HEAP32[e + 12 >> 2] = t[1], HEAP32[e + 16 >> 2] = t[2], HEAP32[e + 20 >> 2] = t[3], HEAP16[e + 2 >> 1] = _htons(n2);
        break;
      default:
        return 5;
    }
    return 0;
  };
  function ___syscall_getsockname(e, r, t) {
    try {
      var n2 = getSocketFromFD(e);
      return writeSockaddr(r, n2.family, n2.saddr || "0.0.0.0", n2.sport, t), 0;
    } catch (o) {
      if (typeof FS > "u" || o.name !== "ErrnoError") throw o;
      return -o.errno;
    }
  }
  ___syscall_getsockname.sig = "iippiii";
  function ___syscall_getsockopt(e, r, t, n2, o) {
    try {
      var i2 = getSocketFromFD(e);
      return r === 1 && t === 4 ? (HEAP32[n2 >> 2] = i2.error, HEAP32[o >> 2] = 4, i2.error = null, 0) : -50;
    } catch (a2) {
      if (typeof FS > "u" || a2.name !== "ErrnoError") throw a2;
      return -a2.errno;
    }
  }
  ___syscall_getsockopt.sig = "iiiippi";
  function ___syscall_ioctl(e, r, t) {
    SYSCALLS.varargs = t;
    try {
      var n2 = SYSCALLS.getStreamFromFD(e);
      switch (r) {
        case 21509:
          return n2.tty ? 0 : -59;
        case 21505:
          if (!n2.tty) return -59;
          if (n2.tty.ops.ioctl_tcgets) {
            var o = n2.tty.ops.ioctl_tcgets(n2), i2 = syscallGetVarargP();
            HEAP32[i2 >> 2] = o.c_iflag || 0, HEAP32[i2 + 4 >> 2] = o.c_oflag || 0, HEAP32[i2 + 8 >> 2] = o.c_cflag || 0, HEAP32[i2 + 12 >> 2] = o.c_lflag || 0;
            for (var a2 = 0; a2 < 32; a2++) HEAP8[i2 + a2 + 17] = o.c_cc[a2] || 0;
            return 0;
          }
          return 0;
        case 21510:
        case 21511:
        case 21512:
          return n2.tty ? 0 : -59;
        case 21506:
        case 21507:
        case 21508:
          if (!n2.tty) return -59;
          if (n2.tty.ops.ioctl_tcsets) {
            i2 = syscallGetVarargP();
            var s2 = HEAP32[i2 >> 2], l3 = HEAP32[i2 + 4 >> 2], c2 = HEAP32[i2 + 8 >> 2], u3 = HEAP32[i2 + 12 >> 2], d3 = [];
            for (a2 = 0; a2 < 32; a2++) d3.push(HEAP8[i2 + a2 + 17]);
            return n2.tty.ops.ioctl_tcsets(n2.tty, r, { c_iflag: s2, c_oflag: l3, c_cflag: c2, c_lflag: u3, c_cc: d3 });
          }
          return 0;
        case 21519:
          return n2.tty ? (i2 = syscallGetVarargP(), HEAP32[i2 >> 2] = 0, 0) : -59;
        case 21520:
          return n2.tty ? -28 : -59;
        case 21537:
        case 21531:
          return i2 = syscallGetVarargP(), FS.ioctl(n2, r, i2);
        case 21523:
          if (!n2.tty) return -59;
          if (n2.tty.ops.ioctl_tiocgwinsz) {
            var f2 = n2.tty.ops.ioctl_tiocgwinsz(n2.tty);
            i2 = syscallGetVarargP(), HEAP16[i2 >> 1] = f2[0], HEAP16[i2 + 2 >> 1] = f2[1];
          }
          return 0;
        case 21524:
          return n2.tty ? 0 : -59;
        case 21515:
          return n2.tty ? 0 : -59;
        default:
          return -28;
      }
    } catch (_2) {
      if (typeof FS > "u" || _2.name !== "ErrnoError") throw _2;
      return -_2.errno;
    }
  }
  ___syscall_ioctl.sig = "iiip";
  function ___syscall_lstat64(e, r) {
    try {
      return e = SYSCALLS.getStr(e), SYSCALLS.writeStat(r, FS.lstat(e));
    } catch (t) {
      if (typeof FS > "u" || t.name !== "ErrnoError") throw t;
      return -t.errno;
    }
  }
  ___syscall_lstat64.sig = "ipp";
  function ___syscall_mkdirat(e, r, t) {
    try {
      return r = SYSCALLS.getStr(r), r = SYSCALLS.calculateAt(e, r), t &= ~SYSCALLS.currentUmask, FS.mkdir(r, t), 0;
    } catch (n2) {
      if (typeof FS > "u" || n2.name !== "ErrnoError") throw n2;
      return -n2.errno;
    }
  }
  ___syscall_mkdirat.sig = "iipi";
  function ___syscall_newfstatat(e, r, t, n2) {
    try {
      r = SYSCALLS.getStr(r);
      var o = n2 & 256, i2 = n2 & 4096;
      return n2 &= -6401, r = SYSCALLS.calculateAt(e, r, i2), SYSCALLS.writeStat(t, o ? FS.lstat(r) : FS.stat(r));
    } catch (a2) {
      if (typeof FS > "u" || a2.name !== "ErrnoError") throw a2;
      return -a2.errno;
    }
  }
  ___syscall_newfstatat.sig = "iippi";
  function ___syscall_openat(e, r, t, n2) {
    SYSCALLS.varargs = n2;
    try {
      r = SYSCALLS.getStr(r), r = SYSCALLS.calculateAt(e, r);
      var o = n2 ? syscallGetVarargI() : 0;
      return t & 64 && (o &= ~SYSCALLS.currentUmask), FS.open(r, t, o).fd;
    } catch (i2) {
      if (typeof FS > "u" || i2.name !== "ErrnoError") throw i2;
      return -i2.errno;
    }
  }
  ___syscall_openat.sig = "iipip";
  var pollOne = (e, r) => {
    var t = FS.getStream(e);
    if (!t) return 32;
    var n2 = t.stream_ops?.poll?.(t) ?? 5;
    return n2 & (56 | r);
  }, doPollSync = (e, r) => {
    for (var t = 0, n2 = 0, o = e; n2 < r; n2++, o += 8) {
      var i2 = pollOne(HEAP32[o >> 2], HEAP16[o + 4 >> 1]);
      i2 && t++, HEAP16[o + 6 >> 1] = i2;
    }
    return t;
  };
  function ___syscall_poll(e, r) {
    try {
      var t = doPollSync(e, r);
      return t;
    } catch (n2) {
      if (typeof FS > "u" || n2.name !== "ErrnoError") throw n2;
      return -n2.errno;
    }
  }
  ___syscall_poll.sig = "ipii";
  function ___syscall_poll_nonblocking(e, r) {
    try {
      return doPollSync(e, r);
    } catch (t) {
      if (typeof FS > "u" || t.name !== "ErrnoError") throw t;
      return -t.errno;
    }
  }
  ___syscall_poll_nonblocking.sig = "ipi";
  function ___syscall_readlinkat(e, r, t, n2) {
    try {
      if (r = SYSCALLS.getStr(r), r = SYSCALLS.calculateAt(e, r), n2 <= 0) return -28;
      var o = FS.readlink(r), i2 = Math.min(n2, lengthBytesUTF8(o)), a2 = HEAP8[t + i2];
      return stringToUTF8(o, t, n2 + 1), HEAP8[t + i2] = a2, i2;
    } catch (s2) {
      if (typeof FS > "u" || s2.name !== "ErrnoError") throw s2;
      return -s2.errno;
    }
  }
  ___syscall_readlinkat.sig = "iippp";
  function ___syscall_recvfrom(e, r, t, n2, o, i2) {
    try {
      var a2 = getSocketFromFD(e), s2 = a2.sock_ops.recvmsg(a2, t, n2);
      return s2 ? (o && writeSockaddr(o, a2.family, s2.addr, s2.port, i2), HEAPU8.set(s2.buffer, r), s2.buffer.byteLength) : 0;
    } catch (l3) {
      if (typeof FS > "u" || l3.name !== "ErrnoError") throw l3;
      return -l3.errno;
    }
  }
  ___syscall_recvfrom.sig = "iippipp";
  function ___syscall_rmdir(e) {
    try {
      return e = SYSCALLS.getStr(e), FS.rmdir(e), 0;
    } catch (r) {
      if (typeof FS > "u" || r.name !== "ErrnoError") throw r;
      return -r.errno;
    }
  }
  ___syscall_rmdir.sig = "ip";
  function ___syscall_sendto(e, r, t, n2, o, i2) {
    try {
      var a2 = getSocketFromFD(e);
      if (!o) return FS.write(a2.stream, HEAP8, r, t);
      var s2 = getSocketAddress(o, i2);
      return a2.sock_ops.sendmsg(a2, HEAP8, r, t, s2.addr, s2.port);
    } catch (l3) {
      if (typeof FS > "u" || l3.name !== "ErrnoError") throw l3;
      return -l3.errno;
    }
  }
  ___syscall_sendto.sig = "iippipi";
  function ___syscall_setsockopt(e) {
    try {
      return getSocketFromFD(e), -50;
    } catch (r) {
      if (typeof FS > "u" || r.name !== "ErrnoError") throw r;
      return -r.errno;
    }
  }
  ___syscall_setsockopt.sig = "iiiipii";
  function ___syscall_stat64(e, r) {
    try {
      return e = SYSCALLS.getStr(e), SYSCALLS.writeStat(r, FS.stat(e));
    } catch (t) {
      if (typeof FS > "u" || t.name !== "ErrnoError") throw t;
      return -t.errno;
    }
  }
  ___syscall_stat64.sig = "ipp";
  function ___syscall_symlinkat(e, r, t) {
    try {
      return e = SYSCALLS.getStr(e), t = SYSCALLS.getStr(t), t = SYSCALLS.calculateAt(r, t), FS.symlink(e, t), 0;
    } catch (n2) {
      if (typeof FS > "u" || n2.name !== "ErrnoError") throw n2;
      return -n2.errno;
    }
  }
  ___syscall_symlinkat.sig = "ipip";
  function ___syscall_umask(e) {
    try {
      var r = SYSCALLS.currentUmask;
      return SYSCALLS.currentUmask = e, r;
    } catch (t) {
      if (typeof FS > "u" || t.name !== "ErrnoError") throw t;
      return -t.errno;
    }
  }
  ___syscall_umask.sig = "ii";
  function ___syscall_unlinkat(e, r, t) {
    try {
      if (r = SYSCALLS.getStr(r), r = SYSCALLS.calculateAt(e, r), !t) FS.unlink(r);
      else if (t === 512) FS.rmdir(r);
      else return -28;
      return 0;
    } catch (n2) {
      if (typeof FS > "u" || n2.name !== "ErrnoError") throw n2;
      return -n2.errno;
    }
  }
  ___syscall_unlinkat.sig = "iipi";
  var __abort_js = () => abort("");
  __abort_js.sig = "v";
  var runtimeKeepaliveCounter = 0, __emscripten_runtime_keepalive_clear = () => {
    noExitRuntime = false, runtimeKeepaliveCounter = 0;
  };
  __emscripten_runtime_keepalive_clear.sig = "v";
  var __emscripten_throw_longjmp = () => {
    throw new EmscriptenSjLj();
  };
  __emscripten_throw_longjmp.sig = "v";
  var isLeapYear = (e) => e % 4 === 0 && (e % 100 !== 0 || e % 400 === 0), MONTH_DAYS_LEAP_CUMULATIVE = [0, 31, 60, 91, 121, 152, 182, 213, 244, 274, 305, 335], MONTH_DAYS_REGULAR_CUMULATIVE = [0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334], ydayFromDate = (e) => {
    var r = isLeapYear(e.getFullYear()), t = r ? MONTH_DAYS_LEAP_CUMULATIVE : MONTH_DAYS_REGULAR_CUMULATIVE, n2 = t[e.getMonth()] + e.getDate() - 1;
    return n2;
  };
  function __localtime_js(e, r) {
    e = bigintToI53Checked(e);
    var t = new Date(e * 1e3);
    if (isNaN(t.getTime())) return 1;
    HEAP32[r >> 2] = t.getSeconds(), HEAP32[r + 4 >> 2] = t.getMinutes(), HEAP32[r + 8 >> 2] = t.getHours(), HEAP32[r + 12 >> 2] = t.getDate(), HEAP32[r + 16 >> 2] = t.getMonth(), HEAP32[r + 20 >> 2] = t.getFullYear() - 1900, HEAP32[r + 24 >> 2] = t.getDay();
    var n2 = ydayFromDate(t) | 0;
    HEAP32[r + 28 >> 2] = n2, HEAP32[r + 36 >> 2] = -t.getTimezoneOffset() * 60;
    var o = new Date(t.getFullYear(), 0, 1), i2 = new Date(t.getFullYear(), 6, 1).getTimezoneOffset(), a2 = o.getTimezoneOffset(), s2 = (i2 != a2 && t.getTimezoneOffset() == Math.min(a2, i2)) | 0;
    return HEAP32[r + 32 >> 2] = s2, 0;
  }
  __localtime_js.sig = "ijp";
  var __mktime_js = function(e) {
    var r = (() => {
      var t = new Date(HEAP32[e + 20 >> 2] + 1900, HEAP32[e + 16 >> 2], HEAP32[e + 12 >> 2], HEAP32[e + 8 >> 2], HEAP32[e + 4 >> 2], HEAP32[e >> 2], 0);
      if (isNaN(t.getTime())) return -1;
      var n2 = HEAP32[e + 32 >> 2], o = t.getTimezoneOffset(), i2 = new Date(t.getFullYear(), 0, 1), a2 = new Date(t.getFullYear(), 6, 1).getTimezoneOffset(), s2 = i2.getTimezoneOffset(), l3 = Math.min(s2, a2);
      if (n2 < 0) n2 = +(a2 != s2 && l3 == o);
      else if (n2 > 0 != (l3 == o)) {
        var c2 = Math.max(s2, a2), u3 = n2 > 0 ? l3 : c2;
        if (t.setTime(t.getTime() + 6e4 * (u3 - o)), isNaN(t.getTime())) return -1;
      }
      HEAP32[e + 32 >> 2] = n2, HEAP32[e + 24 >> 2] = t.getDay();
      var d3 = ydayFromDate(t) | 0;
      return HEAP32[e + 28 >> 2] = d3, HEAP32[e >> 2] = t.getSeconds(), HEAP32[e + 4 >> 2] = t.getMinutes(), HEAP32[e + 8 >> 2] = t.getHours(), HEAP32[e + 12 >> 2] = t.getDate(), HEAP32[e + 16 >> 2] = t.getMonth(), HEAP32[e + 20 >> 2] = t.getYear(), t.getTime() / 1e3;
    })();
    return BigInt(r);
  };
  __mktime_js.sig = "jp";
  function __mmap_js(e, r, t, n2, o, i2, a2) {
    o = bigintToI53Checked(o);
    try {
      var s2 = SYSCALLS.getStreamFromFD(n2), l3 = FS.mmap(s2, e, o, r, t), c2 = l3.ptr;
      return HEAP32[i2 >> 2] = l3.allocated, HEAPU32[a2 >> 2] = c2, 0;
    } catch (u3) {
      if (typeof FS > "u" || u3.name !== "ErrnoError") throw u3;
      return -u3.errno;
    }
  }
  __mmap_js.sig = "ipiiijpp";
  function __munmap_js(e, r, t, n2, o, i2) {
    i2 = bigintToI53Checked(i2);
    try {
      var a2 = SYSCALLS.getStreamFromFD(o);
      t & 2 && SYSCALLS.doMsync(e, a2, r, n2, i2);
    } catch (s2) {
      if (typeof FS > "u" || s2.name !== "ErrnoError") throw s2;
      return -s2.errno;
    }
  }
  __munmap_js.sig = "ippiiij";
  var timers = {}, clearTimers = () => {
    for (var e of Object.values(timers)) clearTimeout(e.id);
  }, handleException = (e) => {
    if (e instanceof ExitStatus || e == "unwind") return EXITSTATUS;
    quit_(1, e);
  }, keepRuntimeAlive = () => noExitRuntime || runtimeKeepaliveCounter > 0, _proc_exit = (e) => {
    EXITSTATUS = e, keepRuntimeAlive() || (ABORT = true), quit_(e, new ExitStatus(e));
  };
  _proc_exit.sig = "vi";
  var exitJS = (e) => {
    EXITSTATUS = e, keepRuntimeAlive() || exitRuntime(), _proc_exit(e);
  }, _exit = exitJS;
  _exit.sig = "vi";
  var maybeExit = () => {
    if (!runtimeExited && !keepRuntimeAlive()) try {
      _exit(EXITSTATUS);
    } catch (e) {
      handleException(e);
    }
  }, callUserCallback = (e, ...r) => {
    if (!(runtimeExited || ABORT)) try {
      return e(...r);
    } catch (t) {
      handleException(t);
    } finally {
      maybeExit();
    }
  }, _emscripten_get_now = () => performance.now();
  _emscripten_get_now.sig = "d";
  var __setitimer_js = (e, r) => {
    if (timers[e] && (clearTimeout(timers[e].id), delete timers[e]), !r) return 0;
    var t = setTimeout(() => {
      delete timers[e], callUserCallback(__emscripten_timeout, e, _emscripten_get_now());
    }, r);
    return timers[e] = { id: t, timeout_ms: r }, 0;
  };
  __setitimer_js.sig = "iid";
  var __tzset_js = (e, r, t, n2) => {
    var o = (/* @__PURE__ */ new Date()).getFullYear(), i2 = new Date(o, 0, 1), a2 = new Date(o, 6, 1), s2 = i2.getTimezoneOffset(), l3 = a2.getTimezoneOffset(), c2 = Math.max(s2, l3);
    HEAPU32[e >> 2] = c2 * 60, HEAP32[r >> 2] = +(s2 != l3);
    var u3 = (_2) => {
      var m2 = _2 >= 0 ? "-" : "+", F2 = Math.abs(_2), v2 = String(Math.floor(F2 / 60)).padStart(2, "0"), g3 = String(F2 % 60).padStart(2, "0");
      return `UTC${m2}${v2}${g3}`;
    }, d3 = u3(s2), f2 = u3(l3);
    l3 < s2 ? (stringToUTF8(d3, t, 17), stringToUTF8(f2, n2, 17)) : (stringToUTF8(d3, n2, 17), stringToUTF8(f2, t, 17));
  };
  __tzset_js.sig = "vpppp";
  var _emscripten_date_now = () => Date.now();
  _emscripten_date_now.sig = "d";
  var getHeapMax = () => 2147483648, growMemory = (e) => {
    var r = wasmMemory.buffer.byteLength, t = (e - r + 65535) / 65536 | 0;
    try {
      return wasmMemory.grow(t), updateMemoryViews(), 1;
    } catch {
    }
  }, _emscripten_resize_heap = (e) => {
    var r = HEAPU8.length;
    e >>>= 0;
    var t = getHeapMax();
    if (e > t) return false;
    for (var n2 = 1; n2 <= 4; n2 *= 2) {
      var o = r * (1 + 0.2 / n2);
      o = Math.min(o, e + 100663296);
      var i2 = Math.min(t, alignMemory(Math.max(e, o), 65536)), a2 = growMemory(i2);
      if (a2) return true;
    }
    return false;
  };
  _emscripten_resize_heap.sig = "ip";
  var ENV = {}, getExecutableName = () => thisProgram, getEnvStrings = () => {
    if (!getEnvStrings.strings) {
      var e = (globalThis.navigator?.language ?? "C").replace("-", "_") + ".UTF-8", r = { USER: "web_user", LOGNAME: "web_user", PATH: "/", PWD: "/", HOME: "/home/web_user", LANG: e, _: getExecutableName() };
      for (var t in ENV) ENV[t] === void 0 ? delete r[t] : r[t] = ENV[t];
      var n2 = [];
      for (var t in r) n2.push(`${t}=${r[t]}`);
      getEnvStrings.strings = n2;
    }
    return getEnvStrings.strings;
  }, _environ_get = (e, r) => {
    var t = 0, n2 = 0;
    for (var o of getEnvStrings()) {
      var i2 = r + t;
      HEAPU32[e + n2 >> 2] = i2, t += stringToUTF8(o, i2, 1 / 0) + 1, n2 += 4;
    }
    return 0;
  };
  _environ_get.sig = "ipp";
  var _environ_sizes_get = (e, r) => {
    var t = getEnvStrings();
    HEAPU32[e >> 2] = t.length;
    var n2 = 0;
    for (var o of t) n2 += lengthBytesUTF8(o) + 1;
    return HEAPU32[r >> 2] = n2, 0;
  };
  _environ_sizes_get.sig = "ipp";
  function _fd_close(e) {
    try {
      var r = SYSCALLS.getStreamFromFD(e);
      return FS.close(r), 0;
    } catch (t) {
      if (typeof FS > "u" || t.name !== "ErrnoError") throw t;
      return t.errno;
    }
  }
  _fd_close.sig = "ii";
  function _fd_fdstat_get(e, r) {
    try {
      var t = SYSCALLS.getStreamFromFD(e), n2 = t.tty ? 2 : FS.isDir(t.mode) ? 3 : FS.isLink(t.mode) ? 7 : 4;
      return HEAP8[r] = n2, HEAP16[r + 2 >> 1] = 0, HEAP64[r + 8 >> 3] = BigInt(0), HEAP64[r + 16 >> 3] = BigInt(0), 0;
    } catch (o) {
      if (typeof FS > "u" || o.name !== "ErrnoError") throw o;
      return o.errno;
    }
  }
  _fd_fdstat_get.sig = "iip";
  var doReadv = (e, r, t, n2) => {
    for (var o = 0, i2 = 0; i2 < t; i2++) {
      var a2 = HEAPU32[r >> 2], s2 = HEAPU32[r + 4 >> 2];
      r += 8;
      try {
        var l3 = FS.read(e, HEAP8, a2, s2, n2);
      } catch (c2) {
        if (o > 0 && c2 instanceof FS.ErrnoError && (c2.errno == 6 || c2.errno == 6)) break;
        throw c2;
      }
      if (l3 < 0) return -1;
      if (o += l3, l3 < s2) break;
      typeof n2 < "u" && (n2 += l3);
    }
    return o;
  };
  function _fd_read(e, r, t, n2) {
    try {
      var o = SYSCALLS.getStreamFromFD(e), i2 = doReadv(o, r, t);
      return HEAPU32[n2 >> 2] = i2, 0;
    } catch (a2) {
      if (typeof FS > "u" || a2.name !== "ErrnoError") throw a2;
      return a2.errno;
    }
  }
  _fd_read.sig = "iippp";
  function _fd_seek(e, r, t, n2) {
    r = bigintToI53Checked(r);
    try {
      if (isNaN(r)) return 22;
      var o = SYSCALLS.getStreamFromFD(e);
      return FS.llseek(o, r, t), HEAP64[n2 >> 3] = BigInt(o.position), o.getdents && !r && t === 0 && (o.getdents = null), 0;
    } catch (i2) {
      if (typeof FS > "u" || i2.name !== "ErrnoError") throw i2;
      return i2.errno;
    }
  }
  _fd_seek.sig = "iijip";
  function _fd_sync(e) {
    try {
      var r = SYSCALLS.getStreamFromFD(e), t = r.stream_ops?.fsync?.(r);
      return t;
    } catch (n2) {
      if (typeof FS > "u" || n2.name !== "ErrnoError") throw n2;
      return n2.errno;
    }
  }
  _fd_sync.sig = "ii";
  var doWritev = (e, r, t, n2) => {
    if (t == 1) return FS.write(e, HEAP8, HEAPU32[r >> 2], HEAPU32[r + 4 >> 2], n2);
    for (var o = 0, i2 = 0, a2 = r; i2 < t; i2++, a2 += 8) o += HEAPU32[a2 + 4 >> 2];
    var s2 = new Uint8Array(o), l3 = 0;
    for (i2 = 0; i2 < t; i2++, r += 8) {
      var c2 = HEAPU32[r >> 2], u3 = HEAPU32[r + 4 >> 2];
      s2.set(HEAPU8.subarray(c2, c2 + u3), l3), l3 += u3;
    }
    return FS.write(e, s2, 0, o, n2);
  };
  function _fd_write(e, r, t, n2) {
    try {
      var o = SYSCALLS.getStreamFromFD(e), i2 = doWritev(o, r, t);
      return HEAPU32[n2 >> 2] = i2, 0;
    } catch (a2) {
      if (typeof FS > "u" || a2.name !== "ErrnoError") throw a2;
      return a2.errno;
    }
  }
  _fd_write.sig = "iippp";
  var _getaddrinfo = (e, r, t, n2) => {
    var o = 0, i2 = 0, a2 = 0, s2 = 0, l3 = 0, c2 = 0, u3;
    function d3(f2, _2, m2, F2, v2, g3) {
      var h3, p3, S2;
      return p3 = f2 === 10 ? 28 : 16, v2 = f2 === 10 ? inetNtop6(v2) : inetNtop4(v2), h3 = _malloc(p3), writeSockaddr(h3, f2, v2, g3), S2 = _malloc(32), HEAP32[S2 + 4 >> 2] = f2, HEAP32[S2 + 8 >> 2] = _2, HEAP32[S2 + 12 >> 2] = m2, HEAPU32[S2 + 24 >> 2] = F2, HEAPU32[S2 + 20 >> 2] = h3, f2 === 10 ? HEAP32[S2 + 16 >> 2] = 28 : HEAP32[S2 + 16 >> 2] = 16, HEAP32[S2 + 28 >> 2] = 0, S2;
    }
    if (t && (a2 = HEAP32[t >> 2], s2 = HEAP32[t + 4 >> 2], l3 = HEAP32[t + 8 >> 2], c2 = HEAP32[t + 12 >> 2]), l3 && !c2 && (c2 = l3 === 2 ? 17 : 6), !l3 && c2 && (l3 = c2 === 17 ? 2 : 1), c2 || (c2 = 6), l3 || (l3 = 1), !e && !r) return -2;
    if (a2 & -1088 || t && HEAP32[t >> 2] & 2 && !e) return -1;
    if (a2 & 32) return -2;
    if (l3 && l3 !== 1 && l3 !== 2) return -7;
    if (s2 !== 0 && s2 !== 2 && s2 !== 10) return -6;
    if (r && (r = UTF8ToString(r), i2 = parseInt(r, 10), isNaN(i2))) return a2 & 1024 ? -2 : -8;
    if (!e) return s2 === 0 && (s2 = 2), a2 & 1 || (s2 === 2 ? o = _htonl(2130706433) : o = [0, 0, 0, _htonl(1)]), u3 = d3(s2, l3, c2, null, o, i2), HEAPU32[n2 >> 2] = u3, 0;
    if (e = UTF8ToString(e), o = inetPton4(e), o !== null) if (s2 === 0 || s2 === 2) s2 = 2;
    else if (s2 === 10 && a2 & 8) o = [0, 0, _htonl(65535), o], s2 = 10;
    else return -2;
    else if (o = inetPton6(e), o !== null) if (s2 === 0 || s2 === 10) s2 = 10;
    else return -2;
    return o != null ? (u3 = d3(s2, l3, c2, e, o, i2), HEAPU32[n2 >> 2] = u3, 0) : a2 & 4 ? -2 : (e = DNS.lookup_name(e), o = inetPton4(e), s2 === 0 ? s2 = 2 : s2 === 10 && (o = [0, 0, _htonl(65535), o]), u3 = d3(s2, l3, c2, null, o, i2), HEAPU32[n2 >> 2] = u3, 0);
  };
  _getaddrinfo.sig = "ipppp";
  var removeFunction = (e) => {
    functionsInTableMap.delete(getWasmTableEntry(e)), setWasmTableEntry(e, null), freeTableIndexes.push(e);
  }, stringToNewUTF8 = (e) => {
    var r = lengthBytesUTF8(e) + 1, t = _malloc(r);
    return t && stringToUTF8(e, t, r), t;
  }, FS_createPath = (...e) => FS.createPath(...e), FS_unlink = (...e) => FS.unlink(...e), FS_createLazyFile = (...e) => FS.createLazyFile(...e), FS_createDevice = (...e) => FS.createDevice(...e);
  registerWasmPlugin(), FS.createPreloadedFile = FS_createPreloadedFile, FS.preloadFile = FS_preloadFile, FS.staticInit(), initMemory(), Module.noExitRuntime && (noExitRuntime = Module.noExitRuntime), Module.print && (out = Module.print), Module.printErr && (err = Module.printErr), Module.arguments && (programArgs = Module.arguments), Module.thisProgram && (thisProgram = Module.thisProgram);
  var preInit = Module.preInit;
  if (preInit) for (typeof preInit == "function" && (Module.preInit = preInit = [preInit]); preInit.length > 0; ) preInit.shift()();
  Module.callMain = callMain, Module.stackSave = stackSave, Module.stackRestore = stackRestore, Module.ENV = ENV, Module.addRunDependency = addRunDependency, Module.removeRunDependency = removeRunDependency, Module.addFunction = addFunction, Module.removeFunction = removeFunction, Module.UTF8ToString = UTF8ToString, Module.stringToNewUTF8 = stringToNewUTF8, Module.stringToUTF8OnStack = stringToUTF8OnStack, Module.FS_preloadFile = FS_preloadFile, Module.FS_unlink = FS_unlink, Module.FS_createPath = FS_createPath, Module.FS_createDevice = FS_createDevice, Module.FS = FS, Module.FS_createDataFile = FS_createDataFile, Module.FS_createLazyFile = FS_createLazyFile, Module.MEMFS = MEMFS, Module.PROXYFS = PROXYFS;
  var ASM_CONSTS = {}, _pgl_exit, ___errno_location, _fflush, _fopen, _fclose, _pgl_popen, _fputs, _main, _pgl_atexit, _pgl_geteuid, _pgl_system, _malloc, _calloc, _pgl_setsockopt, _pgl_connect, _pgl_send, _pgl_recv, _fgets, _pgl_getsockopt, _pgl_getsockname, _pgl_poll, _clear_setitimer, _pgl_longjmp, _pgl_siglongjmp, _pgl_set_system_fn, _pgl_set_popen_fn, _pgl_set_pclose_fn, _pgl_pclose, _pclose, _pgl_getuid, _pgl_getpwuid, _pgl_run_atexit_funcs, _pgl_freopen, _pgl_shmget, _pgl_shmat, _pgl_shmdt, _pgl_shmctl, _pgl_munmap, _pgl_set_use_native_sockets, _pgl_set_rw_cbs, _pgl_fcntl, ___funcs_on_exit, ___dl_seterr, __emscripten_find_dylib, _htonl, _htons, _emscripten_builtin_memalign, _ntohs, __emscripten_timeout, _strerror, _emscripten_get_sbrk_ptr, _setThrew, __emscripten_stack_restore, __emscripten_stack_alloc, _emscripten_stack_get_current, ___stack_pointer, __indirect_function_table, ___heap_base, wasmTable;
  function assignWasmExports(e) {
    _pgl_exit = Module._pgl_exit = e.pgl_exit, ___errno_location = Module.___errno_location = e.__errno_location, _fflush = Module._fflush = e.fflush, _fopen = Module._fopen = e.fopen, _fclose = Module._fclose = e.fclose, _pgl_popen = Module._pgl_popen = e.pgl_popen, _fputs = Module._fputs = e.fputs, _main = Module._main = e.__main_argc_argv, _pgl_atexit = Module._pgl_atexit = e.pgl_atexit, _pgl_geteuid = Module._pgl_geteuid = e.pgl_geteuid, _pgl_system = Module._pgl_system = e.pgl_system, _malloc = e.malloc, _calloc = e.calloc, _pgl_setsockopt = Module._pgl_setsockopt = e.pgl_setsockopt, _pgl_connect = Module._pgl_connect = e.pgl_connect, _pgl_send = Module._pgl_send = e.pgl_send, _pgl_recv = Module._pgl_recv = e.pgl_recv, _fgets = Module._fgets = e.fgets, _pgl_getsockopt = Module._pgl_getsockopt = e.pgl_getsockopt, _pgl_getsockname = Module._pgl_getsockname = e.pgl_getsockname, _pgl_poll = Module._pgl_poll = e.pgl_poll, _clear_setitimer = Module._clear_setitimer = e.clear_setitimer, _pgl_longjmp = Module._pgl_longjmp = e.pgl_longjmp, _pgl_siglongjmp = Module._pgl_siglongjmp = e.pgl_siglongjmp, _pgl_set_system_fn = Module._pgl_set_system_fn = e.pgl_set_system_fn, _pgl_set_popen_fn = Module._pgl_set_popen_fn = e.pgl_set_popen_fn, _pgl_set_pclose_fn = Module._pgl_set_pclose_fn = e.pgl_set_pclose_fn, _pgl_pclose = Module._pgl_pclose = e.pgl_pclose, _pclose = Module._pclose = e.pclose, _pgl_getuid = Module._pgl_getuid = e.pgl_getuid, _pgl_getpwuid = Module._pgl_getpwuid = e.pgl_getpwuid, _pgl_run_atexit_funcs = Module._pgl_run_atexit_funcs = e.pgl_run_atexit_funcs, _pgl_freopen = Module._pgl_freopen = e.pgl_freopen, _pgl_shmget = Module._pgl_shmget = e.pgl_shmget, _pgl_shmat = Module._pgl_shmat = e.pgl_shmat, _pgl_shmdt = Module._pgl_shmdt = e.pgl_shmdt, _pgl_shmctl = Module._pgl_shmctl = e.pgl_shmctl, _pgl_munmap = Module._pgl_munmap = e.pgl_munmap, _pgl_set_use_native_sockets = Module._pgl_set_use_native_sockets = e.pgl_set_use_native_sockets, _pgl_set_rw_cbs = Module._pgl_set_rw_cbs = e.pgl_set_rw_cbs, _pgl_fcntl = Module._pgl_fcntl = e.pgl_fcntl, ___funcs_on_exit = e.__funcs_on_exit, ___dl_seterr = e.__dl_seterr, __emscripten_find_dylib = e._emscripten_find_dylib, _htonl = e.htonl, _htons = e.htons, _emscripten_builtin_memalign = e.emscripten_builtin_memalign, _ntohs = e.ntohs, __emscripten_timeout = e._emscripten_timeout, _strerror = Module._strerror = e.strerror, _emscripten_get_sbrk_ptr = e.emscripten_get_sbrk_ptr, _setThrew = e.setThrew, __emscripten_stack_restore = e._emscripten_stack_restore, __emscripten_stack_alloc = e._emscripten_stack_alloc, _emscripten_stack_get_current = e.emscripten_stack_get_current, ___stack_pointer = e.__stack_pointer, __indirect_function_table = wasmTable = e.__indirect_function_table, ___heap_base = e.__heap_base.value;
  }
  var wasmImports = { __call_sighandler: ___call_sighandler, __syscall_chmod: ___syscall_chmod, __syscall_connect: ___syscall_connect, __syscall_dup3: ___syscall_dup3, __syscall_faccessat: ___syscall_faccessat, __syscall_fadvise64: ___syscall_fadvise64, __syscall_fcntl64: ___syscall_fcntl64, __syscall_fstat64: ___syscall_fstat64, __syscall_getcwd: ___syscall_getcwd, __syscall_getdents64: ___syscall_getdents64, __syscall_getsockname: ___syscall_getsockname, __syscall_getsockopt: ___syscall_getsockopt, __syscall_ioctl: ___syscall_ioctl, __syscall_lstat64: ___syscall_lstat64, __syscall_mkdirat: ___syscall_mkdirat, __syscall_newfstatat: ___syscall_newfstatat, __syscall_openat: ___syscall_openat, __syscall_poll: ___syscall_poll, __syscall_poll_nonblocking: ___syscall_poll_nonblocking, __syscall_readlinkat: ___syscall_readlinkat, __syscall_recvfrom: ___syscall_recvfrom, __syscall_rmdir: ___syscall_rmdir, __syscall_sendto: ___syscall_sendto, __syscall_setsockopt: ___syscall_setsockopt, __syscall_stat64: ___syscall_stat64, __syscall_symlinkat: ___syscall_symlinkat, __syscall_umask: ___syscall_umask, __syscall_unlinkat: ___syscall_unlinkat, _abort_js: __abort_js, _emscripten_runtime_keepalive_clear: __emscripten_runtime_keepalive_clear, _emscripten_throw_longjmp: __emscripten_throw_longjmp, _localtime_js: __localtime_js, _mktime_js: __mktime_js, _mmap_js: __mmap_js, _munmap_js: __munmap_js, _setitimer_js: __setitimer_js, _tzset_js: __tzset_js, emscripten_date_now: _emscripten_date_now, emscripten_get_now: _emscripten_get_now, emscripten_resize_heap: _emscripten_resize_heap, environ_get: _environ_get, environ_sizes_get: _environ_sizes_get, exit: _exit, fd_close: _fd_close, fd_fdstat_get: _fd_fdstat_get, fd_read: _fd_read, fd_seek: _fd_seek, fd_sync: _fd_sync, fd_write: _fd_write, getaddrinfo: _getaddrinfo, invoke_ii, invoke_iiii, invoke_vii, memory: wasmMemory, proc_exit: _proc_exit };
  function invoke_iiii(e, r, t, n2) {
    var o = stackSave();
    try {
      return getWasmTableEntry(e)(r, t, n2);
    } catch (i2) {
      if (stackRestore(o), !(i2 instanceof EmscriptenEH)) throw i2;
      _setThrew(1, 0);
    }
  }
  function invoke_ii(e, r) {
    var t = stackSave();
    try {
      return getWasmTableEntry(e)(r);
    } catch (n2) {
      if (stackRestore(t), !(n2 instanceof EmscriptenEH)) throw n2;
      _setThrew(1, 0);
    }
  }
  function invoke_vii(e, r, t) {
    var n2 = stackSave();
    try {
      getWasmTableEntry(e)(r, t);
    } catch (o) {
      if (stackRestore(n2), !(o instanceof EmscriptenEH)) throw o;
      _setThrew(1, 0);
    }
  }
  function callMain(e = []) {
    var r = resolveGlobalSymbol("main").sym;
    if (r) {
      e.unshift(thisProgram);
      var t = e.length, n2 = stackAlloc((t + 1) * 4), o = n2;
      for (var i2 of e) HEAPU32[o >> 2] = stringToUTF8OnStack(i2), o += 4;
      HEAPU32[o >> 2] = 0;
      try {
        var a2 = r(t, n2);
        return exitJS(a2, true), a2;
      } catch (s2) {
        return handleException(s2);
      }
    }
  }
  async function run(e = programArgs) {
    if (preRun(), runDependencies && await resolveRunDependencies(), !ABORT) {
      initRuntime(), Module.onRuntimeInitialized?.();
      var r = Module.noInitialRun || true;
      r || callMain(e), postRun();
    }
  }
  var wasmExports;
  return wasmExports = await createWasm(), await run(), quit_ = (e, r) => {
    throw r;
  }, Module;
}
var Te = Ar;
var Pe = Te;
u();
var De = "(?:" + ["\\|\\|", "\\&\\&", ";;", "\\|\\&", "\\<\\(", "\\<\\<\\<", ">>", ">\\&", "<\\&", "[&;()|<>]"].join("|") + ")";
var ke = new RegExp("^" + De + "$");
var Me = "|&;()<> \\t";
var br = '"((\\\\"|[^"])*?)"';
var Tr = "'((\\\\'|[^'])*?)'";
var Pr = /^#$/;
var Oe = "'";
var Ne = '"';
var oe = "$";
var U2 = "";
var kr = 4294967296;
for (let e = 0; e < 4; e++) U2 += (kr * Math.random()).toString(16);
var Mr = new RegExp("^" + U2);
function Or(e, r) {
  let t = r.lastIndex, n2 = [], o;
  for (; o = r.exec(e); ) n2.push(o), r.lastIndex === o.index && (r.lastIndex += 1);
  return r.lastIndex = t, n2;
}
function Nr(e, r, t) {
  let n2 = typeof e == "function" ? e(t) : e[t];
  return typeof n2 > "u" && t !== "" ? n2 = "" : typeof n2 > "u" && (n2 = "$"), typeof n2 == "object" ? r + U2 + JSON.stringify(n2) + U2 : r + n2;
}
function Dr(e, r, t) {
  t || (t = {});
  let n2 = t.escape || "\\", o = "(\\" + n2 + `['"` + Me + `]|[^\\s'"` + Me + "])+", i2 = new RegExp(["(" + De + ")", "(" + o + "|" + br + "|" + Tr + ")+"].join("|"), "g"), a2 = Or(e, i2);
  if (a2.length === 0) return [];
  r || (r = {});
  let s2 = false;
  return a2.map(function(l3) {
    let c2 = l3[0];
    if (!c2 || s2) return;
    if (ke.test(c2)) return { op: c2 };
    let u3 = false, d3 = false, f2 = "", _2 = false, m2;
    function F2() {
      m2 += 1;
      let v2, g3, h3 = c2.charAt(m2);
      if (h3 === "{") {
        if (m2 += 1, c2.charAt(m2) === "}") throw new Error("Bad substitution: " + c2.slice(m2 - 2, m2 + 1));
        if (v2 = c2.indexOf("}", m2), v2 < 0) throw new Error("Bad substitution: " + c2.slice(m2));
        g3 = c2.slice(m2, v2), m2 = v2;
      } else if (/[*@#?$!_-]/.test(h3)) g3 = h3, m2 += 1;
      else {
        let p3 = c2.slice(m2), S2 = p3.match(/[^\w\d_]/);
        S2 ? (g3 = p3.slice(0, S2.index), m2 += S2.index - 1) : (g3 = p3, m2 = c2.length);
      }
      return Nr(r, "", g3);
    }
    for (m2 = 0; m2 < c2.length; m2++) {
      let v2 = c2.charAt(m2);
      if (_2 = _2 || !u3 && (v2 === "*" || v2 === "?"), d3) f2 += v2, d3 = false;
      else if (u3) v2 === u3 ? u3 = false : u3 === Oe ? f2 += v2 : v2 === n2 ? (m2 += 1, v2 = c2.charAt(m2), v2 === Ne || v2 === n2 || v2 === oe ? f2 += v2 : f2 += n2 + v2) : v2 === oe ? f2 += F2() : f2 += v2;
      else if (v2 === Ne || v2 === Oe) u3 = v2;
      else {
        if (ke.test(v2)) return { op: c2 };
        if (Pr.test(v2)) {
          s2 = true;
          let g3 = { comment: e.slice(l3.index + m2 + 1) };
          return f2.length ? [f2, g3] : [g3];
        } else v2 === n2 ? d3 = true : v2 === oe ? f2 += F2() : f2 += v2;
      }
    }
    return _2 ? { op: "glob", pattern: f2 } : f2;
  }).reduce(function(l3, c2) {
    return typeof c2 > "u" ? l3 : l3.concat(c2);
  }, []);
}
function ie(e, r, t) {
  let n2 = Dr(e, r, t);
  return typeof r != "function" ? n2 : n2.reduce(function(o, i2) {
    if (typeof i2 == "object") return o.concat(i2);
    let a2 = i2.split(RegExp("(" + U2 + ".*?" + U2 + ")", "g"));
    return a2.length === 1 ? o.concat(a2[0]) : o.concat(a2.filter(Boolean).map(function(s2) {
      return Mr.test(s2) ? JSON.parse(s2.split(U2)[1]) : s2;
    }));
  }, []);
}
function Rr(e, r) {
  if (!e) throw new Error(r ?? "Assertion failed");
}
var R2 = "/pglite";
var L2 = R2 + "/data";
var Cr = R2 + "/icu";
var Hr = R2 + "/bin/initdb";
var mt = R2 + "/bin/postgres";
var Re = R2 + "/pgstdout";
var Ce = R2 + "/pgstdin";
function z(e, ...r) {
  e && e > 0 && console.log("initdb: ", ...r);
}
async function Ur({ pg: e, debug: r, args: t, wasmModule: n2 }) {
  let o, i2, a2, s2 = false, l3 = [], c2 = 0, u3 = -1, d3 = -1, f2 = "", _2 = "", m2 = (p3) => {
    let S2 = p3.shift();
    z(r, "initdb: firstArg", S2), Rr(S2 === "/pglite/bin/postgres", `trying to execute ${S2}`), e.Module.HEAPU8.set(F2), z(r, "executing pg main with", p3);
    let y2 = e.callMain(p3);
    return z(r, y2), l3 = [], y2;
  }, F2 = e.Module.HEAPU8.slice(), g3 = await Pe({ arguments: t, noExitRuntime: false, thisProgram: Hr, stdin: () => null, print: (p3) => {
    _2 += p3, z(r, "initdbout", p3);
  }, printErr: (p3) => {
    f2 += p3, z(r, "initdberr", p3);
  }, instantiateWasm: (p3, S2) => (w.instantiateWasm(p3, n2 ?? (() => new URL("./initdb.wasm", import.meta.url))).then(({ instance: y2, module: E }) => {
    S2(y2, E);
  }), {}), locateFile: (p3, S2) => p3.endsWith(".so") ? "/pglite/lib/" + p3 : S2 + p3, preRun: [(p3) => {
    p3.ENV.PGDATA = L2, p3.ENV.HOME = "/home/postgres", p3.ENV.USER = "postgres", p3.ENV.LOGNAME = "postgres", p3.ENV.ICU_DATA = Cr, p3.ENV.TZ = "UTC";
  }, (p3) => {
    p3.FS.mkdirTree(R2), p3.FS.mount(p3.PROXYFS, { root: R2, fs: e.Module.FS }, R2);
  }, (p3) => {
    p3.onRuntimeInitialized = () => {
      o = p3.addFunction((S2) => (l3 = He(p3.UTF8ToString(S2)), m2(l3)), "pi"), p3._pgl_set_system_fn(o), i2 = p3.addFunction((S2, y2) => {
        let E = p3.UTF8ToString(y2);
        if (l3 = He(p3.UTF8ToString(S2)), E === "r") return c2 = m2(l3), u3;
        if (E === "w") return s2 = true, d3;
        throw `Unexpected popen mode value ${E}`;
      }, "ppi"), p3._pgl_set_popen_fn(i2), a2 = p3.addFunction((S2) => S2 === u3 || S2 === d3 ? (s2 && (s2 = false, c2 = m2(l3)), c2) : p3._pclose(S2), "pi"), p3._pgl_set_pclose_fn(a2);
      {
        let S2 = e.Module.stringToUTF8OnStack(Ce), y2 = e.Module.stringToUTF8OnStack("r");
        e.Module._pgl_freopen(S2, y2, 0);
        let E = e.Module.stringToUTF8OnStack(Re), X = e.Module.stringToUTF8OnStack("w");
        e.Module._pgl_freopen(E, X, 1);
      }
      {
        let S2 = p3.stringToUTF8OnStack(Re), y2 = p3.stringToUTF8OnStack("r");
        u3 = p3._fopen(S2, y2);
        let E = p3.stringToUTF8OnStack(Ce), X = p3.stringToUTF8OnStack("w");
        d3 = p3._fopen(E, X);
      }
    };
  }] });
  return z(r, "calling initdb.main with", t), { exitCode: g3.callMain(t), stderr: f2, stdout: _2, dataFolder: L2 };
}
function He(e) {
  let r = [], t = ie(e);
  for (let n2 = 0; n2 < t.length; n2++) {
    let o = t[n2];
    if (typeof o == "object" && "op" in o) break;
    typeof o == "string" && r.push(o);
  }
  return r;
}
async function pt({ pg: e, debug: r, args: t, wasmModule: n2 }) {
  return await Ur({ pg: e, debug: r, args: ["--allow-group-access", "--encoding", "UTF8", "--locale=C.UTF-8", "--locale-provider=libc", "--auth=trust", ...t ?? []], wasmModule: n2 });
}
var Ue = class {
  constructor(r) {
    this.dataDir = r;
  }
  async init(r, t) {
    return this.pg = r, { emscriptenOpts: t };
  }
  async syncToFs(r) {
  }
  async initialSyncFs() {
  }
  async closeFs() {
  }
  async dumpTar(r, t) {
    return ne(this.pg.Module.FS, L2, r, t);
  }
};
var Le = class {
  constructor(r, { debug: t = false } = {}) {
    this.dataDir = r, this.debug = t;
  }
  async syncToFs(r) {
  }
  async initialSyncFs() {
  }
  async closeFs() {
  }
  async dumpTar(r, t) {
    return ne(this.pg.Module.FS, L2, r, t);
  }
  async init(r, t) {
    return this.pg = r, { emscriptenOpts: { ...t, preRun: [...t.preRun || [], (o) => {
      let i2 = Lr(o, this);
      o.FS.mkdirTree(L2), o.FS.mount(i2, {}, L2);
    }] } };
  }
};
var Ie = { EBADF: 8, EBADFD: 127, EEXIST: 20, EINVAL: 28, EISDIR: 31, ENODEV: 43, ENOENT: 44, ENOTDIR: 54, ENOTEMPTY: 55 };
var Lr = (e, r) => {
  let t = e.FS, n2 = r.debug ? console.log : null, o = { tryFSOperation(i2) {
    try {
      return i2();
    } catch (a2) {
      throw a2.code ? a2.code === "UNKNOWN" ? new t.ErrnoError(Ie.EINVAL) : new t.ErrnoError(a2.code) : a2;
    }
  }, mount(i2) {
    return o.createNode(null, "/", 16895, 0);
  }, syncfs(i2, a2, s2) {
  }, createNode(i2, a2, s2, l3) {
    if (!t.isDir(s2) && !t.isFile(s2)) throw new t.ErrnoError(28);
    let c2 = t.createNode(i2, a2, s2);
    return c2.node_ops = o.node_ops, c2.stream_ops = o.stream_ops, c2;
  }, getMode: function(i2) {
    return n2?.("getMode", i2), o.tryFSOperation(() => r.lstat(i2).mode);
  }, realPath: function(i2) {
    let a2 = [];
    for (; i2.parent !== i2; ) a2.push(i2.name), i2 = i2.parent;
    return a2.push(i2.mount.opts.root), a2.reverse(), a2.join("/");
  }, node_ops: { getattr(i2) {
    n2?.("getattr", o.realPath(i2));
    let a2 = o.realPath(i2);
    return o.tryFSOperation(() => {
      let s2 = r.lstat(a2);
      return { ...s2, dev: 0, ino: i2.id, nlink: 1, rdev: i2.rdev, atime: new Date(s2.atime), mtime: new Date(s2.mtime), ctime: new Date(s2.ctime) };
    });
  }, setattr(i2, a2) {
    n2?.("setattr", o.realPath(i2), a2);
    let s2 = o.realPath(i2);
    o.tryFSOperation(() => {
      if (a2.mode !== void 0 && r.chmod(s2, a2.mode), a2.size !== void 0 && r.truncate(s2, a2.size), a2.timestamp !== void 0 && r.utimes(s2, a2.timestamp, a2.timestamp), a2.atime || a2.mtime) {
        let l3 = new Date(a2.atime || a2.mtime).getTime(), c2 = new Date(a2.mtime || a2.atime).getTime();
        r.utimes(s2, l3, c2);
      }
      a2.size !== void 0 && r.truncate(s2, a2.size);
    });
  }, lookup(i2, a2) {
    n2?.("lookup", o.realPath(i2), a2);
    let s2 = [o.realPath(i2), a2].join("/"), l3 = o.getMode(s2);
    return o.createNode(i2, a2, l3);
  }, mknod(i2, a2, s2, l3) {
    n2?.("mknod", o.realPath(i2), a2, s2, l3);
    let c2 = o.createNode(i2, a2, s2, l3), u3 = o.realPath(c2);
    return o.tryFSOperation(() => (t.isDir(c2.mode) ? r.mkdir(u3, { mode: s2 }) : r.writeFile(u3, "", { mode: s2 }), c2));
  }, rename(i2, a2, s2) {
    n2?.("rename", o.realPath(i2), o.realPath(a2), s2);
    let l3 = o.realPath(i2), c2 = [o.realPath(a2), s2].join("/");
    o.tryFSOperation(() => {
      r.rename(l3, c2);
    }), i2.name = s2;
  }, unlink(i2, a2) {
    n2?.("unlink", o.realPath(i2), a2);
    let s2 = [o.realPath(i2), a2].join("/");
    try {
      r.unlink(s2);
    } catch {
    }
  }, rmdir(i2, a2) {
    n2?.("rmdir", o.realPath(i2), a2);
    let s2 = [o.realPath(i2), a2].join("/");
    return o.tryFSOperation(() => {
      r.rmdir(s2);
    });
  }, readdir(i2) {
    n2?.("readdir", o.realPath(i2));
    let a2 = o.realPath(i2);
    return o.tryFSOperation(() => r.readdir(a2));
  }, symlink(i2, a2, s2) {
    throw n2?.("symlink", o.realPath(i2), a2, s2), new t.ErrnoError(63);
  }, readlink(i2) {
    throw n2?.("readlink", o.realPath(i2)), new t.ErrnoError(63);
  } }, stream_ops: { open(i2) {
    n2?.("open stream", o.realPath(i2.node));
    let a2 = o.realPath(i2.node);
    return o.tryFSOperation(() => {
      t.isFile(i2.node.mode) && (i2.shared.refcount = 1, i2.nfd = r.open(a2));
    });
  }, close(i2) {
    return n2?.("close stream", o.realPath(i2.node)), o.tryFSOperation(() => {
      t.isFile(i2.node.mode) && i2.nfd && --i2.shared.refcount === 0 && r.close(i2.nfd);
    });
  }, dup(i2) {
    n2?.("dup stream", o.realPath(i2.node)), i2.shared.refcount++;
  }, read(i2, a2, s2, l3, c2) {
    return n2?.("read stream", o.realPath(i2.node), s2, l3, c2), l3 === 0 ? 0 : o.tryFSOperation(() => r.read(i2.nfd, a2, s2, l3, c2));
  }, write(i2, a2, s2, l3, c2) {
    return n2?.("write stream", o.realPath(i2.node), s2, l3, c2), o.tryFSOperation(() => r.write(i2.nfd, a2.buffer, s2, l3, c2));
  }, llseek(i2, a2, s2) {
    n2?.("llseek stream", o.realPath(i2.node), a2, s2);
    let l3 = a2;
    if (s2 === 1 ? l3 += i2.position : s2 === 2 && t.isFile(i2.node.mode) && o.tryFSOperation(() => {
      let c2 = r.fstat(i2.nfd);
      l3 += c2.size;
    }), l3 < 0) throw new t.ErrnoError(28);
    return l3;
  }, mmap(i2, a2, s2, l3, c2) {
    if (n2?.("mmap stream", o.realPath(i2.node), a2, s2, l3, c2), !t.isFile(i2.node.mode)) throw new t.ErrnoError(Ie.ENODEV);
    let u3 = e.mmapAlloc(a2);
    return o.stream_ops.read(i2, e.HEAPU8, u3, a2, s2), { ptr: u3, allocated: true };
  }, msync(i2, a2, s2, l3, c2) {
    return n2?.("msync stream", o.realPath(i2.node), s2, l3, c2), o.stream_ops.write(i2, a2, 0, l3, s2), 0;
  } } };
  return o;
};

export {
  F,
  L,
  P,
  h,
  R,
  x,
  T,
  U,
  u,
  w,
  Ae,
  $r,
  R2,
  L2,
  Cr,
  Hr,
  mt,
  pt,
  Ue,
  Le,
  Ie
};
//# sourceMappingURL=chunk-BBQVKDEA.js.map
