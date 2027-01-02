import {
  $r,
  Ae,
  Cr,
  F,
  Hr,
  L,
  L2,
  P,
  R,
  R2,
  T,
  U,
  Ue,
  h,
  mt,
  pt,
  u,
  w,
  x
} from "./chunk-BBQVKDEA.js";
import "./chunk-BJ7B4R26.js";

// node_modules/@electric-sql/pglite/dist/chunk-BVTJVUF5.js
var yn = {};
F(yn, { ABSTIME: () => Rt, ACLITEM: () => Ot, BIT: () => Gt, BOOL: () => me, BPCHAR: () => _e, BYTEA: () => ye, CHAR: () => ht, CID: () => At, CIDR: () => xt, CIRCLE: () => Tt, DATE: () => He, FLOAT4: () => Ge, FLOAT8: () => Qe, GTSVECTOR: () => tn, INET: () => Lt, INT2: () => ke, INT4: () => Ve, INT8: () => he, INTERVAL: () => Vt, JSON: () => ge, JSONB: () => qe, MACADDR: () => Ut, MACADDR8: () => Nt, MONEY: () => Pt, NUMERIC: () => _t, OID: () => Fe, PATH: () => It, PG_DEPENDENCIES: () => Xt, PG_LSN: () => Jt, PG_NDISTINCT: () => $t, PG_NODE_TREE: () => Bt, POLYGON: () => Mt, REFCURSOR: () => vt, REGCLASS: () => Yt, REGCONFIG: () => nn, REGDICTIONARY: () => rn, REGNAMESPACE: () => sn, REGOPER: () => zt, REGOPERATOR: () => qt, REGPROC: () => bt, REGPROCEDURE: () => Ht, REGROLE: () => an, REGTYPE: () => jt, RELTIME: () => Et, SMGR: () => Dt, TEXT: () => be, TID: () => gt, TIME: () => kt, TIMESTAMP: () => ze, TIMESTAMPTZ: () => we, TIMETZ: () => Ft, TINTERVAL: () => Ct, TSQUERY: () => en, TSVECTOR: () => Zt, TXID_SNAPSHOT: () => Kt, UUID: () => Wt, VARBIT: () => Qt, VARCHAR: () => ve, XID: () => wt, XML: () => St, arrayParser: () => mn, arraySerializer: () => je, parseType: () => ie, parsers: () => on, serializers: () => un, types: () => Ye });
u();
var mt2 = globalThis.JSON.parse;
var yt = globalThis.JSON.stringify;
var me = 16;
var ye = 17;
var ht = 18;
var he = 20;
var ke = 21;
var Ve = 23;
var bt = 24;
var be = 25;
var Fe = 26;
var gt = 27;
var wt = 28;
var At = 29;
var ge = 114;
var St = 142;
var Bt = 194;
var Dt = 210;
var It = 602;
var Mt = 604;
var xt = 650;
var Ge = 700;
var Qe = 701;
var Rt = 702;
var Et = 703;
var Ct = 704;
var Tt = 718;
var Nt = 774;
var Pt = 790;
var Ut = 829;
var Lt = 869;
var Ot = 1033;
var _e = 1042;
var ve = 1043;
var He = 1082;
var kt = 1083;
var ze = 1114;
var we = 1184;
var Vt = 1186;
var Ft = 1266;
var Gt = 1560;
var Qt = 1562;
var _t = 1700;
var vt = 1790;
var Ht = 2202;
var zt = 2203;
var qt = 2204;
var Yt = 2205;
var jt = 2206;
var Wt = 2950;
var Kt = 2970;
var Jt = 3220;
var $t = 3361;
var Xt = 3402;
var Zt = 3614;
var en = 3615;
var tn = 3642;
var nn = 3734;
var rn = 3769;
var qe = 3802;
var sn = 4089;
var an = 4096;
var Ye = { string: { to: be, from: [be, ve, _e], serialize: (e) => e instanceof Date ? e.toISOString() : e.toString(), parse: (e) => e }, number: { to: 0, from: [ke, Ve, Fe, Ge, Qe], serialize: (e) => e.toString(), parse: (e) => +e }, bigint: { to: he, from: [he], serialize: (e) => e.toString(), parse: (e) => {
  let t2 = BigInt(e);
  return t2 < Number.MIN_SAFE_INTEGER || t2 > Number.MAX_SAFE_INTEGER ? t2 : Number(t2);
} }, json: { to: ge, from: [ge, qe], serialize: (e) => typeof e == "string" ? e : yt(e, (t2, n) => typeof n == "bigint" ? n.toString() : n), parse: (e) => mt2(e) }, boolean: { to: me, from: [me], serialize: (e) => {
  if (typeof e == "boolean") return e ? "t" : "f";
  if (typeof e == "number") {
    if (e === 1) return "t";
    if (e === 0) return "f";
  } else if (typeof e == "string") {
    let t2 = e.trim().toLowerCase();
    if (["true", "t", "yes", "y", "on", "1"].includes(t2)) return "t";
    if (["false", "f", "no", "n", "off", "0"].includes(t2)) return "f";
  }
  throw new Error("Invalid input for boolean type");
}, parse: (e) => e === "t" }, date: { to: we, from: [He, ze, we], serialize: (e) => {
  if (typeof e == "string") return e;
  if (e === 1 / 0) return "infinity";
  if (e === -1 / 0) return "-infinity";
  if (typeof e == "number") return new Date(e).toISOString();
  if (e instanceof Date) return e.toISOString();
  throw new Error("Invalid input for date type");
}, parse: (e) => e === "infinity" ? 1 / 0 : e === "-infinity" ? -1 / 0 : new Date(e) }, bytea: { to: ye, from: [ye], serialize: (e) => {
  if (!(e instanceof Uint8Array)) throw new Error("Invalid input for bytea type");
  return "\\x" + Array.from(e).map((t2) => t2.toString(16).padStart(2, "0")).join("");
}, parse: (e) => {
  let t2 = e.slice(2);
  return Uint8Array.from({ length: t2.length / 2 }, (n, s2) => parseInt(t2.substring(s2 * 2, (s2 + 1) * 2), 16));
} } };
var Ae2 = cn(Ye);
var on = Ae2.parsers;
var un = Ae2.serializers;
function ie(e, t2, n) {
  if (e === null) return null;
  let s2 = n?.[t2] ?? Ae2.parsers[t2];
  return s2 ? s2(e, t2) : e;
}
function cn(e) {
  return Object.keys(e).reduce(({ parsers: t2, serializers: n }, s2) => {
    let { to: i, from: a, serialize: u3, parse: f } = e[s2];
    return n[i] = u3, n[s2] = u3, t2[s2] = f, Array.isArray(a) ? a.forEach((p2) => {
      t2[p2] = f, n[p2] = u3;
    }) : (t2[a] = f, n[a] = u3), { parsers: t2, serializers: n };
  }, { parsers: {}, serializers: {} });
}
var ln = /\\/g;
var pn = /"/g;
function dn(e) {
  return e.replace(ln, "\\\\").replace(pn, '\\"');
}
function je(e, t2, n) {
  if (Array.isArray(e) === false) return e;
  if (!e.length) return "{}";
  let s2 = e[0], i = n === 1020 ? ";" : ",";
  return Array.isArray(s2) ? `{${e.map((a) => je(a, t2, n)).join(i)}}` : `{${e.map((a) => (a === void 0 && (a = null), a === null ? "null" : '"' + dn(t2 ? t2(a) : a.toString()) + '"')).join(i)}}`;
}
var fn = { i: 0, char: null, str: "", quoted: false, last: 0, p: null };
function mn(e, t2, n) {
  return We({ ...fn }, e, t2, n)[0];
}
function We(e, t2, n, s2) {
  let i = [], a = s2 === 1020 ? ";" : ",";
  for (; e.i < t2.length; e.i++) {
    if (e.char = t2[e.i], e.quoted) e.char === "\\" ? e.str += t2[++e.i] : e.char === '"' ? (i.push(n ? n(e.str) : e.str), e.str = "", e.quoted = t2[e.i + 1] === '"', e.last = e.i + 2) : e.str += e.char;
    else if (e.char === '"') e.quoted = true;
    else if (e.char === "{") e.last = ++e.i, i.push(We(e, t2, n, s2));
    else if (e.char === "}") {
      if (e.last < e.i) {
        let u3 = t2.slice(e.last, e.i);
        u3 === "NULL" && !e.quoted ? i.push(null) : i.push(n ? n(u3) : u3);
      }
      e.quoted = false, e.last = e.i + 1;
      break;
    } else if (e.char === a && e.p !== "}" && e.p !== '"') {
      let u3 = t2.slice(e.last, e.i);
      u3 === "NULL" && !e.quoted ? i.push(null) : i.push(n ? n(u3) : u3), e.last = e.i + 1;
    }
    e.p = e.char;
  }
  return e.last < e.i && i.push(n ? n(t2.slice(e.last, e.i + 1)) : t2.slice(e.last, e.i + 1)), i;
}
var gn = {};
F(gn, { parseDescribeStatementResults: () => bn, parseResults: () => hn });
u();
function hn(e, t2, n, s2) {
  let i = [], a = { rows: [], fields: [] }, u3 = 0, f = n?.parsers;
  return e.forEach((p2) => {
    switch (p2.name) {
      case "rowDescription": {
        let C = p2;
        a.fields = C.fields.map((I2) => ({ name: I2.name, dataTypeID: I2.dataTypeID }));
        break;
      }
      case "dataRow": {
        if (!a) break;
        let C = p2;
        n?.rowMode === "array" ? a.rows.push(C.fields.map((I2, T3) => {
          let x4 = a.fields[T3].dataTypeID;
          return ie(I2, x4, f?.[x4] ? f : t2);
        })) : a.rows.push(Object.fromEntries(C.fields.map((I2, T3) => {
          let x4 = a.fields[T3].dataTypeID;
          return [a.fields[T3].name, ie(I2, x4, f?.[x4] ? f : t2)];
        })));
        break;
      }
      case "commandComplete": {
        let I2 = p2.text.split(" "), T3 = I2[0], x4 = parseInt(I2[I2.length - 1], 10);
        switch (T3) {
          case "INSERT":
          case "UPDATE":
          case "DELETE":
          case "COPY":
          case "MERGE":
            u3 += x4;
            break;
        }
        let fe2 = { ...a, command: T3, affectedRows: u3 };
        Number.isNaN(x4) || (fe2.rowCount = x4), s2 && (fe2.blob = s2), i.push(fe2), a = { rows: [], fields: [] };
        break;
      }
    }
  }), i.length === 0 && i.push({ affectedRows: 0, rows: [], fields: [] }), i;
}
function bn(e) {
  let t2 = e.find((n) => n.name === "parameterDescription");
  return t2 ? t2.dataTypeIDs : [];
}
u();
u();
u();
function L3(e) {
  let t2 = e.length;
  for (let n = e.length - 1; n >= 0; n--) {
    let s2 = e.charCodeAt(n);
    s2 > 127 && s2 <= 2047 ? t2++ : s2 > 2047 && s2 <= 65535 && (t2 += 2), s2 >= 56320 && s2 <= 57343 && n--;
  }
  return t2;
}
var g;
var b;
var P2;
var oe;
var O;
var A;
var ae;
var N;
var Ke;
var U2 = class {
  constructor(t2 = 256) {
    this.size = t2;
    R(this, A);
    R(this, g);
    R(this, b, 5);
    R(this, P2, false);
    R(this, oe, new TextEncoder());
    R(this, O, 0);
    x(this, g, T(this, A, ae).call(this, t2));
  }
  addInt32(t2) {
    return T(this, A, N).call(this, 4), h(this, g).setInt32(h(this, b), t2, h(this, P2)), x(this, b, h(this, b) + 4), this;
  }
  addInt16(t2) {
    return T(this, A, N).call(this, 2), h(this, g).setInt16(h(this, b), t2, h(this, P2)), x(this, b, h(this, b) + 2), this;
  }
  addUint16(t2) {
    return T(this, A, N).call(this, 2), h(this, g).setUint16(h(this, b), t2, h(this, P2)), x(this, b, h(this, b) + 2), this;
  }
  addCString(t2) {
    return t2 && this.addString(t2), T(this, A, N).call(this, 1), h(this, g).setUint8(h(this, b), 0), U(this, b)._++, this;
  }
  addString(t2 = "") {
    let n = L3(t2);
    return T(this, A, N).call(this, n), h(this, oe).encodeInto(t2, new Uint8Array(h(this, g).buffer, h(this, b))), x(this, b, h(this, b) + n), this;
  }
  add(t2) {
    return T(this, A, N).call(this, t2.byteLength), new Uint8Array(h(this, g).buffer).set(new Uint8Array(t2), h(this, b)), x(this, b, h(this, b) + t2.byteLength), this;
  }
  flush(t2) {
    let n = T(this, A, Ke).call(this, t2);
    return x(this, b, 5), x(this, g, T(this, A, ae).call(this, this.size)), new Uint8Array(n);
  }
};
g = /* @__PURE__ */ new WeakMap(), b = /* @__PURE__ */ new WeakMap(), P2 = /* @__PURE__ */ new WeakMap(), oe = /* @__PURE__ */ new WeakMap(), O = /* @__PURE__ */ new WeakMap(), A = /* @__PURE__ */ new WeakSet(), ae = function(t2) {
  return new DataView(new ArrayBuffer(t2));
}, N = function(t2) {
  if (h(this, g).byteLength - h(this, b) < t2) {
    let s2 = h(this, g).buffer, i = s2.byteLength + (s2.byteLength >> 1) + t2;
    x(this, g, T(this, A, ae).call(this, i)), new Uint8Array(h(this, g).buffer).set(new Uint8Array(s2));
  }
}, Ke = function(t2) {
  if (t2) {
    h(this, g).setUint8(h(this, O), t2);
    let n = h(this, b) - (h(this, O) + 1);
    h(this, g).setInt32(h(this, O) + 1, n, h(this, P2));
  }
  return h(this, g).buffer.slice(t2 ? 0 : 5, h(this, b));
};
var m = new U2();
var wn = (e) => {
  m.addInt16(3).addInt16(0);
  for (let s2 of Object.keys(e)) m.addCString(s2).addCString(e[s2]);
  m.addCString("client_encoding").addCString("UTF8");
  let t2 = m.addCString("").flush(), n = t2.byteLength + 4;
  return new U2().addInt32(n).add(t2).flush();
};
var An = () => {
  let e = new DataView(new ArrayBuffer(8));
  return e.setInt32(0, 8, false), e.setInt32(4, 80877103, false), new Uint8Array(e.buffer);
};
var Sn = (e) => m.addCString(e).flush(112);
var Bn = (e, t2) => (m.addCString(e).addInt32(L3(t2)).addString(t2), m.flush(112));
var Dn = (e) => m.addString(e).flush(112);
var In = (e) => m.addCString(e).flush(81);
var Mn = [];
var xn = (e) => {
  let t2 = e.name ?? "";
  t2.length > 63 && (console.error("Warning! Postgres only supports 63 characters for query names."), console.error("You supplied %s (%s)", t2, t2.length), console.error("This can cause conflicts and silent errors executing queries"));
  let n = m.addCString(t2).addCString(e.text).addInt16(e.types?.length ?? 0);
  return e.types?.forEach((s2) => n.addInt32(s2)), m.flush(80);
};
var k = new U2();
var Rn = (e, t2) => {
  for (let n = 0; n < e.length; n++) {
    let s2 = t2 ? t2(e[n], n) : e[n];
    if (s2 === null) m.addInt16(0), k.addInt32(-1);
    else if (s2 instanceof ArrayBuffer || ArrayBuffer.isView(s2)) {
      let i = ArrayBuffer.isView(s2) ? s2.buffer.slice(s2.byteOffset, s2.byteOffset + s2.byteLength) : s2;
      m.addInt16(1), k.addInt32(i.byteLength), k.add(i);
    } else m.addInt16(0), k.addInt32(L3(s2)), k.addString(s2);
  }
};
var En = (e = {}) => {
  let t2 = e.portal ?? "", n = e.statement ?? "", s2 = e.binary ?? false, i = e.values ?? Mn, a = i.length;
  return m.addCString(t2).addCString(n), m.addUint16(a), Rn(i, e.valueMapper), m.addUint16(a), m.add(k.flush()), m.addInt16(s2 ? 1 : 0), m.flush(66);
};
var Cn = new Uint8Array([69, 0, 0, 0, 9, 0, 0, 0, 0, 0]);
var Tn = (e) => {
  if (!e || !e.portal && !e.rows) return Cn;
  let t2 = e.portal ?? "", n = e.rows ?? 0, s2 = L3(t2), i = 4 + s2 + 1 + 4, a = new DataView(new ArrayBuffer(1 + i));
  return a.setUint8(0, 69), a.setInt32(1, i, false), new TextEncoder().encodeInto(t2, new Uint8Array(a.buffer, 5)), a.setUint8(s2 + 5, 0), a.setUint32(a.byteLength - 4, n, false), new Uint8Array(a.buffer);
};
var Nn = (e, t2) => {
  let n = new DataView(new ArrayBuffer(16));
  return n.setInt32(0, 16, false), n.setInt16(4, 1234, false), n.setInt16(6, 5678, false), n.setInt32(8, e, false), n.setInt32(12, t2, false), new Uint8Array(n.buffer);
};
var Se = (e, t2) => {
  let n = new U2();
  return n.addCString(t2), n.flush(e);
};
var Pn = m.addCString("P").flush(68);
var Un = m.addCString("S").flush(68);
var Ln = (e) => e.name ? Se(68, `${e.type}${e.name ?? ""}`) : e.type === "P" ? Pn : Un;
var On = (e) => {
  let t2 = `${e.type}${e.name ?? ""}`;
  return Se(67, t2);
};
var kn = (e) => m.add(e).flush(100);
var Vn = (e) => Se(102, e);
var ue = (e) => new Uint8Array([e, 0, 0, 0, 4]);
var Fn = ue(72);
var Gn = ue(83);
var Qn = ue(88);
var _n = ue(99);
var Je = { startup: wn, password: Sn, requestSsl: An, sendSASLInitialResponseMessage: Bn, sendSCRAMClientFinalMessage: Dn, query: In, parse: xn, bind: En, execute: Tn, describe: Ln, close: On, flush: () => Fn, sync: () => Gn, end: () => Qn, copyData: kn, copyDone: () => _n, copyFail: Vn, cancel: Nn };
var Te = {};
F(Te, { AuthenticationCleartextPassword: () => Q, AuthenticationMD5Password: () => _, AuthenticationOk: () => G, AuthenticationSASL: () => v, AuthenticationSASLContinue: () => H, AuthenticationSASLFinal: () => z, BackendKeyDataMessage: () => $, CommandCompleteMessage: () => ee, CopyDataMessage: () => q, CopyResponse: () => Y, DataRowMessage: () => te, DatabaseError: () => V, Field: () => j, NoticeMessage: () => ne, NotificationResponseMessage: () => X, ParameterDescriptionMessage: () => K, ParameterStatusMessage: () => J, ReadyForQueryMessage: () => Z, RowDescriptionMessage: () => W, bindComplete: () => De, closeComplete: () => Ie, copyDone: () => Ce, emptyQuery: () => Ee, noData: () => Me, parseComplete: () => Be, portalSuspended: () => xe, replicationStart: () => Re });
u();
var Be = { name: "parseComplete", length: 5 };
var De = { name: "bindComplete", length: 5 };
var Ie = { name: "closeComplete", length: 5 };
var Me = { name: "noData", length: 5 };
var xe = { name: "portalSuspended", length: 5 };
var Re = { name: "replicationStart", length: 4 };
var Ee = { name: "emptyQuery", length: 4 };
var Ce = { name: "copyDone", length: 4 };
var G = class {
  constructor(t2) {
    this.length = t2;
    this.name = "authenticationOk";
  }
};
var Q = class {
  constructor(t2) {
    this.length = t2;
    this.name = "authenticationCleartextPassword";
  }
};
var _ = class {
  constructor(t2, n) {
    this.length = t2;
    this.salt = n;
    this.name = "authenticationMD5Password";
  }
};
var v = class {
  constructor(t2, n) {
    this.length = t2;
    this.mechanisms = n;
    this.name = "authenticationSASL";
  }
};
var H = class {
  constructor(t2, n) {
    this.length = t2;
    this.data = n;
    this.name = "authenticationSASLContinue";
  }
};
var z = class {
  constructor(t2, n) {
    this.length = t2;
    this.data = n;
    this.name = "authenticationSASLFinal";
  }
};
var V = class extends Error {
  constructor(n, s2, i) {
    super(n);
    this.length = s2;
    this.name = i;
  }
};
var q = class {
  constructor(t2, n) {
    this.length = t2;
    this.chunk = n;
    this.name = "copyData";
  }
};
var Y = class {
  constructor(t2, n, s2, i) {
    this.length = t2;
    this.name = n;
    this.binary = s2;
    this.columnTypes = new Array(i);
  }
};
var j = class {
  constructor(t2, n, s2, i, a, u3, f) {
    this.name = t2;
    this.tableID = n;
    this.columnID = s2;
    this.dataTypeID = i;
    this.dataTypeSize = a;
    this.dataTypeModifier = u3;
    this.format = f;
  }
};
var W = class {
  constructor(t2, n) {
    this.length = t2;
    this.fieldCount = n;
    this.name = "rowDescription";
    this.fields = new Array(this.fieldCount);
  }
};
var K = class {
  constructor(t2, n) {
    this.length = t2;
    this.parameterCount = n;
    this.name = "parameterDescription";
    this.dataTypeIDs = new Array(this.parameterCount);
  }
};
var J = class {
  constructor(t2, n, s2) {
    this.length = t2;
    this.parameterName = n;
    this.parameterValue = s2;
    this.name = "parameterStatus";
  }
};
var $ = class {
  constructor(t2, n, s2) {
    this.length = t2;
    this.processID = n;
    this.secretKey = s2;
    this.name = "backendKeyData";
  }
};
var X = class {
  constructor(t2, n, s2, i) {
    this.length = t2;
    this.processId = n;
    this.channel = s2;
    this.payload = i;
    this.name = "notification";
  }
};
var Z = class {
  constructor(t2, n) {
    this.length = t2;
    this.status = n;
    this.name = "readyForQuery";
  }
};
var ee = class {
  constructor(t2, n) {
    this.length = t2;
    this.text = n;
    this.name = "commandComplete";
  }
};
var te = class {
  constructor(t2, n) {
    this.length = t2;
    this.fields = n;
    this.name = "dataRow";
    this.fieldCount = n.length;
  }
};
var ne = class {
  constructor(t2, n) {
    this.length = t2;
    this.message = n;
    this.name = "notice";
  }
};
var zn = {};
F(zn, { Parser: () => de, messages: () => Te, serialize: () => Je });
u();
u();
u();
var Ne = { text: 0, binary: 1 };
u();
var vn = new ArrayBuffer(0);
var M;
var w2;
var le;
var pe;
var F2;
var ce = class {
  constructor(t2 = 0) {
    R(this, M, new DataView(vn));
    R(this, w2);
    R(this, le, "utf-8");
    R(this, pe, new TextDecoder(h(this, le), { ignoreBOM: true }));
    R(this, F2, false);
    x(this, w2, t2);
  }
  setBuffer(t2, n) {
    x(this, w2, t2), x(this, M, new DataView(n));
  }
  int16() {
    let t2 = h(this, M).getInt16(h(this, w2), h(this, F2));
    return x(this, w2, h(this, w2) + 2), t2;
  }
  uint16() {
    let t2 = h(this, M).getUint16(h(this, w2), h(this, F2));
    return x(this, w2, h(this, w2) + 2), t2;
  }
  byte() {
    let t2 = h(this, M).getUint8(h(this, w2));
    return U(this, w2)._++, t2;
  }
  int32() {
    let t2 = h(this, M).getInt32(h(this, w2), h(this, F2));
    return x(this, w2, h(this, w2) + 4), t2;
  }
  string(t2) {
    return h(this, pe).decode(this.bytes(t2));
  }
  cstring() {
    let t2 = h(this, w2), n = t2;
    for (; h(this, M).getUint8(n++) !== 0; ) ;
    let s2 = this.string(n - t2 - 1);
    return x(this, w2, n), s2;
  }
  bytes(t2) {
    let n = h(this, M).buffer.slice(h(this, w2), h(this, w2) + t2);
    return x(this, w2, h(this, w2) + t2), new Uint8Array(n);
  }
};
M = /* @__PURE__ */ new WeakMap(), w2 = /* @__PURE__ */ new WeakMap(), le = /* @__PURE__ */ new WeakMap(), pe = /* @__PURE__ */ new WeakMap(), F2 = /* @__PURE__ */ new WeakMap();
var Pe = 1;
var Hn = 4;
var $e = Pe + Hn;
var Xe = new ArrayBuffer(0);
var S;
var B;
var D;
var o;
var c;
var Ue2;
var Ze;
var et;
var tt;
var nt;
var rt;
var st;
var it;
var Le;
var at;
var ot;
var ut;
var ct;
var lt;
var pt2;
var dt;
var ft;
var Oe;
var de = class {
  constructor() {
    R(this, c);
    R(this, S, new DataView(Xe));
    R(this, B, 0);
    R(this, D, 0);
    R(this, o, new ce());
  }
  parse(t2, n) {
    T(this, c, Ze).call(this, ArrayBuffer.isView(t2) ? t2.buffer.slice(t2.byteOffset, t2.byteOffset + t2.byteLength) : t2);
    let s2 = h(this, D) + h(this, B), i = h(this, D);
    for (; i + $e <= s2; ) {
      let a = h(this, S).getUint8(i), u3 = h(this, S).getUint32(i + Pe, false), f = Pe + u3;
      if (f + i <= s2 && u3 > 0) {
        let p2;
        try {
          p2 = T(this, c, et).call(this, i + $e, a, u3, h(this, S).buffer);
        } catch (C) {
          throw T(this, c, Ue2).call(this), C;
        }
        n(p2), i += f;
      } else break;
    }
    i === s2 ? T(this, c, Ue2).call(this) : (x(this, B, s2 - i), x(this, D, i));
  }
};
S = /* @__PURE__ */ new WeakMap(), B = /* @__PURE__ */ new WeakMap(), D = /* @__PURE__ */ new WeakMap(), o = /* @__PURE__ */ new WeakMap(), c = /* @__PURE__ */ new WeakSet(), Ue2 = function() {
  x(this, S, new DataView(Xe)), x(this, B, 0), x(this, D, 0);
}, Ze = function(t2) {
  if (h(this, B) > 0) {
    let n = h(this, B) + t2.byteLength;
    if (n + h(this, D) > h(this, S).byteLength) {
      let i;
      if (n <= h(this, S).byteLength && h(this, D) >= h(this, B)) i = h(this, S).buffer;
      else {
        let a = h(this, S).byteLength * 2;
        for (; n >= a; ) a *= 2;
        i = new ArrayBuffer(a);
      }
      new Uint8Array(i).set(new Uint8Array(h(this, S).buffer, h(this, D), h(this, B))), x(this, S, new DataView(i)), x(this, D, 0);
    }
    new Uint8Array(h(this, S).buffer).set(new Uint8Array(t2), h(this, D) + h(this, B)), x(this, B, n);
  } else x(this, S, new DataView(t2)), x(this, D, 0), x(this, B, t2.byteLength);
}, et = function(t2, n, s2, i) {
  switch (n) {
    case 50:
      return De;
    case 49:
      return Be;
    case 51:
      return Ie;
    case 110:
      return Me;
    case 115:
      return xe;
    case 99:
      return Ce;
    case 87:
      return Re;
    case 73:
      return Ee;
    case 68:
      return T(this, c, lt).call(this, t2, s2, i);
    case 67:
      return T(this, c, nt).call(this, t2, s2, i);
    case 90:
      return T(this, c, tt).call(this, t2, s2, i);
    case 65:
      return T(this, c, at).call(this, t2, s2, i);
    case 82:
      return T(this, c, ft).call(this, t2, s2, i);
    case 83:
      return T(this, c, pt2).call(this, t2, s2, i);
    case 75:
      return T(this, c, dt).call(this, t2, s2, i);
    case 69:
      return T(this, c, Oe).call(this, t2, s2, i, "error");
    case 78:
      return T(this, c, Oe).call(this, t2, s2, i, "notice");
    case 84:
      return T(this, c, ot).call(this, t2, s2, i);
    case 116:
      return T(this, c, ct).call(this, t2, s2, i);
    case 71:
      return T(this, c, st).call(this, t2, s2, i);
    case 72:
      return T(this, c, it).call(this, t2, s2, i);
    case 100:
      return T(this, c, rt).call(this, t2, s2, i);
    default:
      return new V("received invalid response: " + n.toString(16), s2, "error");
  }
}, tt = function(t2, n, s2) {
  h(this, o).setBuffer(t2, s2);
  let i = h(this, o).string(1);
  return new Z(n, i);
}, nt = function(t2, n, s2) {
  h(this, o).setBuffer(t2, s2);
  let i = h(this, o).cstring();
  return new ee(n, i);
}, rt = function(t2, n, s2) {
  let i = s2.slice(t2, t2 + (n - 4));
  return new q(n, new Uint8Array(i));
}, st = function(t2, n, s2) {
  return T(this, c, Le).call(this, t2, n, s2, "copyInResponse");
}, it = function(t2, n, s2) {
  return T(this, c, Le).call(this, t2, n, s2, "copyOutResponse");
}, Le = function(t2, n, s2, i) {
  h(this, o).setBuffer(t2, s2);
  let a = h(this, o).byte() !== 0, u3 = h(this, o).int16(), f = new Y(n, i, a, u3);
  for (let p2 = 0; p2 < u3; p2++) f.columnTypes[p2] = h(this, o).int16();
  return f;
}, at = function(t2, n, s2) {
  h(this, o).setBuffer(t2, s2);
  let i = h(this, o).int32(), a = h(this, o).cstring(), u3 = h(this, o).cstring();
  return new X(n, i, a, u3);
}, ot = function(t2, n, s2) {
  h(this, o).setBuffer(t2, s2);
  let i = h(this, o).int16(), a = new W(n, i);
  for (let u3 = 0; u3 < i; u3++) a.fields[u3] = T(this, c, ut).call(this);
  return a;
}, ut = function() {
  let t2 = h(this, o).cstring(), n = h(this, o).int32(), s2 = h(this, o).int16(), i = h(this, o).int32(), a = h(this, o).int16(), u3 = h(this, o).int32(), f = h(this, o).int16() === 0 ? Ne.text : Ne.binary;
  return new j(t2, n, s2, i, a, u3, f);
}, ct = function(t2, n, s2) {
  h(this, o).setBuffer(t2, s2);
  let i = h(this, o).uint16(), a = new K(n, i);
  for (let u3 = 0; u3 < i; u3++) a.dataTypeIDs[u3] = h(this, o).int32();
  return a;
}, lt = function(t2, n, s2) {
  h(this, o).setBuffer(t2, s2);
  let i = h(this, o).int16(), a = new Array(i);
  for (let u3 = 0; u3 < i; u3++) {
    let f = h(this, o).int32();
    a[u3] = f === -1 ? null : h(this, o).string(f);
  }
  return new te(n, a);
}, pt2 = function(t2, n, s2) {
  h(this, o).setBuffer(t2, s2);
  let i = h(this, o).cstring(), a = h(this, o).cstring();
  return new J(n, i, a);
}, dt = function(t2, n, s2) {
  h(this, o).setBuffer(t2, s2);
  let i = h(this, o).int32(), a = h(this, o).int32();
  return new $(n, i, a);
}, ft = function(t2, n, s2) {
  h(this, o).setBuffer(t2, s2);
  let i = h(this, o).int32();
  switch (i) {
    case 0:
      return new G(n);
    case 3:
      return new Q(n);
    case 5:
      return new _(n, h(this, o).bytes(4));
    case 10: {
      let a = [];
      for (; ; ) {
        let u3 = h(this, o).cstring();
        if (u3.length === 0) return new v(n, a);
        a.push(u3);
      }
    }
    case 11:
      return new H(n, h(this, o).string(n - 8));
    case 12:
      return new z(n, h(this, o).string(n - 8));
    default:
      throw new Error("Unknown authenticationOk message type " + i);
  }
}, Oe = function(t2, n, s2, i) {
  h(this, o).setBuffer(t2, s2);
  let a = {}, u3 = h(this, o).string(1);
  for (; u3 !== "\0"; ) a[u3] = h(this, o).cstring(), u3 = h(this, o).string(1);
  let f = a.M, p2 = i === "notice" ? new ne(n, f) : new V(f, n, i);
  return p2.severity = a.S, p2.code = a.C, p2.detail = a.D, p2.hint = a.H, p2.position = a.P, p2.internalPosition = a.p, p2.internalQuery = a.q, p2.where = a.W, p2.schema = a.s, p2.table = a.t, p2.column = a.c, p2.dataType = a.d, p2.constraint = a.n, p2.file = a.F, p2.line = a.L, p2.routine = a.R, p2;
};

// node_modules/@electric-sql/pglite/dist/chunk-M6BQQ6KB.js
u();
async function v2(s2, e, r, n) {
  if (!r || r.length === 0) return e;
  n = n ?? s2;
  let t2 = [];
  try {
    await s2.execProtocol(Je.parse({ text: e }), { syncToFs: false }), t2.push(...(await s2.execProtocol(Je.describe({ type: "S" }), { syncToFs: false })).messages);
  } finally {
    t2.push(...(await s2.execProtocol(Je.sync(), { syncToFs: false })).messages);
  }
  let a = bn(t2), i = e.replace(/\$([0-9]+)/g, (d, l) => "%" + l + "$L");
  return (await n.query(`SELECT format($1, ${r.map((d, l) => `$${l + 2}`).join(", ")}) as query`, [i, ...r], { paramTypes: [be, ...a] })).rows[0].query;
}

// node_modules/@electric-sql/pglite/dist/chunk-TOAXALXS.js
u();
var o2 = { part: "part", container: "container" };
function s(t2, r, ...e) {
  let a = t2.length - 1, p2 = e.length - 1;
  if (p2 !== -1) {
    if (p2 === 0) {
      t2[a] = t2[a] + e[0] + r;
      return;
    }
    t2[a] = t2[a] + e[0], t2.push(...e.slice(1, p2)), t2.push(e[p2] + r);
  }
}
function y(t2, ...r) {
  let e = [t2[0]];
  e.raw = [t2.raw[0]];
  let a = [];
  for (let p2 = 0; p2 < r.length; p2++) {
    let n = r[p2], i = p2 + 1;
    if (n?._templateType === o2.part) {
      s(e, t2[i], n.str), s(e.raw, t2.raw[i], n.str);
      continue;
    }
    if (n?._templateType === o2.container) {
      s(e, t2[i], ...n.strings), s(e.raw, t2.raw[i], ...n.strings.raw), a.push(...n.values);
      continue;
    }
    e.push(t2[i]), e.raw.push(t2.raw[i]), a.push(n);
  }
  return { _templateType: "container", strings: e, values: a };
}
function g2(t2, ...r) {
  let { strings: e, values: a } = y(t2, ...r);
  return { query: [e[0], ...a.flatMap((p2, n) => [`$${n + 1}`, e[n + 1]])].join(""), params: a };
}

// node_modules/@electric-sql/pglite/dist/chunk-3LNCYGQA.js
u();
var x2 = class extends V {
  constructor() {
    super("Transaction was rolled back instead of committed", 0, "error"), this.severity = "ERROR", this.code = "25P02";
  }
};
function P3(h3) {
  let s2 = h3.e;
  return s2.query = h3.query, s2.params = h3.params, s2.queryOptions = h3.options, s2;
}
u();
var T2;
var p;
var t;
var u2;
var R3;
var m2;
var F3;
var D2;
var z2 = class {
  constructor() {
    R(this, t);
    this.serializers = { ...un };
    this.parsers = { ...on };
    R(this, T2, false);
    R(this, p, false);
  }
  async _initArrayTypes({ force: s2 = false } = {}) {
    if (h(this, T2) && !s2) return;
    x(this, T2, true);
    let e = await this.query(`
      SELECT b.oid, b.typarray
      FROM pg_catalog.pg_type a
      LEFT JOIN pg_catalog.pg_type b ON b.oid = a.typelem
      WHERE a.typcategory = 'A'
      GROUP BY b.oid, b.typarray
      ORDER BY b.oid
    `);
    for (let r of e.rows) this.serializers[r.typarray] = (c2) => je(c2, this.serializers[r.oid], r.typarray), this.parsers[r.typarray] = (c2) => mn(c2, this.parsers[r.oid], r.typarray);
  }
  async refreshArrayTypes() {
    await this._initArrayTypes({ force: true });
  }
  async query(s2, e, r) {
    return await this._checkReady(), await this._runExclusiveTransaction(async () => await T(this, t, R3).call(this, s2, e, r));
  }
  async sql(s2, ...e) {
    let { query: r, params: c2 } = g2(s2, ...e);
    return await this.query(r, c2);
  }
  async exec(s2, e) {
    return await this._checkReady(), await this._runExclusiveTransaction(async () => await T(this, t, m2).call(this, s2, e));
  }
  async describeQuery(s2, e) {
    return await this._checkReady(), await this._runExclusiveTransaction(() => this._runExclusiveQuery(() => T(this, t, F3).call(this, s2, e)));
  }
  async transaction(s2) {
    return await this._checkReady(), await this._runExclusiveTransaction(async () => {
      await T(this, t, m2).call(this, "BEGIN"), x(this, p, true);
      let e = false, r = () => {
        if (e) throw new Error("Transaction is closed");
      }, c2 = { query: async (i, n, y2) => (r(), await T(this, t, R3).call(this, i, n, y2)), sql: async (i, ...n) => {
        r();
        let { query: y2, params: o3 } = g2(i, ...n);
        return await T(this, t, R3).call(this, y2, o3);
      }, exec: async (i, n) => (r(), await T(this, t, m2).call(this, i, n)), rollback: async () => {
        r(), e = true, await T(this, t, m2).call(this, "ROLLBACK");
      }, listen: async (i, n) => (r(), await this.listen(i, n, c2)), get closed() {
        return e;
      } };
      try {
        let i = await s2(c2);
        if (!e) {
          e = true;
          let [n] = await T(this, t, m2).call(this, "COMMIT");
          if (n.command === "ROLLBACK") throw P3({ e: new x2(), query: "COMMIT", params: void 0, options: void 0 });
        }
        return x(this, p, false), i;
      } catch (i) {
        throw e || (e = true, await T(this, t, m2).call(this, "ROLLBACK")), x(this, p, false), i;
      }
    });
  }
  async runExclusive(s2) {
    return await this._runExclusiveQuery(s2);
  }
};
T2 = /* @__PURE__ */ new WeakMap(), p = /* @__PURE__ */ new WeakMap(), t = /* @__PURE__ */ new WeakSet(), u2 = async function(s2, e = {}) {
  return await this.execProtocolStream(s2, { ...e, syncToFs: false });
}, R3 = async function(s2, e = [], r) {
  return await this._runExclusiveQuery(async () => {
    T(this, t, D2).call(this, "runQuery", s2, e, r), await this._handleBlob(r?.blob);
    let c2 = [];
    try {
      let n = await T(this, t, u2).call(this, Je.parse({ text: s2, types: r?.paramTypes }), r), y2 = bn(await T(this, t, u2).call(this, Je.describe({ type: "S" }), r)), o3 = e.map((b2, M2) => {
        let Q3 = y2[M2];
        if (b2 == null) return null;
        let v3 = r?.serializers?.[Q3] ?? this.serializers[Q3];
        return v3 ? v3(b2) : b2.toString();
      });
      c2 = [...n, ...await T(this, t, u2).call(this, Je.bind({ values: o3 }), r), ...await T(this, t, u2).call(this, Je.describe({ type: "P" }), r), ...await T(this, t, u2).call(this, Je.execute({}), r)];
    } catch (n) {
      throw n instanceof V ? P3({ e: n, options: r, params: e, query: s2 }) : n;
    } finally {
      c2.push(...await T(this, t, u2).call(this, Je.sync(), r));
    }
    await this._cleanupBlob(), h(this, p) || await this.syncToFs();
    let i = await this._getWrittenBlob();
    return hn(c2, this.parsers, r, i)[0];
  });
}, m2 = async function(s2, e) {
  return await this._runExclusiveQuery(async () => {
    T(this, t, D2).call(this, "runExec", s2, e), await this._handleBlob(e?.blob);
    let r = [];
    try {
      r = await T(this, t, u2).call(this, Je.query(s2), e);
    } catch (i) {
      throw i instanceof V ? P3({ e: i, options: e, params: void 0, query: s2 }) : i;
    } finally {
      r.push(...await T(this, t, u2).call(this, Je.sync(), e));
    }
    this._cleanupBlob(), h(this, p) || await this.syncToFs();
    let c2 = await this._getWrittenBlob();
    return hn(r, this.parsers, e, c2);
  });
}, F3 = async function(s2, e) {
  let r = [];
  try {
    await T(this, t, u2).call(this, Je.parse({ text: s2, types: e?.paramTypes }), e), r = await T(this, t, u2).call(this, Je.describe({ type: "S" }), e);
  } catch (o3) {
    throw o3 instanceof V ? P3({ e: o3, options: e, params: void 0, query: s2 }) : o3;
  } finally {
    r.push(...await T(this, t, u2).call(this, Je.sync(), e));
  }
  let c2 = r.find((o3) => o3.name === "parameterDescription"), i = r.find((o3) => o3.name === "rowDescription"), n = c2?.dataTypeIDs.map((o3) => ({ dataTypeID: o3, serializer: this.serializers[o3] })) ?? [], y2 = i?.fields.map((o3) => ({ name: o3.name, dataTypeID: o3.dataTypeID, parser: this.parsers[o3.dataTypeID] })) ?? [];
  return { queryParams: n, resultFields: y2 };
}, D2 = function(...s2) {
  this.debug > 0 && console.log(...s2);
};

// node_modules/@electric-sql/pglite/dist/chunk-CN4FP43F.js
u();
var st2 = new Error("timeout while waiting for mutex to become available");
var dt2 = new Error("mutex already locked");
var rt2 = new Error("request for lock canceled");
var nt2 = function(e, t2, _2, r) {
  function n(a) {
    return a instanceof _2 ? a : new _2(function(i) {
      i(a);
    });
  }
  return new (_2 || (_2 = Promise))(function(a, i) {
    function l(c2) {
      try {
        s2(r.next(c2));
      } catch (p2) {
        i(p2);
      }
    }
    function o3(c2) {
      try {
        s2(r.throw(c2));
      } catch (p2) {
        i(p2);
      }
    }
    function s2(c2) {
      c2.done ? a(c2.value) : n(c2.value).then(l, o3);
    }
    s2((r = r.apply(e, t2 || [])).next());
  });
};
var Te2 = class {
  constructor(t2, _2 = rt2) {
    this._value = t2, this._cancelError = _2, this._weightedQueues = [], this._weightedWaiters = [];
  }
  acquire(t2 = 1) {
    if (t2 <= 0) throw new Error(`invalid weight ${t2}: must be positive`);
    return new Promise((_2, r) => {
      this._weightedQueues[t2 - 1] || (this._weightedQueues[t2 - 1] = []), this._weightedQueues[t2 - 1].push({ resolve: _2, reject: r }), this._dispatch();
    });
  }
  runExclusive(t2, _2 = 1) {
    return nt2(this, void 0, void 0, function* () {
      let [r, n] = yield this.acquire(_2);
      try {
        return yield t2(r);
      } finally {
        n();
      }
    });
  }
  waitForUnlock(t2 = 1) {
    if (t2 <= 0) throw new Error(`invalid weight ${t2}: must be positive`);
    return new Promise((_2) => {
      this._weightedWaiters[t2 - 1] || (this._weightedWaiters[t2 - 1] = []), this._weightedWaiters[t2 - 1].push(_2), this._dispatch();
    });
  }
  isLocked() {
    return this._value <= 0;
  }
  getValue() {
    return this._value;
  }
  setValue(t2) {
    this._value = t2, this._dispatch();
  }
  release(t2 = 1) {
    if (t2 <= 0) throw new Error(`invalid weight ${t2}: must be positive`);
    this._value += t2, this._dispatch();
  }
  cancel() {
    this._weightedQueues.forEach((t2) => t2.forEach((_2) => _2.reject(this._cancelError))), this._weightedQueues = [];
  }
  _dispatch() {
    var t2;
    for (let _2 = this._value; _2 > 0; _2--) {
      let r = (t2 = this._weightedQueues[_2 - 1]) === null || t2 === void 0 ? void 0 : t2.shift();
      if (!r) continue;
      let n = this._value, a = _2;
      this._value -= _2, _2 = this._value + 1, r.resolve([n, this._newReleaser(a)]);
    }
    this._drainUnlockWaiters();
  }
  _newReleaser(t2) {
    let _2 = false;
    return () => {
      _2 || (_2 = true, this.release(t2));
    };
  }
  _drainUnlockWaiters() {
    for (let t2 = this._value; t2 > 0; t2--) this._weightedWaiters[t2 - 1] && (this._weightedWaiters[t2 - 1].forEach((_2) => _2()), this._weightedWaiters[t2 - 1] = []);
  }
};
var at2 = function(e, t2, _2, r) {
  function n(a) {
    return a instanceof _2 ? a : new _2(function(i) {
      i(a);
    });
  }
  return new (_2 || (_2 = Promise))(function(a, i) {
    function l(c2) {
      try {
        s2(r.next(c2));
      } catch (p2) {
        i(p2);
      }
    }
    function o3(c2) {
      try {
        s2(r.throw(c2));
      } catch (p2) {
        i(p2);
      }
    }
    function s2(c2) {
      c2.done ? a(c2.value) : n(c2.value).then(l, o3);
    }
    s2((r = r.apply(e, t2 || [])).next());
  });
};
var V2 = class {
  constructor(t2) {
    this._semaphore = new Te2(1, t2);
  }
  acquire() {
    return at2(this, void 0, void 0, function* () {
      let [, t2] = yield this._semaphore.acquire();
      return t2;
    });
  }
  runExclusive(t2) {
    return this._semaphore.runExclusive(() => t2());
  }
  isLocked() {
    return this._semaphore.isLocked();
  }
  waitForUnlock() {
    return this._semaphore.waitForUnlock();
  }
  release() {
    this._semaphore.isLocked() && this._semaphore.release();
  }
  cancel() {
    return this._semaphore.cancel();
  }
};
u();
var Me2 = class extends Ue {
  async init(t2, _2) {
    return this.pg = t2, { emscriptenOpts: { ..._2, preRun: [..._2.preRun || [], (n) => {
      let a = n.IDBFS;
      n.FS.mkdirTree(`${R2}/${this.dataDir}`);
      let i = n.FS.doTruncate;
      typeof i == "function" && (n.FS.doTruncate = (l, o3, s2) => {
        i.call(n.FS, l, o3, s2), o3.mtime = o3.ctime = Date.now();
      }), n.FS.mount(a, {}, `${R2}/${this.dataDir}`), n.FS.symlink(`${R2}/${this.dataDir}`, L2);
    }] } };
  }
  initialSyncFs() {
    return new Promise((t2, _2) => {
      this.pg.Module.FS.syncfs(true, (r) => {
        r ? _2(r) : t2();
      });
    });
  }
  syncToFs(t2) {
    return new Promise((_2, r) => {
      this.pg.Module.FS.syncfs(false, (n) => {
        n ? r(n) : _2();
      });
    });
  }
  async closeFs() {
    let t2 = this.pg.Module.IDBFS.dbs[this.dataDir];
    t2 && t2.close(), this.pg.Module.FS.quit();
  }
};
u();
var re = class extends Ue {
  async closeFs() {
    this.pg.Module.FS.quit();
  }
};
u();
u();
var Be2 = L(Ae(), 1);
async function Pe2(e) {
  if (w.IN_NODE) {
    let t2 = await import("./fs-YJIIE2KE.js"), _2 = await import("./zlib-GTAZBQUO.js"), { Writable: r } = await import("./stream-Y7HURWYK.js"), { pipeline: n } = await import("./promises-DXRCOWEL.js");
    if (!t2.existsSync(e)) throw new Error(`Extension bundle not found: ${e}`);
    let a = _2.createGunzip(), i = [];
    return await n(t2.createReadStream(e), a, new r({ write(l, o3, s2) {
      i.push(l), s2();
    } })), new Blob(i);
  } else {
    let t2 = await fetch(e.toString());
    if (!t2.ok || !t2.body) return null;
    if (t2.headers.get("Content-Encoding") === "gzip") return t2.blob();
    {
      let _2 = new DecompressionStream("gzip");
      return new Response(t2.body.pipeThrough(_2)).blob();
    }
  }
}
async function Ge2(e, t2) {
  for (let _2 in e.pg_extensions) {
    let r;
    try {
      r = await e.pg_extensions[_2];
    } catch (n) {
      console.error("Failed to fetch extension:", _2, n);
      continue;
    }
    if (r) {
      let n = new Uint8Array(await r.arrayBuffer());
      await it2(e, _2, n, t2);
    } else console.error("Could not get binary data for extension:", _2);
  }
}
function it2(e, t2, _2, r) {
  let n = new Promise((i) => i());
  return Be2.default.untar(_2).sort((i, l) => i.name > l.name ? 1 : i.name < l.name ? -1 : 0).forEach((i) => {
    if (i.name.endsWith("/")) {
      let l = `${e.WASM_PREFIX}/${i.name}`;
      e.FS.mkdirTree(l);
    } else if (!i.name.startsWith(".")) {
      let l = e.WASM_PREFIX + "/" + i.name;
      if (i.name.endsWith(".so")) {
        r(`pgfs:ext preloading ${l}`);
        let o3 = i.name.split("/").pop(), s2 = lt2(l);
        n = n.then(() => new Promise((c2, p2) => {
          let d = (...f) => {
            r("pgfs:ext OK", l, f), c2();
          }, u3 = (...f) => {
            r("pgfs:ext FAIL", l, f), ce2(e.FS, l, i.data), c2();
          };
          e.FS.createPreloadedFile(s2, o3, i.data, true, true, d, u3, false);
        }));
      } else ce2(e.FS, l, i.data);
    }
  }), n;
}
function ce2(e, t2, _2, r) {
  try {
    let n = t2.substring(0, t2.lastIndexOf("/"));
    e.mkdirTree(n), e.writeFile(t2, _2), r && e.chmod(t2, r);
  } catch (n) {
    throw console.error(`Error writing file ${t2}`, n), n;
  }
}
function lt2(e) {
  let t2 = e.lastIndexOf("/");
  return t2 > 0 ? e.slice(0, t2) : e;
}
u();
function Ue3(e) {
  let t2;
  if (e?.startsWith("file://")) {
    if (e = e.slice(7), !e) throw new Error("Invalid dataDir, must be a valid path");
    t2 = "nodefs";
  } else e?.startsWith("idb://") ? (e = e.slice(6), t2 = "idbfs") : e?.startsWith("opfs-ahp://") ? (e = e.slice(11), t2 = "opfs-ahp") : e?.startsWith("memfs2opfs://") ? (e = e.slice(13), t2 = "memfs2opfs") : !e || e?.startsWith("memory://") ? t2 = "memoryfs" : t2 = "nodefs";
  return { dataDir: e, fsType: t2 };
}
async function He2(e, t2) {
  let _2;
  if (e && t2 === "nodefs") {
    let { NodeFS: r } = await import("./nodefs-GX2QQ3UG.js");
    _2 = new r(e);
  } else if (e && t2 === "idbfs") _2 = new Me2(e);
  else if (e && t2 === "opfs-ahp") {
    let { OpfsAhpFS: r } = await import("./opfs-ahp-IA4D7JUW.js");
    _2 = new r(e);
  } else if (e && t2 === "memfs2opfs") {
    let { Memfs2OpfsFS: r } = await import("./memfs2opfs-XVY6KKVX.js");
    _2 = new r(e);
  } else _2 = new re();
  return _2;
}
u();
u();
async function ot2(moduleArg = {}) {
  var Module = moduleArg, ENVIRONMENT_IS_WEB = !!globalThis.window, ENVIRONMENT_IS_WORKER = !!globalThis.WorkerGlobalScope, ENVIRONMENT_IS_NODE = globalThis.process?.versions?.node && globalThis.process?.type != "renderer";
  if (ENVIRONMENT_IS_NODE) {
    let { createRequire: e } = await import("./node_module-BHBDTERE.js");
    var require = e(import.meta.url);
  }
  Module.expectedDataFileDownloads || (Module.expectedDataFileDownloads = 0), Module.expectedDataFileDownloads++, (() => {
    var e = typeof ENVIRONMENT_IS_PTHREAD < "u" && ENVIRONMENT_IS_PTHREAD, t2 = typeof ENVIRONMENT_IS_WASM_WORKER < "u" && ENVIRONMENT_IS_WASM_WORKER;
    if (!(e || t2)) {
      var _2 = globalThis.process && globalThis.process.versions && globalThis.process.versions.node && globalThis.process.type != "renderer";
      (async function(r) {
        typeof window == "object" ? window.encodeURIComponent(window.location.pathname.substring(0, window.location.pathname.lastIndexOf("/")) + "/") : typeof process > "u" && typeof location < "u" && encodeURIComponent(location.pathname.substring(0, location.pathname.lastIndexOf("/")) + "/");
        var n = Module.locateFile ? Module.locateFile("pglite.data", "") : "pglite.data", a = r.remote_package_size, i, l = Module.getPreloadedPackage && Module.getPreloadedPackage(n, a);
        l || (i = (async function(s2, c2) {
          if (_2) {
            var p2 = require("fs").readFileSync(s2);
            return new Uint8Array(p2).buffer;
          }
          Module.dataFileDownloads || (Module.dataFileDownloads = {});
          try {
            var d = await fetch(s2);
          } catch (v3) {
            throw new Error(`Network Error: ${s2}`, { e: v3 });
          }
          if (!d.ok) throw new Error(`${d.status}: ${d.url}`);
          let u3 = [], f = d.headers, m3 = Number(f.get("Content-Length") || c2), S2 = 0;
          Module.setStatus && Module.setStatus("Downloading data...");
          let b2 = d.body.getReader();
          for (; ; ) {
            var { done: k2, value: P4 } = await b2.read();
            if (k2) break;
            u3.push(P4), S2 += P4.length, Module.dataFileDownloads[s2] = { loaded: S2, total: m3 };
            let v3 = 0, H2 = 0;
            for (let qe2 of Object.values(Module.dataFileDownloads)) v3 += qe2.loaded, H2 += qe2.total;
            Module.setStatus && Module.setStatus(`Downloading data... (${v3}/${H2})`);
          }
          let M2 = new Uint8Array(u3.map((v3) => v3.length).reduce((v3, H2) => v3 + H2, 0)), C = 0;
          for (let v3 of u3) M2.set(v3, C), C += v3.length;
          return M2.buffer;
        })(n, a));
        async function o3(s2) {
          function c2(p2, d) {
            if (!p2) throw new Error(d);
          }
          s2.FS_createPath("/", "home", true, true), s2.FS_createPath("/home", "postgres", true, true), s2.FS_createPath("/", "pglite", true, true), s2.FS_createPath("/pglite", "bin", true, true), s2.FS_createPath("/pglite", "icu", true, true), s2.FS_createPath("/pglite/icu", "icudt76l", true, true), s2.FS_createPath("/pglite/icu/icudt76l", "coll", true, true), s2.FS_createPath("/pglite", "lib", true, true), s2.FS_createPath("/pglite/lib", "postgresql", true, true), s2.FS_createPath("/pglite/lib/postgresql", "pgxs", true, true), s2.FS_createPath("/pglite/lib/postgresql/pgxs", "config", true, true), s2.FS_createPath("/pglite/lib/postgresql/pgxs", "src", true, true), s2.FS_createPath("/pglite/lib/postgresql/pgxs/src", "makefiles", true, true), s2.FS_createPath("/pglite/lib/postgresql/pgxs/src", "test", true, true), s2.FS_createPath("/pglite/lib/postgresql/pgxs/src/test", "isolation", true, true), s2.FS_createPath("/pglite/lib/postgresql/pgxs/src/test", "regress", true, true), s2.FS_createPath("/pglite", "share", true, true), s2.FS_createPath("/pglite/share", "postgresql", true, true), s2.FS_createPath("/pglite/share/postgresql", "extension", true, true), s2.FS_createPath("/pglite/share/postgresql", "timezone", true, true), s2.FS_createPath("/pglite/share/postgresql/timezone", "Africa", true, true), s2.FS_createPath("/pglite/share/postgresql/timezone", "America", true, true), s2.FS_createPath("/pglite/share/postgresql/timezone/America", "Argentina", true, true), s2.FS_createPath("/pglite/share/postgresql/timezone/America", "Indiana", true, true), s2.FS_createPath("/pglite/share/postgresql/timezone/America", "Kentucky", true, true), s2.FS_createPath("/pglite/share/postgresql/timezone/America", "North_Dakota", true, true), s2.FS_createPath("/pglite/share/postgresql/timezone", "Antarctica", true, true), s2.FS_createPath("/pglite/share/postgresql/timezone", "Arctic", true, true), s2.FS_createPath("/pglite/share/postgresql/timezone", "Asia", true, true), s2.FS_createPath("/pglite/share/postgresql/timezone", "Atlantic", true, true), s2.FS_createPath("/pglite/share/postgresql/timezone", "Australia", true, true), s2.FS_createPath("/pglite/share/postgresql/timezone", "Brazil", true, true), s2.FS_createPath("/pglite/share/postgresql/timezone", "Canada", true, true), s2.FS_createPath("/pglite/share/postgresql/timezone", "Chile", true, true), s2.FS_createPath("/pglite/share/postgresql/timezone", "Etc", true, true), s2.FS_createPath("/pglite/share/postgresql/timezone", "Europe", true, true), s2.FS_createPath("/pglite/share/postgresql/timezone", "Indian", true, true), s2.FS_createPath("/pglite/share/postgresql/timezone", "Mexico", true, true), s2.FS_createPath("/pglite/share/postgresql/timezone", "Pacific", true, true), s2.FS_createPath("/pglite/share/postgresql/timezone", "US", true, true), s2.FS_createPath("/pglite/share/postgresql", "timezonesets", true, true), s2.FS_createPath("/pglite/share/postgresql", "tsearch_data", true, true), s2.addRunDependency("datafile_pglite.data"), s2.preloadResults || (s2.preloadResults = {}), s2.preloadResults["pglite.data"] = { fromCache: false }, l || (l = await i), await (async function(p2) {
            c2(p2, "Loading data file failed."), c2(p2.constructor.name === ArrayBuffer.name, "bad input to processPackageData " + p2.constructor.name);
            var d = new Uint8Array(p2);
            for (var u3 of r.files) {
              var f = u3.filename, m3 = d.subarray(u3.start, u3.end);
              s2.FS_createDataFile(f, null, m3, true, true, true);
            }
            s2.removeRunDependency("datafile_pglite.data");
          })(l);
        }
        Module.FS_createPath ? o3(Module) : (Module.preRun || (Module.preRun = []), Module.preRun.push(o3));
      })({ files: [{ filename: "/home/postgres/.pgpass", start: 0, end: 204 }, { filename: "/pglite/bin/initdb", start: 204, end: 223 }, { filename: "/pglite/bin/pg_dump", start: 223, end: 242 }, { filename: "/pglite/bin/postgres", start: 242, end: 261 }, { filename: "/pglite/icu/LICENSE", start: 261, end: 26748 }, { filename: "/pglite/icu/icudt76l/coll/root.res", start: 26748, end: 365756 }, { filename: "/pglite/icu/icudt76l/coll/ucadata.icu", start: 365756, end: 943260 }, { filename: "/pglite/lib/postgresql/cyrillic.so", start: 943260, end: 946763 }, { filename: "/pglite/lib/postgresql/dict_snowball.so", start: 946763, end: 1577201 }, { filename: "/pglite/lib/postgresql/euc2004_sjis2004.so", start: 1577201, end: 1579374 }, { filename: "/pglite/lib/postgresql/euc_jp_and_sjis.so", start: 1579374, end: 1584445 }, { filename: "/pglite/lib/postgresql/euc_tw_and_big5.so", start: 1584445, end: 1587472 }, { filename: "/pglite/lib/postgresql/latin2_and_win1250.so", start: 1587472, end: 1588377 }, { filename: "/pglite/lib/postgresql/libpqwalreceiver.so", start: 1588377, end: 1729963 }, { filename: "/pglite/lib/postgresql/pgoutput.so", start: 1729963, end: 1744356 }, { filename: "/pglite/lib/postgresql/pgrepack.so", start: 1744356, end: 1746491 }, { filename: "/pglite/lib/postgresql/pgxs/config/install-sh", start: 1746491, end: 1760488 }, { filename: "/pglite/lib/postgresql/pgxs/config/missing", start: 1760488, end: 1761836 }, { filename: "/pglite/lib/postgresql/pgxs/src/Makefile.global", start: 1761836, end: 1800373 }, { filename: "/pglite/lib/postgresql/pgxs/src/Makefile.port", start: 1800373, end: 1801567 }, { filename: "/pglite/lib/postgresql/pgxs/src/Makefile.shlib", start: 1801567, end: 1817321 }, { filename: "/pglite/lib/postgresql/pgxs/src/makefiles/pgxs.mk", start: 1817321, end: 1833533 }, { filename: "/pglite/lib/postgresql/pgxs/src/nls-global.mk", start: 1833533, end: 1840597 }, { filename: "/pglite/lib/postgresql/pgxs/src/test/isolation/isolationtester.js", start: 1840597, end: 1952363 }, { filename: "/pglite/lib/postgresql/pgxs/src/test/isolation/pg_isolation_regress.js", start: 1952363, end: 2068494 }, { filename: "/pglite/lib/postgresql/pgxs/src/test/regress/pg_regress.js", start: 2068494, end: 2184048 }, { filename: "/pglite/lib/postgresql/plpgsql.so", start: 2184048, end: 2342128 }, { filename: "/pglite/lib/postgresql/utf8_and_big5.so", start: 2342128, end: 2456958 }, { filename: "/pglite/lib/postgresql/utf8_and_cyrillic.so", start: 2456958, end: 2463015 }, { filename: "/pglite/lib/postgresql/utf8_and_euc2004.so", start: 2463015, end: 2668029 }, { filename: "/pglite/lib/postgresql/utf8_and_euc_cn.so", start: 2668029, end: 2743291 }, { filename: "/pglite/lib/postgresql/utf8_and_euc_jp.so", start: 2743291, end: 2894601 }, { filename: "/pglite/lib/postgresql/utf8_and_euc_kr.so", start: 2894601, end: 2997539 }, { filename: "/pglite/lib/postgresql/utf8_and_euc_tw.so", start: 2997539, end: 3197177 }, { filename: "/pglite/lib/postgresql/utf8_and_gb18030.so", start: 3197177, end: 3460581 }, { filename: "/pglite/lib/postgresql/utf8_and_gbk.so", start: 3460581, end: 3607195 }, { filename: "/pglite/lib/postgresql/utf8_and_iso8859.so", start: 3607195, end: 3630686 }, { filename: "/pglite/lib/postgresql/utf8_and_iso8859_1.so", start: 3630686, end: 3631779 }, { filename: "/pglite/lib/postgresql/utf8_and_johab.so", start: 3631779, end: 3793565 }, { filename: "/pglite/lib/postgresql/utf8_and_sjis.so", start: 3793565, end: 3875307 }, { filename: "/pglite/lib/postgresql/utf8_and_sjis2004.so", start: 3875307, end: 4002021 }, { filename: "/pglite/lib/postgresql/utf8_and_uhc.so", start: 4002021, end: 4169375 }, { filename: "/pglite/lib/postgresql/utf8_and_win.so", start: 4169375, end: 4195827 }, { filename: "/pglite/locale-a", start: 4195827, end: 4195852 }, { filename: "/pglite/password", start: 4195852, end: 4195860 }, { filename: "/pglite/pgstdin", start: 4195860, end: 4195879 }, { filename: "/pglite/pgstdout", start: 4195879, end: 4195898 }, { filename: "/pglite/share/postgresql/errcodes.txt", start: 4195898, end: 4229737 }, { filename: "/pglite/share/postgresql/extension/plpgsql--1.0.sql", start: 4229737, end: 4230395 }, { filename: "/pglite/share/postgresql/extension/plpgsql.control", start: 4230395, end: 4230588 }, { filename: "/pglite/share/postgresql/information_schema.sql", start: 4230588, end: 4344585 }, { filename: "/pglite/share/postgresql/pg_hba.conf.sample", start: 4344585, end: 4350134 }, { filename: "/pglite/share/postgresql/pg_hosts.conf.sample", start: 4350134, end: 4350328 }, { filename: "/pglite/share/postgresql/pg_ident.conf.sample", start: 4350328, end: 4353009 }, { filename: "/pglite/share/postgresql/pg_service.conf.sample", start: 4353009, end: 4353613 }, { filename: "/pglite/share/postgresql/postgres.bki", start: 4353613, end: 5331015 }, { filename: "/pglite/share/postgresql/postgresql.conf.sample", start: 5331015, end: 5377207 }, { filename: "/pglite/share/postgresql/psqlrc.sample", start: 5377207, end: 5377485 }, { filename: "/pglite/share/postgresql/snowball_create.sql", start: 5377485, end: 5426249 }, { filename: "/pglite/share/postgresql/sql_features.txt", start: 5426249, end: 5462011 }, { filename: "/pglite/share/postgresql/system_constraints.sql", start: 5462011, end: 5470906 }, { filename: "/pglite/share/postgresql/system_functions.sql", start: 5470906, end: 5481349 }, { filename: "/pglite/share/postgresql/system_views.sql", start: 5481349, end: 5539641 }, { filename: "/pglite/share/postgresql/timezone/Africa/Abidjan", start: 5539641, end: 5539789 }, { filename: "/pglite/share/postgresql/timezone/Africa/Accra", start: 5539789, end: 5539937 }, { filename: "/pglite/share/postgresql/timezone/Africa/Addis_Ababa", start: 5539937, end: 5540202 }, { filename: "/pglite/share/postgresql/timezone/Africa/Algiers", start: 5540202, end: 5540937 }, { filename: "/pglite/share/postgresql/timezone/Africa/Asmara", start: 5540937, end: 5541202 }, { filename: "/pglite/share/postgresql/timezone/Africa/Asmera", start: 5541202, end: 5541467 }, { filename: "/pglite/share/postgresql/timezone/Africa/Bamako", start: 5541467, end: 5541615 }, { filename: "/pglite/share/postgresql/timezone/Africa/Bangui", start: 5541615, end: 5541850 }, { filename: "/pglite/share/postgresql/timezone/Africa/Banjul", start: 5541850, end: 5541998 }, { filename: "/pglite/share/postgresql/timezone/Africa/Bissau", start: 5541998, end: 5542192 }, { filename: "/pglite/share/postgresql/timezone/Africa/Blantyre", start: 5542192, end: 5542341 }, { filename: "/pglite/share/postgresql/timezone/Africa/Brazzaville", start: 5542341, end: 5542576 }, { filename: "/pglite/share/postgresql/timezone/Africa/Bujumbura", start: 5542576, end: 5542725 }, { filename: "/pglite/share/postgresql/timezone/Africa/Cairo", start: 5542725, end: 5545124 }, { filename: "/pglite/share/postgresql/timezone/Africa/Casablanca", start: 5545124, end: 5546338 }, { filename: "/pglite/share/postgresql/timezone/Africa/Ceuta", start: 5546338, end: 5548390 }, { filename: "/pglite/share/postgresql/timezone/Africa/Conakry", start: 5548390, end: 5548538 }, { filename: "/pglite/share/postgresql/timezone/Africa/Dakar", start: 5548538, end: 5548686 }, { filename: "/pglite/share/postgresql/timezone/Africa/Dar_es_Salaam", start: 5548686, end: 5548951 }, { filename: "/pglite/share/postgresql/timezone/Africa/Djibouti", start: 5548951, end: 5549216 }, { filename: "/pglite/share/postgresql/timezone/Africa/Douala", start: 5549216, end: 5549451 }, { filename: "/pglite/share/postgresql/timezone/Africa/El_Aaiun", start: 5549451, end: 5550531 }, { filename: "/pglite/share/postgresql/timezone/Africa/Freetown", start: 5550531, end: 5550679 }, { filename: "/pglite/share/postgresql/timezone/Africa/Gaborone", start: 5550679, end: 5550828 }, { filename: "/pglite/share/postgresql/timezone/Africa/Harare", start: 5550828, end: 5550977 }, { filename: "/pglite/share/postgresql/timezone/Africa/Johannesburg", start: 5550977, end: 5551223 }, { filename: "/pglite/share/postgresql/timezone/Africa/Juba", start: 5551223, end: 5551902 }, { filename: "/pglite/share/postgresql/timezone/Africa/Kampala", start: 5551902, end: 5552167 }, { filename: "/pglite/share/postgresql/timezone/Africa/Khartoum", start: 5552167, end: 5552846 }, { filename: "/pglite/share/postgresql/timezone/Africa/Kigali", start: 5552846, end: 5552995 }, { filename: "/pglite/share/postgresql/timezone/Africa/Kinshasa", start: 5552995, end: 5553230 }, { filename: "/pglite/share/postgresql/timezone/Africa/Lagos", start: 5553230, end: 5553465 }, { filename: "/pglite/share/postgresql/timezone/Africa/Libreville", start: 5553465, end: 5553700 }, { filename: "/pglite/share/postgresql/timezone/Africa/Lome", start: 5553700, end: 5553848 }, { filename: "/pglite/share/postgresql/timezone/Africa/Luanda", start: 5553848, end: 5554083 }, { filename: "/pglite/share/postgresql/timezone/Africa/Lubumbashi", start: 5554083, end: 5554232 }, { filename: "/pglite/share/postgresql/timezone/Africa/Lusaka", start: 5554232, end: 5554381 }, { filename: "/pglite/share/postgresql/timezone/Africa/Malabo", start: 5554381, end: 5554616 }, { filename: "/pglite/share/postgresql/timezone/Africa/Maputo", start: 5554616, end: 5554765 }, { filename: "/pglite/share/postgresql/timezone/Africa/Maseru", start: 5554765, end: 5555011 }, { filename: "/pglite/share/postgresql/timezone/Africa/Mbabane", start: 5555011, end: 5555257 }, { filename: "/pglite/share/postgresql/timezone/Africa/Mogadishu", start: 5555257, end: 5555522 }, { filename: "/pglite/share/postgresql/timezone/Africa/Monrovia", start: 5555522, end: 5555730 }, { filename: "/pglite/share/postgresql/timezone/Africa/Nairobi", start: 5555730, end: 5555995 }, { filename: "/pglite/share/postgresql/timezone/Africa/Ndjamena", start: 5555995, end: 5556194 }, { filename: "/pglite/share/postgresql/timezone/Africa/Niamey", start: 5556194, end: 5556429 }, { filename: "/pglite/share/postgresql/timezone/Africa/Nouakchott", start: 5556429, end: 5556577 }, { filename: "/pglite/share/postgresql/timezone/Africa/Ouagadougou", start: 5556577, end: 5556725 }, { filename: "/pglite/share/postgresql/timezone/Africa/Porto-Novo", start: 5556725, end: 5556960 }, { filename: "/pglite/share/postgresql/timezone/Africa/Sao_Tome", start: 5556960, end: 5557214 }, { filename: "/pglite/share/postgresql/timezone/Africa/Timbuktu", start: 5557214, end: 5557362 }, { filename: "/pglite/share/postgresql/timezone/Africa/Tripoli", start: 5557362, end: 5557987 }, { filename: "/pglite/share/postgresql/timezone/Africa/Tunis", start: 5557987, end: 5558676 }, { filename: "/pglite/share/postgresql/timezone/Africa/Windhoek", start: 5558676, end: 5559631 }, { filename: "/pglite/share/postgresql/timezone/America/Adak", start: 5559631, end: 5561987 }, { filename: "/pglite/share/postgresql/timezone/America/Anchorage", start: 5561987, end: 5564358 }, { filename: "/pglite/share/postgresql/timezone/America/Anguilla", start: 5564358, end: 5564604 }, { filename: "/pglite/share/postgresql/timezone/America/Antigua", start: 5564604, end: 5564850 }, { filename: "/pglite/share/postgresql/timezone/America/Araguaina", start: 5564850, end: 5565734 }, { filename: "/pglite/share/postgresql/timezone/America/Argentina/Buenos_Aires", start: 5565734, end: 5566810 }, { filename: "/pglite/share/postgresql/timezone/America/Argentina/Catamarca", start: 5566810, end: 5567886 }, { filename: "/pglite/share/postgresql/timezone/America/Argentina/ComodRivadavia", start: 5567886, end: 5568962 }, { filename: "/pglite/share/postgresql/timezone/America/Argentina/Cordoba", start: 5568962, end: 5570038 }, { filename: "/pglite/share/postgresql/timezone/America/Argentina/Jujuy", start: 5570038, end: 5571086 }, { filename: "/pglite/share/postgresql/timezone/America/Argentina/La_Rioja", start: 5571086, end: 5572176 }, { filename: "/pglite/share/postgresql/timezone/America/Argentina/Mendoza", start: 5572176, end: 5573252 }, { filename: "/pglite/share/postgresql/timezone/America/Argentina/Rio_Gallegos", start: 5573252, end: 5574328 }, { filename: "/pglite/share/postgresql/timezone/America/Argentina/Salta", start: 5574328, end: 5575376 }, { filename: "/pglite/share/postgresql/timezone/America/Argentina/San_Juan", start: 5575376, end: 5576466 }, { filename: "/pglite/share/postgresql/timezone/America/Argentina/San_Luis", start: 5576466, end: 5577568 }, { filename: "/pglite/share/postgresql/timezone/America/Argentina/Tucuman", start: 5577568, end: 5578672 }, { filename: "/pglite/share/postgresql/timezone/America/Argentina/Ushuaia", start: 5578672, end: 5579748 }, { filename: "/pglite/share/postgresql/timezone/America/Aruba", start: 5579748, end: 5579994 }, { filename: "/pglite/share/postgresql/timezone/America/Asuncion", start: 5579994, end: 5581652 }, { filename: "/pglite/share/postgresql/timezone/America/Atikokan", start: 5581652, end: 5581834 }, { filename: "/pglite/share/postgresql/timezone/America/Atka", start: 5581834, end: 5584190 }, { filename: "/pglite/share/postgresql/timezone/America/Bahia", start: 5584190, end: 5585214 }, { filename: "/pglite/share/postgresql/timezone/America/Bahia_Banderas", start: 5585214, end: 5586314 }, { filename: "/pglite/share/postgresql/timezone/America/Barbados", start: 5586314, end: 5586750 }, { filename: "/pglite/share/postgresql/timezone/America/Belem", start: 5586750, end: 5587326 }, { filename: "/pglite/share/postgresql/timezone/America/Belize", start: 5587326, end: 5588940 }, { filename: "/pglite/share/postgresql/timezone/America/Blanc-Sablon", start: 5588940, end: 5589186 }, { filename: "/pglite/share/postgresql/timezone/America/Boa_Vista", start: 5589186, end: 5589818 }, { filename: "/pglite/share/postgresql/timezone/America/Bogota", start: 5589818, end: 5590064 }, { filename: "/pglite/share/postgresql/timezone/America/Boise", start: 5590064, end: 5592474 }, { filename: "/pglite/share/postgresql/timezone/America/Buenos_Aires", start: 5592474, end: 5593550 }, { filename: "/pglite/share/postgresql/timezone/America/Cambridge_Bay", start: 5593550, end: 5595804 }, { filename: "/pglite/share/postgresql/timezone/America/Campo_Grande", start: 5595804, end: 5597248 }, { filename: "/pglite/share/postgresql/timezone/America/Cancun", start: 5597248, end: 5598112 }, { filename: "/pglite/share/postgresql/timezone/America/Caracas", start: 5598112, end: 5598376 }, { filename: "/pglite/share/postgresql/timezone/America/Catamarca", start: 5598376, end: 5599452 }, { filename: "/pglite/share/postgresql/timezone/America/Cayenne", start: 5599452, end: 5599650 }, { filename: "/pglite/share/postgresql/timezone/America/Cayman", start: 5599650, end: 5599832 }, { filename: "/pglite/share/postgresql/timezone/America/Chicago", start: 5599832, end: 5603424 }, { filename: "/pglite/share/postgresql/timezone/America/Chihuahua", start: 5603424, end: 5604526 }, { filename: "/pglite/share/postgresql/timezone/America/Ciudad_Juarez", start: 5604526, end: 5606064 }, { filename: "/pglite/share/postgresql/timezone/America/Coral_Harbour", start: 5606064, end: 5606246 }, { filename: "/pglite/share/postgresql/timezone/America/Cordoba", start: 5606246, end: 5607322 }, { filename: "/pglite/share/postgresql/timezone/America/Costa_Rica", start: 5607322, end: 5607638 }, { filename: "/pglite/share/postgresql/timezone/America/Coyhaique", start: 5607638, end: 5609778 }, { filename: "/pglite/share/postgresql/timezone/America/Creston", start: 5609778, end: 5610138 }, { filename: "/pglite/share/postgresql/timezone/America/Cuiaba", start: 5610138, end: 5611554 }, { filename: "/pglite/share/postgresql/timezone/America/Curacao", start: 5611554, end: 5611800 }, { filename: "/pglite/share/postgresql/timezone/America/Danmarkshavn", start: 5611800, end: 5612498 }, { filename: "/pglite/share/postgresql/timezone/America/Dawson", start: 5612498, end: 5614112 }, { filename: "/pglite/share/postgresql/timezone/America/Dawson_Creek", start: 5614112, end: 5615162 }, { filename: "/pglite/share/postgresql/timezone/America/Denver", start: 5615162, end: 5617622 }, { filename: "/pglite/share/postgresql/timezone/America/Detroit", start: 5617622, end: 5619852 }, { filename: "/pglite/share/postgresql/timezone/America/Dominica", start: 5619852, end: 5620098 }, { filename: "/pglite/share/postgresql/timezone/America/Edmonton", start: 5620098, end: 5622128 }, { filename: "/pglite/share/postgresql/timezone/America/Eirunepe", start: 5622128, end: 5622784 }, { filename: "/pglite/share/postgresql/timezone/America/El_Salvador", start: 5622784, end: 5623008 }, { filename: "/pglite/share/postgresql/timezone/America/Ensenada", start: 5623008, end: 5625914 }, { filename: "/pglite/share/postgresql/timezone/America/Fort_Nelson", start: 5625914, end: 5628154 }, { filename: "/pglite/share/postgresql/timezone/America/Fort_Wayne", start: 5628154, end: 5629836 }, { filename: "/pglite/share/postgresql/timezone/America/Fortaleza", start: 5629836, end: 5630552 }, { filename: "/pglite/share/postgresql/timezone/America/Glace_Bay", start: 5630552, end: 5632744 }, { filename: "/pglite/share/postgresql/timezone/America/Godthab", start: 5632744, end: 5634647 }, { filename: "/pglite/share/postgresql/timezone/America/Goose_Bay", start: 5634647, end: 5637857 }, { filename: "/pglite/share/postgresql/timezone/America/Grand_Turk", start: 5637857, end: 5639691 }, { filename: "/pglite/share/postgresql/timezone/America/Grenada", start: 5639691, end: 5639937 }, { filename: "/pglite/share/postgresql/timezone/America/Guadeloupe", start: 5639937, end: 5640183 }, { filename: "/pglite/share/postgresql/timezone/America/Guatemala", start: 5640183, end: 5640463 }, { filename: "/pglite/share/postgresql/timezone/America/Guayaquil", start: 5640463, end: 5640709 }, { filename: "/pglite/share/postgresql/timezone/America/Guyana", start: 5640709, end: 5640971 }, { filename: "/pglite/share/postgresql/timezone/America/Halifax", start: 5640971, end: 5644395 }, { filename: "/pglite/share/postgresql/timezone/America/Havana", start: 5644395, end: 5646783 }, { filename: "/pglite/share/postgresql/timezone/America/Hermosillo", start: 5646783, end: 5647171 }, { filename: "/pglite/share/postgresql/timezone/America/Indiana/Indianapolis", start: 5647171, end: 5648853 }, { filename: "/pglite/share/postgresql/timezone/America/Indiana/Knox", start: 5648853, end: 5651297 }, { filename: "/pglite/share/postgresql/timezone/America/Indiana/Marengo", start: 5651297, end: 5653035 }, { filename: "/pglite/share/postgresql/timezone/America/Indiana/Petersburg", start: 5653035, end: 5654955 }, { filename: "/pglite/share/postgresql/timezone/America/Indiana/Tell_City", start: 5654955, end: 5656655 }, { filename: "/pglite/share/postgresql/timezone/America/Indiana/Vevay", start: 5656655, end: 5658085 }, { filename: "/pglite/share/postgresql/timezone/America/Indiana/Vincennes", start: 5658085, end: 5659795 }, { filename: "/pglite/share/postgresql/timezone/America/Indiana/Winamac", start: 5659795, end: 5661589 }, { filename: "/pglite/share/postgresql/timezone/America/Indianapolis", start: 5661589, end: 5663271 }, { filename: "/pglite/share/postgresql/timezone/America/Inuvik", start: 5663271, end: 5665039 }, { filename: "/pglite/share/postgresql/timezone/America/Iqaluit", start: 5665039, end: 5667241 }, { filename: "/pglite/share/postgresql/timezone/America/Jamaica", start: 5667241, end: 5667723 }, { filename: "/pglite/share/postgresql/timezone/America/Jujuy", start: 5667723, end: 5668771 }, { filename: "/pglite/share/postgresql/timezone/America/Juneau", start: 5668771, end: 5671124 }, { filename: "/pglite/share/postgresql/timezone/America/Kentucky/Louisville", start: 5671124, end: 5673912 }, { filename: "/pglite/share/postgresql/timezone/America/Kentucky/Monticello", start: 5673912, end: 5676280 }, { filename: "/pglite/share/postgresql/timezone/America/Knox_IN", start: 5676280, end: 5678724 }, { filename: "/pglite/share/postgresql/timezone/America/Kralendijk", start: 5678724, end: 5678970 }, { filename: "/pglite/share/postgresql/timezone/America/La_Paz", start: 5678970, end: 5679202 }, { filename: "/pglite/share/postgresql/timezone/America/Lima", start: 5679202, end: 5679608 }, { filename: "/pglite/share/postgresql/timezone/America/Los_Angeles", start: 5679608, end: 5682460 }, { filename: "/pglite/share/postgresql/timezone/America/Louisville", start: 5682460, end: 5685248 }, { filename: "/pglite/share/postgresql/timezone/America/Lower_Princes", start: 5685248, end: 5685494 }, { filename: "/pglite/share/postgresql/timezone/America/Maceio", start: 5685494, end: 5686238 }, { filename: "/pglite/share/postgresql/timezone/America/Managua", start: 5686238, end: 5686668 }, { filename: "/pglite/share/postgresql/timezone/America/Manaus", start: 5686668, end: 5687272 }, { filename: "/pglite/share/postgresql/timezone/America/Marigot", start: 5687272, end: 5687518 }, { filename: "/pglite/share/postgresql/timezone/America/Martinique", start: 5687518, end: 5687750 }, { filename: "/pglite/share/postgresql/timezone/America/Matamoros", start: 5687750, end: 5689168 }, { filename: "/pglite/share/postgresql/timezone/America/Mazatlan", start: 5689168, end: 5690228 }, { filename: "/pglite/share/postgresql/timezone/America/Mendoza", start: 5690228, end: 5691304 }, { filename: "/pglite/share/postgresql/timezone/America/Menominee", start: 5691304, end: 5693578 }, { filename: "/pglite/share/postgresql/timezone/America/Merida", start: 5693578, end: 5694582 }, { filename: "/pglite/share/postgresql/timezone/America/Metlakatla", start: 5694582, end: 5696005 }, { filename: "/pglite/share/postgresql/timezone/America/Mexico_City", start: 5696005, end: 5697227 }, { filename: "/pglite/share/postgresql/timezone/America/Miquelon", start: 5697227, end: 5698893 }, { filename: "/pglite/share/postgresql/timezone/America/Moncton", start: 5698893, end: 5702047 }, { filename: "/pglite/share/postgresql/timezone/America/Monterrey", start: 5702047, end: 5703161 }, { filename: "/pglite/share/postgresql/timezone/America/Montevideo", start: 5703161, end: 5704671 }, { filename: "/pglite/share/postgresql/timezone/America/Montreal", start: 5704671, end: 5708165 }, { filename: "/pglite/share/postgresql/timezone/America/Montserrat", start: 5708165, end: 5708411 }, { filename: "/pglite/share/postgresql/timezone/America/Nassau", start: 5708411, end: 5711905 }, { filename: "/pglite/share/postgresql/timezone/America/New_York", start: 5711905, end: 5715457 }, { filename: "/pglite/share/postgresql/timezone/America/Nipigon", start: 5715457, end: 5718951 }, { filename: "/pglite/share/postgresql/timezone/America/Nome", start: 5718951, end: 5721318 }, { filename: "/pglite/share/postgresql/timezone/America/Noronha", start: 5721318, end: 5722034 }, { filename: "/pglite/share/postgresql/timezone/America/North_Dakota/Beulah", start: 5722034, end: 5724430 }, { filename: "/pglite/share/postgresql/timezone/America/North_Dakota/Center", start: 5724430, end: 5726826 }, { filename: "/pglite/share/postgresql/timezone/America/North_Dakota/New_Salem", start: 5726826, end: 5729222 }, { filename: "/pglite/share/postgresql/timezone/America/Nuuk", start: 5729222, end: 5731125 }, { filename: "/pglite/share/postgresql/timezone/America/Ojinaga", start: 5731125, end: 5732649 }, { filename: "/pglite/share/postgresql/timezone/America/Panama", start: 5732649, end: 5732831 }, { filename: "/pglite/share/postgresql/timezone/America/Pangnirtung", start: 5732831, end: 5735033 }, { filename: "/pglite/share/postgresql/timezone/America/Paramaribo", start: 5735033, end: 5735295 }, { filename: "/pglite/share/postgresql/timezone/America/Phoenix", start: 5735295, end: 5735655 }, { filename: "/pglite/share/postgresql/timezone/America/Port-au-Prince", start: 5735655, end: 5737089 }, { filename: "/pglite/share/postgresql/timezone/America/Port_of_Spain", start: 5737089, end: 5737335 }, { filename: "/pglite/share/postgresql/timezone/America/Porto_Acre", start: 5737335, end: 5737963 }, { filename: "/pglite/share/postgresql/timezone/America/Porto_Velho", start: 5737963, end: 5738539 }, { filename: "/pglite/share/postgresql/timezone/America/Puerto_Rico", start: 5738539, end: 5738785 }, { filename: "/pglite/share/postgresql/timezone/America/Punta_Arenas", start: 5738785, end: 5740701 }, { filename: "/pglite/share/postgresql/timezone/America/Rainy_River", start: 5740701, end: 5743267 }, { filename: "/pglite/share/postgresql/timezone/America/Rankin_Inlet", start: 5743267, end: 5745333 }, { filename: "/pglite/share/postgresql/timezone/America/Recife", start: 5745333, end: 5746049 }, { filename: "/pglite/share/postgresql/timezone/America/Regina", start: 5746049, end: 5747029 }, { filename: "/pglite/share/postgresql/timezone/America/Resolute", start: 5747029, end: 5749095 }, { filename: "/pglite/share/postgresql/timezone/America/Rio_Branco", start: 5749095, end: 5749723 }, { filename: "/pglite/share/postgresql/timezone/America/Rosario", start: 5749723, end: 5750799 }, { filename: "/pglite/share/postgresql/timezone/America/Santa_Isabel", start: 5750799, end: 5753705 }, { filename: "/pglite/share/postgresql/timezone/America/Santarem", start: 5753705, end: 5754307 }, { filename: "/pglite/share/postgresql/timezone/America/Santiago", start: 5754307, end: 5756836 }, { filename: "/pglite/share/postgresql/timezone/America/Santo_Domingo", start: 5756836, end: 5757294 }, { filename: "/pglite/share/postgresql/timezone/America/Sao_Paulo", start: 5757294, end: 5758738 }, { filename: "/pglite/share/postgresql/timezone/America/Scoresbysund", start: 5758738, end: 5760687 }, { filename: "/pglite/share/postgresql/timezone/America/Shiprock", start: 5760687, end: 5763147 }, { filename: "/pglite/share/postgresql/timezone/America/Sitka", start: 5763147, end: 5765476 }, { filename: "/pglite/share/postgresql/timezone/America/St_Barthelemy", start: 5765476, end: 5765722 }, { filename: "/pglite/share/postgresql/timezone/America/St_Johns", start: 5765722, end: 5769377 }, { filename: "/pglite/share/postgresql/timezone/America/St_Kitts", start: 5769377, end: 5769623 }, { filename: "/pglite/share/postgresql/timezone/America/St_Lucia", start: 5769623, end: 5769869 }, { filename: "/pglite/share/postgresql/timezone/America/St_Thomas", start: 5769869, end: 5770115 }, { filename: "/pglite/share/postgresql/timezone/America/St_Vincent", start: 5770115, end: 5770361 }, { filename: "/pglite/share/postgresql/timezone/America/Swift_Current", start: 5770361, end: 5770921 }, { filename: "/pglite/share/postgresql/timezone/America/Tegucigalpa", start: 5770921, end: 5771173 }, { filename: "/pglite/share/postgresql/timezone/America/Thule", start: 5771173, end: 5772675 }, { filename: "/pglite/share/postgresql/timezone/America/Thunder_Bay", start: 5772675, end: 5776169 }, { filename: "/pglite/share/postgresql/timezone/America/Tijuana", start: 5776169, end: 5779075 }, { filename: "/pglite/share/postgresql/timezone/America/Toronto", start: 5779075, end: 5782569 }, { filename: "/pglite/share/postgresql/timezone/America/Tortola", start: 5782569, end: 5782815 }, { filename: "/pglite/share/postgresql/timezone/America/Vancouver", start: 5782815, end: 5785405 }, { filename: "/pglite/share/postgresql/timezone/America/Virgin", start: 5785405, end: 5785651 }, { filename: "/pglite/share/postgresql/timezone/America/Whitehorse", start: 5785651, end: 5787265 }, { filename: "/pglite/share/postgresql/timezone/America/Winnipeg", start: 5787265, end: 5789831 }, { filename: "/pglite/share/postgresql/timezone/America/Yakutat", start: 5789831, end: 5792136 }, { filename: "/pglite/share/postgresql/timezone/America/Yellowknife", start: 5792136, end: 5794166 }, { filename: "/pglite/share/postgresql/timezone/Antarctica/Casey", start: 5794166, end: 5794603 }, { filename: "/pglite/share/postgresql/timezone/Antarctica/Davis", start: 5794603, end: 5794900 }, { filename: "/pglite/share/postgresql/timezone/Antarctica/DumontDUrville", start: 5794900, end: 5795086 }, { filename: "/pglite/share/postgresql/timezone/Antarctica/Macquarie", start: 5795086, end: 5797346 }, { filename: "/pglite/share/postgresql/timezone/Antarctica/Mawson", start: 5797346, end: 5797545 }, { filename: "/pglite/share/postgresql/timezone/Antarctica/McMurdo", start: 5797545, end: 5799982 }, { filename: "/pglite/share/postgresql/timezone/Antarctica/Palmer", start: 5799982, end: 5801400 }, { filename: "/pglite/share/postgresql/timezone/Antarctica/Rothera", start: 5801400, end: 5801564 }, { filename: "/pglite/share/postgresql/timezone/Antarctica/South_Pole", start: 5801564, end: 5804001 }, { filename: "/pglite/share/postgresql/timezone/Antarctica/Syowa", start: 5804001, end: 5804166 }, { filename: "/pglite/share/postgresql/timezone/Antarctica/Troll", start: 5804166, end: 5805328 }, { filename: "/pglite/share/postgresql/timezone/Antarctica/Vostok", start: 5805328, end: 5805555 }, { filename: "/pglite/share/postgresql/timezone/Arctic/Longyearbyen", start: 5805555, end: 5807853 }, { filename: "/pglite/share/postgresql/timezone/Asia/Aden", start: 5807853, end: 5808018 }, { filename: "/pglite/share/postgresql/timezone/Asia/Almaty", start: 5808018, end: 5809015 }, { filename: "/pglite/share/postgresql/timezone/Asia/Amman", start: 5809015, end: 5810462 }, { filename: "/pglite/share/postgresql/timezone/Asia/Anadyr", start: 5810462, end: 5811650 }, { filename: "/pglite/share/postgresql/timezone/Asia/Aqtau", start: 5811650, end: 5812633 }, { filename: "/pglite/share/postgresql/timezone/Asia/Aqtobe", start: 5812633, end: 5813644 }, { filename: "/pglite/share/postgresql/timezone/Asia/Ashgabat", start: 5813644, end: 5814263 }, { filename: "/pglite/share/postgresql/timezone/Asia/Ashkhabad", start: 5814263, end: 5814882 }, { filename: "/pglite/share/postgresql/timezone/Asia/Atyrau", start: 5814882, end: 5815873 }, { filename: "/pglite/share/postgresql/timezone/Asia/Baghdad", start: 5815873, end: 5816856 }, { filename: "/pglite/share/postgresql/timezone/Asia/Bahrain", start: 5816856, end: 5817055 }, { filename: "/pglite/share/postgresql/timezone/Asia/Baku", start: 5817055, end: 5818282 }, { filename: "/pglite/share/postgresql/timezone/Asia/Bangkok", start: 5818282, end: 5818481 }, { filename: "/pglite/share/postgresql/timezone/Asia/Barnaul", start: 5818481, end: 5819702 }, { filename: "/pglite/share/postgresql/timezone/Asia/Beirut", start: 5819702, end: 5821856 }, { filename: "/pglite/share/postgresql/timezone/Asia/Bishkek", start: 5821856, end: 5822839 }, { filename: "/pglite/share/postgresql/timezone/Asia/Brunei", start: 5822839, end: 5823322 }, { filename: "/pglite/share/postgresql/timezone/Asia/Calcutta", start: 5823322, end: 5823607 }, { filename: "/pglite/share/postgresql/timezone/Asia/Chita", start: 5823607, end: 5824828 }, { filename: "/pglite/share/postgresql/timezone/Asia/Choibalsan", start: 5824828, end: 5825719 }, { filename: "/pglite/share/postgresql/timezone/Asia/Chongqing", start: 5825719, end: 5826280 }, { filename: "/pglite/share/postgresql/timezone/Asia/Chungking", start: 5826280, end: 5826841 }, { filename: "/pglite/share/postgresql/timezone/Asia/Colombo", start: 5826841, end: 5827213 }, { filename: "/pglite/share/postgresql/timezone/Asia/Dacca", start: 5827213, end: 5827550 }, { filename: "/pglite/share/postgresql/timezone/Asia/Damascus", start: 5827550, end: 5829437 }, { filename: "/pglite/share/postgresql/timezone/Asia/Dhaka", start: 5829437, end: 5829774 }, { filename: "/pglite/share/postgresql/timezone/Asia/Dili", start: 5829774, end: 5830045 }, { filename: "/pglite/share/postgresql/timezone/Asia/Dubai", start: 5830045, end: 5830210 }, { filename: "/pglite/share/postgresql/timezone/Asia/Dushanbe", start: 5830210, end: 5830801 }, { filename: "/pglite/share/postgresql/timezone/Asia/Famagusta", start: 5830801, end: 5832829 }, { filename: "/pglite/share/postgresql/timezone/Asia/Gaza", start: 5832829, end: 5836673 }, { filename: "/pglite/share/postgresql/timezone/Asia/Harbin", start: 5836673, end: 5837234 }, { filename: "/pglite/share/postgresql/timezone/Asia/Hebron", start: 5837234, end: 5841106 }, { filename: "/pglite/share/postgresql/timezone/Asia/Ho_Chi_Minh", start: 5841106, end: 5841457 }, { filename: "/pglite/share/postgresql/timezone/Asia/Hong_Kong", start: 5841457, end: 5842690 }, { filename: "/pglite/share/postgresql/timezone/Asia/Hovd", start: 5842690, end: 5843581 }, { filename: "/pglite/share/postgresql/timezone/Asia/Irkutsk", start: 5843581, end: 5844824 }, { filename: "/pglite/share/postgresql/timezone/Asia/Istanbul", start: 5844824, end: 5846771 }, { filename: "/pglite/share/postgresql/timezone/Asia/Jakarta", start: 5846771, end: 5847154 }, { filename: "/pglite/share/postgresql/timezone/Asia/Jayapura", start: 5847154, end: 5847375 }, { filename: "/pglite/share/postgresql/timezone/Asia/Jerusalem", start: 5847375, end: 5849763 }, { filename: "/pglite/share/postgresql/timezone/Asia/Kabul", start: 5849763, end: 5849971 }, { filename: "/pglite/share/postgresql/timezone/Asia/Kamchatka", start: 5849971, end: 5851137 }, { filename: "/pglite/share/postgresql/timezone/Asia/Karachi", start: 5851137, end: 5851516 }, { filename: "/pglite/share/postgresql/timezone/Asia/Kashgar", start: 5851516, end: 5851681 }, { filename: "/pglite/share/postgresql/timezone/Asia/Kathmandu", start: 5851681, end: 5851893 }, { filename: "/pglite/share/postgresql/timezone/Asia/Katmandu", start: 5851893, end: 5852105 }, { filename: "/pglite/share/postgresql/timezone/Asia/Khandyga", start: 5852105, end: 5853376 }, { filename: "/pglite/share/postgresql/timezone/Asia/Kolkata", start: 5853376, end: 5853661 }, { filename: "/pglite/share/postgresql/timezone/Asia/Krasnoyarsk", start: 5853661, end: 5854868 }, { filename: "/pglite/share/postgresql/timezone/Asia/Kuala_Lumpur", start: 5854868, end: 5855283 }, { filename: "/pglite/share/postgresql/timezone/Asia/Kuching", start: 5855283, end: 5855766 }, { filename: "/pglite/share/postgresql/timezone/Asia/Kuwait", start: 5855766, end: 5855931 }, { filename: "/pglite/share/postgresql/timezone/Asia/Macao", start: 5855931, end: 5857158 }, { filename: "/pglite/share/postgresql/timezone/Asia/Macau", start: 5857158, end: 5858385 }, { filename: "/pglite/share/postgresql/timezone/Asia/Magadan", start: 5858385, end: 5859607 }, { filename: "/pglite/share/postgresql/timezone/Asia/Makassar", start: 5859607, end: 5859861 }, { filename: "/pglite/share/postgresql/timezone/Asia/Manila", start: 5859861, end: 5860283 }, { filename: "/pglite/share/postgresql/timezone/Asia/Muscat", start: 5860283, end: 5860448 }, { filename: "/pglite/share/postgresql/timezone/Asia/Nicosia", start: 5860448, end: 5862450 }, { filename: "/pglite/share/postgresql/timezone/Asia/Novokuznetsk", start: 5862450, end: 5863615 }, { filename: "/pglite/share/postgresql/timezone/Asia/Novosibirsk", start: 5863615, end: 5864836 }, { filename: "/pglite/share/postgresql/timezone/Asia/Omsk", start: 5864836, end: 5866043 }, { filename: "/pglite/share/postgresql/timezone/Asia/Oral", start: 5866043, end: 5867048 }, { filename: "/pglite/share/postgresql/timezone/Asia/Phnom_Penh", start: 5867048, end: 5867247 }, { filename: "/pglite/share/postgresql/timezone/Asia/Pontianak", start: 5867247, end: 5867600 }, { filename: "/pglite/share/postgresql/timezone/Asia/Pyongyang", start: 5867600, end: 5867837 }, { filename: "/pglite/share/postgresql/timezone/Asia/Qatar", start: 5867837, end: 5868036 }, { filename: "/pglite/share/postgresql/timezone/Asia/Qostanay", start: 5868036, end: 5869075 }, { filename: "/pglite/share/postgresql/timezone/Asia/Qyzylorda", start: 5869075, end: 5870100 }, { filename: "/pglite/share/postgresql/timezone/Asia/Rangoon", start: 5870100, end: 5870368 }, { filename: "/pglite/share/postgresql/timezone/Asia/Riyadh", start: 5870368, end: 5870533 }, { filename: "/pglite/share/postgresql/timezone/Asia/Saigon", start: 5870533, end: 5870884 }, { filename: "/pglite/share/postgresql/timezone/Asia/Sakhalin", start: 5870884, end: 5872086 }, { filename: "/pglite/share/postgresql/timezone/Asia/Samarkand", start: 5872086, end: 5872663 }, { filename: "/pglite/share/postgresql/timezone/Asia/Seoul", start: 5872663, end: 5873280 }, { filename: "/pglite/share/postgresql/timezone/Asia/Shanghai", start: 5873280, end: 5873841 }, { filename: "/pglite/share/postgresql/timezone/Asia/Singapore", start: 5873841, end: 5874256 }, { filename: "/pglite/share/postgresql/timezone/Asia/Srednekolymsk", start: 5874256, end: 5875464 }, { filename: "/pglite/share/postgresql/timezone/Asia/Taipei", start: 5875464, end: 5876225 }, { filename: "/pglite/share/postgresql/timezone/Asia/Tashkent", start: 5876225, end: 5876816 }, { filename: "/pglite/share/postgresql/timezone/Asia/Tbilisi", start: 5876816, end: 5877851 }, { filename: "/pglite/share/postgresql/timezone/Asia/Tehran", start: 5877851, end: 5879113 }, { filename: "/pglite/share/postgresql/timezone/Asia/Tel_Aviv", start: 5879113, end: 5881501 }, { filename: "/pglite/share/postgresql/timezone/Asia/Thimbu", start: 5881501, end: 5881704 }, { filename: "/pglite/share/postgresql/timezone/Asia/Thimphu", start: 5881704, end: 5881907 }, { filename: "/pglite/share/postgresql/timezone/Asia/Tokyo", start: 5881907, end: 5882216 }, { filename: "/pglite/share/postgresql/timezone/Asia/Tomsk", start: 5882216, end: 5883437 }, { filename: "/pglite/share/postgresql/timezone/Asia/Ujung_Pandang", start: 5883437, end: 5883691 }, { filename: "/pglite/share/postgresql/timezone/Asia/Ulaanbaatar", start: 5883691, end: 5884582 }, { filename: "/pglite/share/postgresql/timezone/Asia/Ulan_Bator", start: 5884582, end: 5885473 }, { filename: "/pglite/share/postgresql/timezone/Asia/Urumqi", start: 5885473, end: 5885638 }, { filename: "/pglite/share/postgresql/timezone/Asia/Ust-Nera", start: 5885638, end: 5886890 }, { filename: "/pglite/share/postgresql/timezone/Asia/Vientiane", start: 5886890, end: 5887089 }, { filename: "/pglite/share/postgresql/timezone/Asia/Vladivostok", start: 5887089, end: 5888297 }, { filename: "/pglite/share/postgresql/timezone/Asia/Yakutsk", start: 5888297, end: 5889504 }, { filename: "/pglite/share/postgresql/timezone/Asia/Yangon", start: 5889504, end: 5889772 }, { filename: "/pglite/share/postgresql/timezone/Asia/Yekaterinburg", start: 5889772, end: 5891015 }, { filename: "/pglite/share/postgresql/timezone/Asia/Yerevan", start: 5891015, end: 5892166 }, { filename: "/pglite/share/postgresql/timezone/Atlantic/Azores", start: 5892166, end: 5895622 }, { filename: "/pglite/share/postgresql/timezone/Atlantic/Bermuda", start: 5895622, end: 5898018 }, { filename: "/pglite/share/postgresql/timezone/Atlantic/Canary", start: 5898018, end: 5899915 }, { filename: "/pglite/share/postgresql/timezone/Atlantic/Cape_Verde", start: 5899915, end: 5900185 }, { filename: "/pglite/share/postgresql/timezone/Atlantic/Faeroe", start: 5900185, end: 5902e3 }, { filename: "/pglite/share/postgresql/timezone/Atlantic/Faroe", start: 5902e3, end: 5903815 }, { filename: "/pglite/share/postgresql/timezone/Atlantic/Jan_Mayen", start: 5903815, end: 5906113 }, { filename: "/pglite/share/postgresql/timezone/Atlantic/Madeira", start: 5906113, end: 5909490 }, { filename: "/pglite/share/postgresql/timezone/Atlantic/Reykjavik", start: 5909490, end: 5909638 }, { filename: "/pglite/share/postgresql/timezone/Atlantic/South_Georgia", start: 5909638, end: 5909802 }, { filename: "/pglite/share/postgresql/timezone/Atlantic/St_Helena", start: 5909802, end: 5909950 }, { filename: "/pglite/share/postgresql/timezone/Atlantic/Stanley", start: 5909950, end: 5911164 }, { filename: "/pglite/share/postgresql/timezone/Australia/ACT", start: 5911164, end: 5913354 }, { filename: "/pglite/share/postgresql/timezone/Australia/Adelaide", start: 5913354, end: 5915562 }, { filename: "/pglite/share/postgresql/timezone/Australia/Brisbane", start: 5915562, end: 5915981 }, { filename: "/pglite/share/postgresql/timezone/Australia/Broken_Hill", start: 5915981, end: 5918210 }, { filename: "/pglite/share/postgresql/timezone/Australia/Canberra", start: 5918210, end: 5920400 }, { filename: "/pglite/share/postgresql/timezone/Australia/Currie", start: 5920400, end: 5922758 }, { filename: "/pglite/share/postgresql/timezone/Australia/Darwin", start: 5922758, end: 5923083 }, { filename: "/pglite/share/postgresql/timezone/Australia/Eucla", start: 5923083, end: 5923553 }, { filename: "/pglite/share/postgresql/timezone/Australia/Hobart", start: 5923553, end: 5925911 }, { filename: "/pglite/share/postgresql/timezone/Australia/LHI", start: 5925911, end: 5927771 }, { filename: "/pglite/share/postgresql/timezone/Australia/Lindeman", start: 5927771, end: 5928246 }, { filename: "/pglite/share/postgresql/timezone/Australia/Lord_Howe", start: 5928246, end: 5930106 }, { filename: "/pglite/share/postgresql/timezone/Australia/Melbourne", start: 5930106, end: 5932296 }, { filename: "/pglite/share/postgresql/timezone/Australia/NSW", start: 5932296, end: 5934486 }, { filename: "/pglite/share/postgresql/timezone/Australia/North", start: 5934486, end: 5934811 }, { filename: "/pglite/share/postgresql/timezone/Australia/Perth", start: 5934811, end: 5935257 }, { filename: "/pglite/share/postgresql/timezone/Australia/Queensland", start: 5935257, end: 5935676 }, { filename: "/pglite/share/postgresql/timezone/Australia/South", start: 5935676, end: 5937884 }, { filename: "/pglite/share/postgresql/timezone/Australia/Sydney", start: 5937884, end: 5940074 }, { filename: "/pglite/share/postgresql/timezone/Australia/Tasmania", start: 5940074, end: 5942432 }, { filename: "/pglite/share/postgresql/timezone/Australia/Victoria", start: 5942432, end: 5944622 }, { filename: "/pglite/share/postgresql/timezone/Australia/West", start: 5944622, end: 5945068 }, { filename: "/pglite/share/postgresql/timezone/Australia/Yancowinna", start: 5945068, end: 5947297 }, { filename: "/pglite/share/postgresql/timezone/Brazil/Acre", start: 5947297, end: 5947925 }, { filename: "/pglite/share/postgresql/timezone/Brazil/DeNoronha", start: 5947925, end: 5948641 }, { filename: "/pglite/share/postgresql/timezone/Brazil/East", start: 5948641, end: 5950085 }, { filename: "/pglite/share/postgresql/timezone/Brazil/West", start: 5950085, end: 5950689 }, { filename: "/pglite/share/postgresql/timezone/CET", start: 5950689, end: 5953622 }, { filename: "/pglite/share/postgresql/timezone/CST6CDT", start: 5953622, end: 5955870 }, { filename: "/pglite/share/postgresql/timezone/Canada/Atlantic", start: 5955870, end: 5959294 }, { filename: "/pglite/share/postgresql/timezone/Canada/Central", start: 5959294, end: 5961860 }, { filename: "/pglite/share/postgresql/timezone/Canada/Eastern", start: 5961860, end: 5965354 }, { filename: "/pglite/share/postgresql/timezone/Canada/Mountain", start: 5965354, end: 5967384 }, { filename: "/pglite/share/postgresql/timezone/Canada/Newfoundland", start: 5967384, end: 5971039 }, { filename: "/pglite/share/postgresql/timezone/Canada/Pacific", start: 5971039, end: 5973629 }, { filename: "/pglite/share/postgresql/timezone/Canada/Saskatchewan", start: 5973629, end: 5974609 }, { filename: "/pglite/share/postgresql/timezone/Canada/Yukon", start: 5974609, end: 5976223 }, { filename: "/pglite/share/postgresql/timezone/Chile/Continental", start: 5976223, end: 5978752 }, { filename: "/pglite/share/postgresql/timezone/Chile/EasterIsland", start: 5978752, end: 5980985 }, { filename: "/pglite/share/postgresql/timezone/Cuba", start: 5980985, end: 5983373 }, { filename: "/pglite/share/postgresql/timezone/EET", start: 5983373, end: 5985635 }, { filename: "/pglite/share/postgresql/timezone/EST", start: 5985635, end: 5985817 }, { filename: "/pglite/share/postgresql/timezone/EST5EDT", start: 5985817, end: 5988065 }, { filename: "/pglite/share/postgresql/timezone/Egypt", start: 5988065, end: 5990464 }, { filename: "/pglite/share/postgresql/timezone/Eire", start: 5990464, end: 5993956 }, { filename: "/pglite/share/postgresql/timezone/Etc/GMT", start: 5993956, end: 5994070 }, { filename: "/pglite/share/postgresql/timezone/Etc/GMT+0", start: 5994070, end: 5994184 }, { filename: "/pglite/share/postgresql/timezone/Etc/GMT+1", start: 5994184, end: 5994300 }, { filename: "/pglite/share/postgresql/timezone/Etc/GMT+10", start: 5994300, end: 5994417 }, { filename: "/pglite/share/postgresql/timezone/Etc/GMT+11", start: 5994417, end: 5994534 }, { filename: "/pglite/share/postgresql/timezone/Etc/GMT+12", start: 5994534, end: 5994651 }, { filename: "/pglite/share/postgresql/timezone/Etc/GMT+2", start: 5994651, end: 5994767 }, { filename: "/pglite/share/postgresql/timezone/Etc/GMT+3", start: 5994767, end: 5994883 }, { filename: "/pglite/share/postgresql/timezone/Etc/GMT+4", start: 5994883, end: 5994999 }, { filename: "/pglite/share/postgresql/timezone/Etc/GMT+5", start: 5994999, end: 5995115 }, { filename: "/pglite/share/postgresql/timezone/Etc/GMT+6", start: 5995115, end: 5995231 }, { filename: "/pglite/share/postgresql/timezone/Etc/GMT+7", start: 5995231, end: 5995347 }, { filename: "/pglite/share/postgresql/timezone/Etc/GMT+8", start: 5995347, end: 5995463 }, { filename: "/pglite/share/postgresql/timezone/Etc/GMT+9", start: 5995463, end: 5995579 }, { filename: "/pglite/share/postgresql/timezone/Etc/GMT-0", start: 5995579, end: 5995693 }, { filename: "/pglite/share/postgresql/timezone/Etc/GMT-1", start: 5995693, end: 5995810 }, { filename: "/pglite/share/postgresql/timezone/Etc/GMT-10", start: 5995810, end: 5995928 }, { filename: "/pglite/share/postgresql/timezone/Etc/GMT-11", start: 5995928, end: 5996046 }, { filename: "/pglite/share/postgresql/timezone/Etc/GMT-12", start: 5996046, end: 5996164 }, { filename: "/pglite/share/postgresql/timezone/Etc/GMT-13", start: 5996164, end: 5996282 }, { filename: "/pglite/share/postgresql/timezone/Etc/GMT-14", start: 5996282, end: 5996400 }, { filename: "/pglite/share/postgresql/timezone/Etc/GMT-2", start: 5996400, end: 5996517 }, { filename: "/pglite/share/postgresql/timezone/Etc/GMT-3", start: 5996517, end: 5996634 }, { filename: "/pglite/share/postgresql/timezone/Etc/GMT-4", start: 5996634, end: 5996751 }, { filename: "/pglite/share/postgresql/timezone/Etc/GMT-5", start: 5996751, end: 5996868 }, { filename: "/pglite/share/postgresql/timezone/Etc/GMT-6", start: 5996868, end: 5996985 }, { filename: "/pglite/share/postgresql/timezone/Etc/GMT-7", start: 5996985, end: 5997102 }, { filename: "/pglite/share/postgresql/timezone/Etc/GMT-8", start: 5997102, end: 5997219 }, { filename: "/pglite/share/postgresql/timezone/Etc/GMT-9", start: 5997219, end: 5997336 }, { filename: "/pglite/share/postgresql/timezone/Etc/GMT0", start: 5997336, end: 5997450 }, { filename: "/pglite/share/postgresql/timezone/Etc/Greenwich", start: 5997450, end: 5997564 }, { filename: "/pglite/share/postgresql/timezone/Etc/UCT", start: 5997564, end: 5997678 }, { filename: "/pglite/share/postgresql/timezone/Etc/UTC", start: 5997678, end: 5997792 }, { filename: "/pglite/share/postgresql/timezone/Etc/Universal", start: 5997792, end: 5997906 }, { filename: "/pglite/share/postgresql/timezone/Etc/Zulu", start: 5997906, end: 5998020 }, { filename: "/pglite/share/postgresql/timezone/Europe/Amsterdam", start: 5998020, end: 6000953 }, { filename: "/pglite/share/postgresql/timezone/Europe/Andorra", start: 6000953, end: 6002695 }, { filename: "/pglite/share/postgresql/timezone/Europe/Astrakhan", start: 6002695, end: 6003860 }, { filename: "/pglite/share/postgresql/timezone/Europe/Athens", start: 6003860, end: 6006122 }, { filename: "/pglite/share/postgresql/timezone/Europe/Belfast", start: 6006122, end: 6009786 }, { filename: "/pglite/share/postgresql/timezone/Europe/Belgrade", start: 6009786, end: 6011706 }, { filename: "/pglite/share/postgresql/timezone/Europe/Berlin", start: 6011706, end: 6014004 }, { filename: "/pglite/share/postgresql/timezone/Europe/Bratislava", start: 6014004, end: 6016305 }, { filename: "/pglite/share/postgresql/timezone/Europe/Brussels", start: 6016305, end: 6019238 }, { filename: "/pglite/share/postgresql/timezone/Europe/Bucharest", start: 6019238, end: 6021422 }, { filename: "/pglite/share/postgresql/timezone/Europe/Budapest", start: 6021422, end: 6023790 }, { filename: "/pglite/share/postgresql/timezone/Europe/Busingen", start: 6023790, end: 6025699 }, { filename: "/pglite/share/postgresql/timezone/Europe/Chisinau", start: 6025699, end: 6028123 }, { filename: "/pglite/share/postgresql/timezone/Europe/Copenhagen", start: 6028123, end: 6030421 }, { filename: "/pglite/share/postgresql/timezone/Europe/Dublin", start: 6030421, end: 6033913 }, { filename: "/pglite/share/postgresql/timezone/Europe/Gibraltar", start: 6033913, end: 6036981 }, { filename: "/pglite/share/postgresql/timezone/Europe/Guernsey", start: 6036981, end: 6040645 }, { filename: "/pglite/share/postgresql/timezone/Europe/Helsinki", start: 6040645, end: 6042545 }, { filename: "/pglite/share/postgresql/timezone/Europe/Isle_of_Man", start: 6042545, end: 6046209 }, { filename: "/pglite/share/postgresql/timezone/Europe/Istanbul", start: 6046209, end: 6048156 }, { filename: "/pglite/share/postgresql/timezone/Europe/Jersey", start: 6048156, end: 6051820 }, { filename: "/pglite/share/postgresql/timezone/Europe/Kaliningrad", start: 6051820, end: 6053313 }, { filename: "/pglite/share/postgresql/timezone/Europe/Kiev", start: 6053313, end: 6055433 }, { filename: "/pglite/share/postgresql/timezone/Europe/Kirov", start: 6055433, end: 6056618 }, { filename: "/pglite/share/postgresql/timezone/Europe/Kyiv", start: 6056618, end: 6058738 }, { filename: "/pglite/share/postgresql/timezone/Europe/Lisbon", start: 6058738, end: 6062265 }, { filename: "/pglite/share/postgresql/timezone/Europe/Ljubljana", start: 6062265, end: 6064185 }, { filename: "/pglite/share/postgresql/timezone/Europe/London", start: 6064185, end: 6067849 }, { filename: "/pglite/share/postgresql/timezone/Europe/Luxembourg", start: 6067849, end: 6070782 }, { filename: "/pglite/share/postgresql/timezone/Europe/Madrid", start: 6070782, end: 6073396 }, { filename: "/pglite/share/postgresql/timezone/Europe/Malta", start: 6073396, end: 6076016 }, { filename: "/pglite/share/postgresql/timezone/Europe/Mariehamn", start: 6076016, end: 6077916 }, { filename: "/pglite/share/postgresql/timezone/Europe/Minsk", start: 6077916, end: 6079237 }, { filename: "/pglite/share/postgresql/timezone/Europe/Monaco", start: 6079237, end: 6082199 }, { filename: "/pglite/share/postgresql/timezone/Europe/Moscow", start: 6082199, end: 6083734 }, { filename: "/pglite/share/postgresql/timezone/Europe/Nicosia", start: 6083734, end: 6085736 }, { filename: "/pglite/share/postgresql/timezone/Europe/Oslo", start: 6085736, end: 6088034 }, { filename: "/pglite/share/postgresql/timezone/Europe/Paris", start: 6088034, end: 6090996 }, { filename: "/pglite/share/postgresql/timezone/Europe/Podgorica", start: 6090996, end: 6092916 }, { filename: "/pglite/share/postgresql/timezone/Europe/Prague", start: 6092916, end: 6095217 }, { filename: "/pglite/share/postgresql/timezone/Europe/Riga", start: 6095217, end: 6097415 }, { filename: "/pglite/share/postgresql/timezone/Europe/Rome", start: 6097415, end: 6100056 }, { filename: "/pglite/share/postgresql/timezone/Europe/Samara", start: 6100056, end: 6101271 }, { filename: "/pglite/share/postgresql/timezone/Europe/San_Marino", start: 6101271, end: 6103912 }, { filename: "/pglite/share/postgresql/timezone/Europe/Sarajevo", start: 6103912, end: 6105832 }, { filename: "/pglite/share/postgresql/timezone/Europe/Saratov", start: 6105832, end: 6107015 }, { filename: "/pglite/share/postgresql/timezone/Europe/Simferopol", start: 6107015, end: 6108484 }, { filename: "/pglite/share/postgresql/timezone/Europe/Skopje", start: 6108484, end: 6110404 }, { filename: "/pglite/share/postgresql/timezone/Europe/Sofia", start: 6110404, end: 6112481 }, { filename: "/pglite/share/postgresql/timezone/Europe/Stockholm", start: 6112481, end: 6114779 }, { filename: "/pglite/share/postgresql/timezone/Europe/Tallinn", start: 6114779, end: 6116927 }, { filename: "/pglite/share/postgresql/timezone/Europe/Tirane", start: 6116927, end: 6119011 }, { filename: "/pglite/share/postgresql/timezone/Europe/Tiraspol", start: 6119011, end: 6121435 }, { filename: "/pglite/share/postgresql/timezone/Europe/Ulyanovsk", start: 6121435, end: 6122702 }, { filename: "/pglite/share/postgresql/timezone/Europe/Uzhgorod", start: 6122702, end: 6124822 }, { filename: "/pglite/share/postgresql/timezone/Europe/Vaduz", start: 6124822, end: 6126731 }, { filename: "/pglite/share/postgresql/timezone/Europe/Vatican", start: 6126731, end: 6129372 }, { filename: "/pglite/share/postgresql/timezone/Europe/Vienna", start: 6129372, end: 6131572 }, { filename: "/pglite/share/postgresql/timezone/Europe/Vilnius", start: 6131572, end: 6133734 }, { filename: "/pglite/share/postgresql/timezone/Europe/Volgograd", start: 6133734, end: 6134927 }, { filename: "/pglite/share/postgresql/timezone/Europe/Warsaw", start: 6134927, end: 6137581 }, { filename: "/pglite/share/postgresql/timezone/Europe/Zagreb", start: 6137581, end: 6139501 }, { filename: "/pglite/share/postgresql/timezone/Europe/Zaporozhye", start: 6139501, end: 6141621 }, { filename: "/pglite/share/postgresql/timezone/Europe/Zurich", start: 6141621, end: 6143530 }, { filename: "/pglite/share/postgresql/timezone/Factory", start: 6143530, end: 6143646 }, { filename: "/pglite/share/postgresql/timezone/GB", start: 6143646, end: 6147310 }, { filename: "/pglite/share/postgresql/timezone/GB-Eire", start: 6147310, end: 6150974 }, { filename: "/pglite/share/postgresql/timezone/GMT", start: 6150974, end: 6151088 }, { filename: "/pglite/share/postgresql/timezone/GMT+0", start: 6151088, end: 6151202 }, { filename: "/pglite/share/postgresql/timezone/GMT-0", start: 6151202, end: 6151316 }, { filename: "/pglite/share/postgresql/timezone/GMT0", start: 6151316, end: 6151430 }, { filename: "/pglite/share/postgresql/timezone/Greenwich", start: 6151430, end: 6151544 }, { filename: "/pglite/share/postgresql/timezone/HST", start: 6151544, end: 6151873 }, { filename: "/pglite/share/postgresql/timezone/Hongkong", start: 6151873, end: 6153106 }, { filename: "/pglite/share/postgresql/timezone/Iceland", start: 6153106, end: 6153254 }, { filename: "/pglite/share/postgresql/timezone/Indian/Antananarivo", start: 6153254, end: 6153519 }, { filename: "/pglite/share/postgresql/timezone/Indian/Chagos", start: 6153519, end: 6153718 }, { filename: "/pglite/share/postgresql/timezone/Indian/Christmas", start: 6153718, end: 6153917 }, { filename: "/pglite/share/postgresql/timezone/Indian/Cocos", start: 6153917, end: 6154185 }, { filename: "/pglite/share/postgresql/timezone/Indian/Comoro", start: 6154185, end: 6154450 }, { filename: "/pglite/share/postgresql/timezone/Indian/Kerguelen", start: 6154450, end: 6154649 }, { filename: "/pglite/share/postgresql/timezone/Indian/Mahe", start: 6154649, end: 6154814 }, { filename: "/pglite/share/postgresql/timezone/Indian/Maldives", start: 6154814, end: 6155013 }, { filename: "/pglite/share/postgresql/timezone/Indian/Mauritius", start: 6155013, end: 6155254 }, { filename: "/pglite/share/postgresql/timezone/Indian/Mayotte", start: 6155254, end: 6155519 }, { filename: "/pglite/share/postgresql/timezone/Indian/Reunion", start: 6155519, end: 6155684 }, { filename: "/pglite/share/postgresql/timezone/Iran", start: 6155684, end: 6156946 }, { filename: "/pglite/share/postgresql/timezone/Israel", start: 6156946, end: 6159334 }, { filename: "/pglite/share/postgresql/timezone/Jamaica", start: 6159334, end: 6159816 }, { filename: "/pglite/share/postgresql/timezone/Japan", start: 6159816, end: 6160125 }, { filename: "/pglite/share/postgresql/timezone/Kwajalein", start: 6160125, end: 6160441 }, { filename: "/pglite/share/postgresql/timezone/Libya", start: 6160441, end: 6161066 }, { filename: "/pglite/share/postgresql/timezone/MET", start: 6161066, end: 6163999 }, { filename: "/pglite/share/postgresql/timezone/MST", start: 6163999, end: 6164359 }, { filename: "/pglite/share/postgresql/timezone/MST7MDT", start: 6164359, end: 6166607 }, { filename: "/pglite/share/postgresql/timezone/Mexico/BajaNorte", start: 6166607, end: 6169513 }, { filename: "/pglite/share/postgresql/timezone/Mexico/BajaSur", start: 6169513, end: 6170573 }, { filename: "/pglite/share/postgresql/timezone/Mexico/General", start: 6170573, end: 6171795 }, { filename: "/pglite/share/postgresql/timezone/NZ", start: 6171795, end: 6174232 }, { filename: "/pglite/share/postgresql/timezone/NZ-CHAT", start: 6174232, end: 6176300 }, { filename: "/pglite/share/postgresql/timezone/Navajo", start: 6176300, end: 6178760 }, { filename: "/pglite/share/postgresql/timezone/PRC", start: 6178760, end: 6179321 }, { filename: "/pglite/share/postgresql/timezone/PST8PDT", start: 6179321, end: 6181569 }, { filename: "/pglite/share/postgresql/timezone/Pacific/Apia", start: 6181569, end: 6182181 }, { filename: "/pglite/share/postgresql/timezone/Pacific/Auckland", start: 6182181, end: 6184618 }, { filename: "/pglite/share/postgresql/timezone/Pacific/Bougainville", start: 6184618, end: 6184886 }, { filename: "/pglite/share/postgresql/timezone/Pacific/Chatham", start: 6184886, end: 6186954 }, { filename: "/pglite/share/postgresql/timezone/Pacific/Chuuk", start: 6186954, end: 6187140 }, { filename: "/pglite/share/postgresql/timezone/Pacific/Easter", start: 6187140, end: 6189373 }, { filename: "/pglite/share/postgresql/timezone/Pacific/Efate", start: 6189373, end: 6189911 }, { filename: "/pglite/share/postgresql/timezone/Pacific/Enderbury", start: 6189911, end: 6190145 }, { filename: "/pglite/share/postgresql/timezone/Pacific/Fakaofo", start: 6190145, end: 6190345 }, { filename: "/pglite/share/postgresql/timezone/Pacific/Fiji", start: 6190345, end: 6190923 }, { filename: "/pglite/share/postgresql/timezone/Pacific/Funafuti", start: 6190923, end: 6191089 }, { filename: "/pglite/share/postgresql/timezone/Pacific/Galapagos", start: 6191089, end: 6191327 }, { filename: "/pglite/share/postgresql/timezone/Pacific/Gambier", start: 6191327, end: 6191491 }, { filename: "/pglite/share/postgresql/timezone/Pacific/Guadalcanal", start: 6191491, end: 6191657 }, { filename: "/pglite/share/postgresql/timezone/Pacific/Guam", start: 6191657, end: 6192151 }, { filename: "/pglite/share/postgresql/timezone/Pacific/Honolulu", start: 6192151, end: 6192480 }, { filename: "/pglite/share/postgresql/timezone/Pacific/Johnston", start: 6192480, end: 6192809 }, { filename: "/pglite/share/postgresql/timezone/Pacific/Kanton", start: 6192809, end: 6193043 }, { filename: "/pglite/share/postgresql/timezone/Pacific/Kiritimati", start: 6193043, end: 6193281 }, { filename: "/pglite/share/postgresql/timezone/Pacific/Kosrae", start: 6193281, end: 6193632 }, { filename: "/pglite/share/postgresql/timezone/Pacific/Kwajalein", start: 6193632, end: 6193948 }, { filename: "/pglite/share/postgresql/timezone/Pacific/Majuro", start: 6193948, end: 6194114 }, { filename: "/pglite/share/postgresql/timezone/Pacific/Marquesas", start: 6194114, end: 6194287 }, { filename: "/pglite/share/postgresql/timezone/Pacific/Midway", start: 6194287, end: 6194462 }, { filename: "/pglite/share/postgresql/timezone/Pacific/Nauru", start: 6194462, end: 6194714 }, { filename: "/pglite/share/postgresql/timezone/Pacific/Niue", start: 6194714, end: 6194917 }, { filename: "/pglite/share/postgresql/timezone/Pacific/Norfolk", start: 6194917, end: 6195797 }, { filename: "/pglite/share/postgresql/timezone/Pacific/Noumea", start: 6195797, end: 6196101 }, { filename: "/pglite/share/postgresql/timezone/Pacific/Pago_Pago", start: 6196101, end: 6196276 }, { filename: "/pglite/share/postgresql/timezone/Pacific/Palau", start: 6196276, end: 6196456 }, { filename: "/pglite/share/postgresql/timezone/Pacific/Pitcairn", start: 6196456, end: 6196658 }, { filename: "/pglite/share/postgresql/timezone/Pacific/Pohnpei", start: 6196658, end: 6196824 }, { filename: "/pglite/share/postgresql/timezone/Pacific/Ponape", start: 6196824, end: 6196990 }, { filename: "/pglite/share/postgresql/timezone/Pacific/Port_Moresby", start: 6196990, end: 6197176 }, { filename: "/pglite/share/postgresql/timezone/Pacific/Rarotonga", start: 6197176, end: 6197779 }, { filename: "/pglite/share/postgresql/timezone/Pacific/Saipan", start: 6197779, end: 6198273 }, { filename: "/pglite/share/postgresql/timezone/Pacific/Samoa", start: 6198273, end: 6198448 }, { filename: "/pglite/share/postgresql/timezone/Pacific/Tahiti", start: 6198448, end: 6198613 }, { filename: "/pglite/share/postgresql/timezone/Pacific/Tarawa", start: 6198613, end: 6198779 }, { filename: "/pglite/share/postgresql/timezone/Pacific/Tongatapu", start: 6198779, end: 6199151 }, { filename: "/pglite/share/postgresql/timezone/Pacific/Truk", start: 6199151, end: 6199337 }, { filename: "/pglite/share/postgresql/timezone/Pacific/Wake", start: 6199337, end: 6199503 }, { filename: "/pglite/share/postgresql/timezone/Pacific/Wallis", start: 6199503, end: 6199669 }, { filename: "/pglite/share/postgresql/timezone/Pacific/Yap", start: 6199669, end: 6199855 }, { filename: "/pglite/share/postgresql/timezone/Poland", start: 6199855, end: 6202509 }, { filename: "/pglite/share/postgresql/timezone/Portugal", start: 6202509, end: 6206036 }, { filename: "/pglite/share/postgresql/timezone/ROC", start: 6206036, end: 6206797 }, { filename: "/pglite/share/postgresql/timezone/ROK", start: 6206797, end: 6207414 }, { filename: "/pglite/share/postgresql/timezone/Singapore", start: 6207414, end: 6207829 }, { filename: "/pglite/share/postgresql/timezone/Turkey", start: 6207829, end: 6209776 }, { filename: "/pglite/share/postgresql/timezone/UCT", start: 6209776, end: 6209890 }, { filename: "/pglite/share/postgresql/timezone/US/Alaska", start: 6209890, end: 6212261 }, { filename: "/pglite/share/postgresql/timezone/US/Aleutian", start: 6212261, end: 6214617 }, { filename: "/pglite/share/postgresql/timezone/US/Arizona", start: 6214617, end: 6214977 }, { filename: "/pglite/share/postgresql/timezone/US/Central", start: 6214977, end: 6218569 }, { filename: "/pglite/share/postgresql/timezone/US/East-Indiana", start: 6218569, end: 6220251 }, { filename: "/pglite/share/postgresql/timezone/US/Eastern", start: 6220251, end: 6223803 }, { filename: "/pglite/share/postgresql/timezone/US/Hawaii", start: 6223803, end: 6224132 }, { filename: "/pglite/share/postgresql/timezone/US/Indiana-Starke", start: 6224132, end: 6226576 }, { filename: "/pglite/share/postgresql/timezone/US/Michigan", start: 6226576, end: 6228806 }, { filename: "/pglite/share/postgresql/timezone/US/Mountain", start: 6228806, end: 6231266 }, { filename: "/pglite/share/postgresql/timezone/US/Pacific", start: 6231266, end: 6234118 }, { filename: "/pglite/share/postgresql/timezone/US/Samoa", start: 6234118, end: 6234293 }, { filename: "/pglite/share/postgresql/timezone/UTC", start: 6234293, end: 6234407 }, { filename: "/pglite/share/postgresql/timezone/Universal", start: 6234407, end: 6234521 }, { filename: "/pglite/share/postgresql/timezone/W-SU", start: 6234521, end: 6236056 }, { filename: "/pglite/share/postgresql/timezone/WET", start: 6236056, end: 6239583 }, { filename: "/pglite/share/postgresql/timezone/Zulu", start: 6239583, end: 6239697 }, { filename: "/pglite/share/postgresql/timezonesets/Africa.txt", start: 6239697, end: 6246670 }, { filename: "/pglite/share/postgresql/timezonesets/America.txt", start: 6246670, end: 6257677 }, { filename: "/pglite/share/postgresql/timezonesets/Antarctica.txt", start: 6257677, end: 6258811 }, { filename: "/pglite/share/postgresql/timezonesets/Asia.txt", start: 6258811, end: 6267122 }, { filename: "/pglite/share/postgresql/timezonesets/Atlantic.txt", start: 6267122, end: 6270655 }, { filename: "/pglite/share/postgresql/timezonesets/Australia", start: 6270655, end: 6271790 }, { filename: "/pglite/share/postgresql/timezonesets/Australia.txt", start: 6271790, end: 6275174 }, { filename: "/pglite/share/postgresql/timezonesets/Default", start: 6275174, end: 6302388 }, { filename: "/pglite/share/postgresql/timezonesets/Etc.txt", start: 6302388, end: 6303638 }, { filename: "/pglite/share/postgresql/timezonesets/Europe.txt", start: 6303638, end: 6312384 }, { filename: "/pglite/share/postgresql/timezonesets/India", start: 6312384, end: 6312977 }, { filename: "/pglite/share/postgresql/timezonesets/Indian.txt", start: 6312977, end: 6314238 }, { filename: "/pglite/share/postgresql/timezonesets/Pacific.txt", start: 6314238, end: 6318006 }, { filename: "/pglite/share/postgresql/tsearch_data/danish.stop", start: 6318006, end: 6318430 }, { filename: "/pglite/share/postgresql/tsearch_data/dutch.stop", start: 6318430, end: 6318883 }, { filename: "/pglite/share/postgresql/tsearch_data/english.stop", start: 6318883, end: 6319505 }, { filename: "/pglite/share/postgresql/tsearch_data/finnish.stop", start: 6319505, end: 6321084 }, { filename: "/pglite/share/postgresql/tsearch_data/french.stop", start: 6321084, end: 6321889 }, { filename: "/pglite/share/postgresql/tsearch_data/german.stop", start: 6321889, end: 6323238 }, { filename: "/pglite/share/postgresql/tsearch_data/hungarian.stop", start: 6323238, end: 6324465 }, { filename: "/pglite/share/postgresql/tsearch_data/hunspell_sample.affix", start: 6324465, end: 6324708 }, { filename: "/pglite/share/postgresql/tsearch_data/hunspell_sample_long.affix", start: 6324708, end: 6325341 }, { filename: "/pglite/share/postgresql/tsearch_data/hunspell_sample_long.dict", start: 6325341, end: 6325439 }, { filename: "/pglite/share/postgresql/tsearch_data/hunspell_sample_num.affix", start: 6325439, end: 6325901 }, { filename: "/pglite/share/postgresql/tsearch_data/hunspell_sample_num.dict", start: 6325901, end: 6326030 }, { filename: "/pglite/share/postgresql/tsearch_data/ispell_sample.affix", start: 6326030, end: 6326495 }, { filename: "/pglite/share/postgresql/tsearch_data/ispell_sample.dict", start: 6326495, end: 6326576 }, { filename: "/pglite/share/postgresql/tsearch_data/italian.stop", start: 6326576, end: 6328230 }, { filename: "/pglite/share/postgresql/tsearch_data/nepali.stop", start: 6328230, end: 6332491 }, { filename: "/pglite/share/postgresql/tsearch_data/norwegian.stop", start: 6332491, end: 6333342 }, { filename: "/pglite/share/postgresql/tsearch_data/portuguese.stop", start: 6333342, end: 6334609 }, { filename: "/pglite/share/postgresql/tsearch_data/russian.stop", start: 6334609, end: 6335844 }, { filename: "/pglite/share/postgresql/tsearch_data/spanish.stop", start: 6335844, end: 6338022 }, { filename: "/pglite/share/postgresql/tsearch_data/swedish.stop", start: 6338022, end: 6338581 }, { filename: "/pglite/share/postgresql/tsearch_data/synonym_sample.syn", start: 6338581, end: 6338654 }, { filename: "/pglite/share/postgresql/tsearch_data/thesaurus_sample.ths", start: 6338654, end: 6339127 }, { filename: "/pglite/share/postgresql/tsearch_data/turkish.stop", start: 6339127, end: 6339387 }], remote_package_size: 6339387 });
    }
  })();
  var programArgs = [], thisProgram = "./this.program", quit_ = (e, t2) => {
    throw t2;
  }, _scriptName = import.meta.url, scriptDirectory = "";
  function locateFile(e) {
    return Module.locateFile ? Module.locateFile(e, scriptDirectory) : scriptDirectory + e;
  }
  var readAsync, readBinary;
  if (ENVIRONMENT_IS_NODE) {
    var fs = require("node:fs");
    _scriptName.startsWith("file:") && (scriptDirectory = require("node:path").dirname(require("node:url").fileURLToPath(_scriptName)) + "/"), readBinary = (e) => {
      e = isFileURI(e) ? new URL(e) : e;
      var t2 = fs.readFileSync(e);
      return t2;
    }, readAsync = async (e, t2 = true) => {
      e = isFileURI(e) ? new URL(e) : e;
      var _2 = fs.readFileSync(e, t2 ? void 0 : "utf8");
      return _2;
    }, process.argv.length > 1 && (thisProgram = process.argv[1].replace(/\\/g, "/")), programArgs = process.argv.slice(2), quit_ = (e, t2) => {
      throw process.exitCode = e, t2;
    };
  } else if (ENVIRONMENT_IS_WEB || ENVIRONMENT_IS_WORKER) {
    try {
      scriptDirectory = new URL(".", _scriptName).href;
    } catch {
    }
    ENVIRONMENT_IS_WORKER && (readBinary = (e) => {
      var t2 = new XMLHttpRequest();
      return t2.open("GET", e, false), t2.responseType = "arraybuffer", t2.send(null), new Uint8Array(t2.response);
    }), readAsync = async (e) => {
      var t2 = await fetch(e, { credentials: "same-origin" });
      if (t2.ok) return t2.arrayBuffer();
      throw new Error(t2.status + " : " + t2.url);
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
      var e = Module.INITIAL_MEMORY || 134217728;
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
    runtimeInitialized = true, callRuntimeCallbacks(__RELOC_FUNCS__), !Module.noFSInit && !FS.initialized && FS.init(), TTY.init(), SOCKFS.root = FS.mount(SOCKFS, {}, null), PIPEFS.root = FS.mount(PIPEFS, {}, null), wasmExports.__wasm_call_ctors(), callRuntimeCallbacks(onPostCtors), FS.ignorePermissions = false;
  }
  function exitRuntime() {
    ___funcs_on_exit(), FS.quit(), TTY.shutdown(), IDBFS.quit(), clearTimers(), runtimeExited = true;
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
    return Module.locateFile ? locateFile("pglite.wasm") : new URL("pglite.wasm", import.meta.url).href;
  }
  function getBinarySync(e) {
    if (readBinary) return readBinary(e);
    throw "both async and sync fetching of the wasm failed";
  }
  async function getWasmBinary(e) {
    if (!wasmBinary) try {
      var t2 = await readAsync(e);
      return new Uint8Array(t2);
    } catch {
    }
    return getBinarySync(e);
  }
  async function instantiateArrayBuffer(e, t2) {
    try {
      var _2 = await getWasmBinary(e), r = await WebAssembly.instantiate(_2, t2);
      return r;
    } catch (n) {
      err(`failed to asynchronously prepare wasm: ${n}`), abort(n);
    }
  }
  async function instantiateAsync(e, t2, _2) {
    if (!e && !ENVIRONMENT_IS_NODE) try {
      var r = fetch(t2, { credentials: "same-origin" }), n = await WebAssembly.instantiateStreaming(r, _2);
      return n;
    } catch (a) {
      err(`wasm streaming compile failed: ${a}`), err("falling back to ArrayBuffer instantiation");
    }
    return instantiateArrayBuffer(t2, _2);
  }
  function getWasmImports() {
    var e = new Proxy(/* @__PURE__ */ new Set([]), GOTHandler), t2 = { env: wasmImports, wasi_snapshot_preview1: wasmImports, "GOT.mem": e, "GOT.func": e };
    return t2;
  }
  async function createWasm() {
    async function e(a, i) {
      wasmExports = a.exports;
      var l = wasmExports;
      mergeLibSymbols(wasmExports, "main");
      var o3 = getDylinkMetadata(i);
      return o3.neededDynlibs && (dynamicLibraries = o3.neededDynlibs.concat(dynamicLibraries)), assignWasmExports(wasmExports), updateGOT(l), LDSO.init(), await loadDylibs(), wasmExports;
    }
    var t2 = getWasmImports(), _2 = Module.instantiateWasm;
    if (_2) return new Promise((a) => {
      _2(t2, (i, l) => a(e(i, l)));
    });
    wasmBinaryFile ?? (wasmBinaryFile = findWasmBinary());
    var r = await instantiateAsync(wasmBinary, wasmBinaryFile, t2), n = await (function(a) {
      return e(a.instance, a.module);
    })(r);
    return n;
  }
  class ExitStatus {
    constructor(t2) {
      P(this, "name", "ExitStatus");
      this.message = `Program terminated with exit(${t2})`, this.status = t2;
    }
  }
  var GOT = {}, GOTHandler = { get(e, t2) {
    var _2 = GOT[t2];
    return _2 || (_2 = GOT[t2] = new WebAssembly.Global({ value: "i32", mutable: true }, -1)), e.has(t2) || (_2.required = true), _2;
  } }, HEAP16, HEAP32, HEAP64, HEAP8, HEAPF32, HEAPF64, HEAPU16, HEAPU32, HEAPU64, HEAPU8, callRuntimeCallbacks = (e) => {
    for (; e.length > 0; ) e.shift()(Module);
  }, onPostRuns = [], onPreRuns = [], UTF8Decoder = globalThis.TextDecoder && new TextDecoder(), findStringEnd = (e, t2, _2, r) => {
    var n = t2 + _2;
    if (r) return n;
    for (; e[t2] && !(t2 >= n); ) ++t2;
    return t2;
  }, UTF8ArrayToString = (e, t2 = 0, _2, r) => {
    var n = findStringEnd(e, t2, _2, r);
    if (n - t2 > 16 && e.buffer && UTF8Decoder) return UTF8Decoder.decode(e.subarray(t2, n));
    for (var a = ""; t2 < n; ) {
      var i = e[t2++];
      if (!(i & 128)) {
        a += String.fromCharCode(i);
        continue;
      }
      var l = e[t2++] & 63;
      if ((i & 224) == 192) {
        a += String.fromCharCode((i & 31) << 6 | l);
        continue;
      }
      var o3 = e[t2++] & 63;
      if ((i & 240) == 224 ? i = (i & 15) << 12 | l << 6 | o3 : i = (i & 7) << 18 | l << 12 | o3 << 6 | e[t2++] & 63, i < 65536) a += String.fromCharCode(i);
      else {
        var s2 = i - 65536;
        a += String.fromCharCode(55296 | s2 >> 10, 56320 | s2 & 1023);
      }
    }
    return a;
  }, getDylinkMetadata = (e) => {
    var t2 = 0, _2 = 0;
    function r() {
      return e[t2++];
    }
    function n() {
      for (var M2 = 0, C = 1; ; ) {
        var v3 = e[t2++];
        if (M2 += (v3 & 127) * C, C *= 128, !(v3 & 128)) break;
      }
      return M2;
    }
    function a() {
      var M2 = n();
      return t2 += M2, UTF8ArrayToString(e, t2 - M2, M2);
    }
    function i() {
      for (var M2 = n(), C = []; M2--; ) C.push(a());
      return C;
    }
    function l(M2, C) {
      if (M2) throw new Error(C);
    }
    if (e instanceof WebAssembly.Module) {
      var o3 = WebAssembly.Module.customSections(e, "dylink.0");
      l(!o3.length, "need dylink section"), e = new Uint8Array(o3[0]), _2 = e.length;
    } else {
      var s2 = new Uint32Array(new Uint8Array(e.subarray(0, 24)).buffer), c2 = s2[0] == 1836278016;
      l(!c2, "need to see wasm magic number"), l(e[8], "need the dylink section to be first"), t2 = 9;
      var p2 = n();
      _2 = t2 + p2;
      var d = a();
      l(d !== "dylink.0");
    }
    for (var u3 = { neededDynlibs: [], tlsExports: /* @__PURE__ */ new Set(), weakImports: /* @__PURE__ */ new Set(), runtimePaths: [] }; t2 < _2; ) {
      var f = r(), m3 = n();
      if (f === 1) u3.memorySize = n(), u3.memoryAlign = n(), u3.tableSize = n(), u3.tableAlign = n();
      else if (f === 2) u3.neededDynlibs = i();
      else if (f === 3) for (var S2 = n(); S2--; ) {
        var b2 = a(), k2 = n();
        k2 & 256 && u3.tlsExports.add(b2);
      }
      else if (f === 4) for (S2 = n(); S2--; ) a(), b2 = a(), k2 = n(), (k2 & 3) == 1 && u3.weakImports.add(b2);
      else if (f === 5) u3.runtimePaths = i();
      else if (f === 6) {
        var P4 = a();
        l(P4 !== "wasm32", `incorrect architecture (${P4} vs wasm32)`);
      } else t2 += m3;
    }
    return u3;
  };
  function getValue(e, t2 = "i8") {
    switch (t2.endsWith("*") && (t2 = "*"), t2) {
      case "i1":
        return HEAP8[e];
      case "i8":
        return HEAP8[e];
      case "i16":
        return HEAP16[e >> 1];
      case "i32":
        return HEAP32[e >> 2];
      case "i64":
        return HEAP64[e >> 3];
      case "float":
        return HEAPF32[e >> 2];
      case "double":
        return HEAPF64[e >> 3];
      case "*":
        return HEAPU32[e >> 2];
      default:
        abort(`invalid type for getValue: ${t2}`);
    }
  }
  var newDSO = (e, t2, _2) => {
    var r = { refcount: 1 / 0, name: e, exports: _2, global: true };
    return LDSO.loadedLibsByName[e] = r, t2 != null && (LDSO.loadedLibsByHandle[t2] = r), r;
  }, LDSO = { loadedLibsByName: {}, loadedLibsByHandle: {}, init() {
    newDSO("__main__", 0, wasmImports);
  } }, alignMemory = (e, t2) => Math.ceil(e / t2) * t2, getMemory = (e) => {
    if (runtimeInitialized) return _calloc(e, 1);
    var t2 = ___heap_base, _2 = t2 + alignMemory(e, 16);
    ___heap_base = _2;
    var r = _emscripten_get_sbrk_ptr();
    return HEAPU32[r >> 2] = _2, t2;
  }, isInternalSym = (e) => ["memory", "__memory_base", "__table_base", "__stack_pointer", "__indirect_function_table", "__cpp_exception", "__c_longjmp", "__wasm_apply_data_relocs", "__dso_handle", "__tls_size", "__tls_align", "__set_stack_limits", "_emscripten_tls_init", "__wasm_init_tls", "__wasm_call_ctors", "__start_em_asm", "__stop_em_asm", "__start_em_js", "__stop_em_js"].includes(e) || e.startsWith("__em_js__"), wasmTableMirror = [], getWasmTableEntry = (e) => {
    var t2 = wasmTableMirror[e];
    return t2 || (wasmTableMirror[e] = t2 = wasmTable.get(e)), t2;
  }, updateTableMap = (e, t2) => {
    if (functionsInTableMap) for (var _2 = e; _2 < e + t2; _2++) {
      var r = getWasmTableEntry(_2);
      r && functionsInTableMap.set(r, _2);
    }
  }, functionsInTableMap, getFunctionAddress = (e) => (functionsInTableMap || (functionsInTableMap = /* @__PURE__ */ new WeakMap(), updateTableMap(0, wasmTable.length)), functionsInTableMap.get(e) || 0), freeTableIndexes = [], getEmptyTableSlot = () => freeTableIndexes.length ? freeTableIndexes.pop() : wasmTable.grow(1), setWasmTableEntry = (e, t2) => {
    wasmTable.set(e, t2), wasmTableMirror[e] = wasmTable.get(e);
  }, uleb128EncodeWithLen = (e) => {
    let t2 = e.length;
    return [t2 % 128 | 128, t2 >> 7, ...e];
  }, wasmTypeCodes = { i: 127, p: 127, j: 126, f: 125, d: 124, e: 111 }, generateTypePack = (e) => uleb128EncodeWithLen(Array.from(e, (t2) => {
    var _2 = wasmTypeCodes[t2];
    return _2;
  })), convertJsFunctionToWasm = (e, t2) => {
    var _2 = Uint8Array.of(0, 97, 115, 109, 1, 0, 0, 0, 1, ...uleb128EncodeWithLen([1, 96, ...generateTypePack(t2.slice(1)), ...generateTypePack(t2[0] === "v" ? "" : t2[0])]), 2, 7, 1, 1, 101, 1, 102, 0, 0, 7, 5, 1, 1, 102, 0, 0), r = new WebAssembly.Module(_2), n = new WebAssembly.Instance(r, { e: { f: e } }), a = n.exports.f;
    return a;
  }, addFunction = (e, t2) => {
    var _2 = getFunctionAddress(e);
    if (_2) return _2;
    var r = getEmptyTableSlot();
    try {
      setWasmTableEntry(r, e);
    } catch (a) {
      if (!(a instanceof TypeError)) throw a;
      var n = convertJsFunctionToWasm(e, t2);
      setWasmTableEntry(r, n);
    }
    return functionsInTableMap.set(e, r), r;
  }, updateGOT = (e, t2) => {
    for (var _2 in e) if (!isInternalSym(_2)) {
      var r = e[_2], n = GOT[_2] && GOT[_2].value != -1;
      if (t2 || !n) {
        var a;
        if (typeof r == "function") a = addFunction(r);
        else if (typeof r.value == "number") a = r;
        else continue;
        GOT[_2] ?? (GOT[_2] = new WebAssembly.Global({ value: "i32", mutable: true })), GOT[_2].value = a;
      }
    }
  }, isImmutableGlobal = (e) => {
    if (e instanceof WebAssembly.Global) try {
      e.value = e.value;
    } catch {
      return true;
    }
    return false;
  }, relocateExports = (e, t2 = 0) => {
    function _2(a, i) {
      return isImmutableGlobal(i) ? new WebAssembly.Global({ value: "i32" }, i.value + t2) : i;
    }
    var r = {};
    for (var n in e) r[n] = _2(0, e[n]);
    return r;
  }, isSymbolDefined = (e) => {
    var t2 = wasmImports[e];
    return !(!t2 || t2.stub);
  }, createNamedFunction = (e, t2) => Object.defineProperty(t2, "name", { value: e }), dynCall = (e, t2, _2 = []) => {
    var r = getWasmTableEntry(t2), n = r(..._2);
    return /* @__PURE__ */ (function(a) {
      return a;
    })(n);
  }, stackSave = () => _emscripten_stack_get_current(), stackRestore = (e) => __emscripten_stack_restore(e), createInvokeFunction = (e) => (t2, ..._2) => {
    var r = stackSave();
    try {
      return dynCall(e, t2, _2);
    } catch (n) {
      if (stackRestore(r), !(n instanceof EmscriptenEH)) throw n;
      if (_setThrew(1, 0), e[0] == "j") return 0n;
    }
  }, resolveGlobalSymbol = (e) => {
    var t2;
    return isSymbolDefined(e) ? t2 = wasmImports[e] : e.startsWith("invoke_") && (t2 = wasmImports[e] = createNamedFunction(e, createInvokeFunction(e.split("_")[1]))), { sym: t2, name: e };
  }, onPostCtors = [], addOnPostCtor = (e) => {
    onPostCtors.push(e);
  }, UTF8ToString = (e, t2, _2) => e ? UTF8ArrayToString(HEAPU8, e, t2, _2) : "", loadWebAssemblyModule = (binary, flags, libName, localScope, handle) => {
    var metadata = getDylinkMetadata(binary);
    function loadModule() {
      var memAlign = Math.pow(2, metadata.memoryAlign), memoryBase = metadata.memorySize ? alignMemory(getMemory(metadata.memorySize + memAlign), memAlign) : 0, tableBase = metadata.tableSize ? wasmTable.length : 0;
      handle && (HEAP8[handle + 8] = 1, HEAPU32[handle + 12 >> 2] = memoryBase, HEAP32[handle + 16 >> 2] = metadata.memorySize, HEAPU32[handle + 20 >> 2] = tableBase, HEAP32[handle + 24 >> 2] = metadata.tableSize), metadata.tableSize && wasmTable.grow(metadata.tableSize);
      var moduleExports;
      function resolveSymbol(e) {
        var t2 = resolveGlobalSymbol(e).sym;
        return !t2 && localScope && (t2 = localScope[e]), t2 || (t2 = moduleExports[e]), t2;
      }
      var proxyHandler = { get(e, t2) {
        switch (t2) {
          case "__memory_base":
            return memoryBase;
          case "__table_base":
            return tableBase;
        }
        if (t2 in wasmImports && !wasmImports[t2].stub) {
          var _2 = wasmImports[t2];
          return _2;
        }
        if (!(t2 in e)) {
          var r;
          e[t2] = (...n) => (r || (r = resolveSymbol(t2)), r(...n));
        }
        return e[t2];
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
    if (flags = { ...flags, rpath: { parentLibPath: libName, paths: metadata.runtimePaths } }, flags.loadAsync) return metadata.neededDynlibs.reduce((e, t2) => e.then(() => (t2 = findLibraryFS(t2, flags.rpath) ?? t2, loadDynamicLibrary(t2, flags, localScope))), Promise.resolve()).then(loadModule);
    for (var needed of metadata.neededDynlibs) needed = findLibraryFS(needed, flags.rpath) ?? needed, loadDynamicLibrary(needed, flags, localScope);
    return loadModule();
  }, mergeLibSymbols = (e) => {
    for (var [t2, _2] of Object.entries(e)) {
      let r = (a) => {
        isSymbolDefined(a) || (wasmImports[a] = _2);
      };
      r(t2);
      let n = "__main_argc_argv";
      t2 == "main" && r(n), t2 == n && r("main");
    }
  }, asyncLoad = async (e) => {
    var t2 = await readAsync(e);
    return new Uint8Array(t2);
  }, preloadPlugins = [], registerWasmPlugin = () => {
    var e = { canHandle: (t2) => !Module.noWasmDecoding && t2.endsWith(".so"), handle: async (t2, _2) => {
      try {
        var r = await loadWebAssemblyModule(t2, { loadAsync: true, nodelete: true }, _2, {});
      } catch (n) {
        throw new Error(`failed to instantiate wasm: ${_2}: ${n}`);
      }
      return preloadedWasm[_2] = r, t2;
    } };
    preloadPlugins.push(e);
  }, preloadedWasm = {}, PATH = { isAbs: (e) => e.charAt(0) === "/", splitPath: (e) => /^(\/?|)([\s\S]*?)((?:\.{1,2}|[^\/]+?|)(\.[^.\/]*|))(?:[\/]*)$/.exec(e).slice(1), normalizeArray: (e, t2) => {
    for (var _2 = 0, r = e.length - 1; r >= 0; r--) {
      var n = e[r];
      n === "." ? e.splice(r, 1) : n === ".." ? (e.splice(r, 1), _2++) : _2 && (e.splice(r, 1), _2--);
    }
    if (t2) for (; _2; _2--) e.unshift("..");
    return e;
  }, normalize: (e) => {
    var t2 = PATH.isAbs(e), _2 = e.slice(-1) === "/";
    return e = PATH.normalizeArray(e.split("/").filter((r) => !!r), !t2).join("/"), !e && !t2 && (e = "."), e && _2 && (e += "/"), (t2 ? "/" : "") + e;
  }, dirname: (e) => {
    var t2 = PATH.splitPath(e), _2 = t2[0], r = t2[1];
    return !_2 && !r ? "." : (r && (r = r.slice(0, -1)), _2 + r);
  }, basename: (e) => e && e.match(/([^\/]+|\/)\/*$/)[1], join: (...e) => PATH.normalize(e.join("/")), join2: (e, t2) => PATH.normalize(e + "/" + t2) }, replaceORIGIN = (e, t2) => {
    if (t2.startsWith("$ORIGIN")) {
      var _2 = PATH.dirname(e);
      return t2.replace("$ORIGIN", _2);
    }
    return t2;
  }, withStackSave = (e) => {
    var t2 = stackSave(), _2 = e();
    return stackRestore(t2), _2;
  }, stackAlloc = (e) => __emscripten_stack_alloc(e), lengthBytesUTF8 = (e) => {
    for (var t2 = 0, _2 = 0; _2 < e.length; ++_2) {
      var r = e.charCodeAt(_2);
      r <= 127 ? t2++ : r <= 2047 ? t2 += 2 : r >= 55296 && r <= 57343 ? (t2 += 4, ++_2) : t2 += 3;
    }
    return t2;
  }, stringToUTF8Array = (e, t2, _2, r) => {
    if (!(r > 0)) return 0;
    for (var n = _2, a = _2 + r - 1, i = 0; i < e.length; ++i) {
      var l = e.codePointAt(i);
      if (l <= 127) {
        if (_2 >= a) break;
        t2[_2++] = l;
      } else if (l <= 2047) {
        if (_2 + 1 >= a) break;
        t2[_2++] = 192 | l >> 6, t2[_2++] = 128 | l & 63;
      } else if (l <= 65535) {
        if (_2 + 2 >= a) break;
        t2[_2++] = 224 | l >> 12, t2[_2++] = 128 | l >> 6 & 63, t2[_2++] = 128 | l & 63;
      } else {
        if (_2 + 3 >= a) break;
        t2[_2++] = 240 | l >> 18, t2[_2++] = 128 | l >> 12 & 63, t2[_2++] = 128 | l >> 6 & 63, t2[_2++] = 128 | l & 63, i++;
      }
    }
    return t2[_2] = 0, _2 - n;
  }, stringToUTF8 = (e, t2, _2) => stringToUTF8Array(e, HEAPU8, t2, _2), stringToUTF8OnStack = (e) => {
    var t2 = lengthBytesUTF8(e) + 1, _2 = stackAlloc(t2);
    return stringToUTF8(e, _2, t2), _2;
  }, initRandomFill = () => {
    if (ENVIRONMENT_IS_NODE) {
      var e = require("node:crypto");
      return (t2) => (e.randomFillSync(t2), 0);
    }
    return (t2) => (crypto.getRandomValues(t2), 0);
  }, randomFill = (e) => (randomFill = initRandomFill())(e), PATH_FS = { resolve: (...e) => {
    for (var t2 = "", _2 = false, r = e.length - 1; r >= -1 && !_2; r--) {
      var n = r >= 0 ? e[r] : FS.cwd();
      if (typeof n != "string") throw new TypeError("Arguments to path.resolve must be strings");
      if (!n) return "";
      t2 = n + "/" + t2, _2 = PATH.isAbs(n);
    }
    return t2 = PATH.normalizeArray(t2.split("/").filter((a) => !!a), !_2).join("/"), (_2 ? "/" : "") + t2 || ".";
  }, relative: (e, t2) => {
    e = PATH_FS.resolve(e).slice(1), t2 = PATH_FS.resolve(t2).slice(1);
    function _2(s2) {
      for (var c2 = 0; c2 < s2.length && s2[c2] === ""; c2++) ;
      for (var p2 = s2.length - 1; p2 >= 0 && s2[p2] === ""; p2--) ;
      return c2 > p2 ? [] : s2.slice(c2, p2 - c2 + 1);
    }
    for (var r = _2(e.split("/")), n = _2(t2.split("/")), a = Math.min(r.length, n.length), i = a, l = 0; l < a; l++) if (r[l] !== n[l]) {
      i = l;
      break;
    }
    var o3 = [];
    for (l = i; l < r.length; l++) o3.push("..");
    return o3 = o3.concat(n.slice(i)), o3.join("/");
  } }, FS_stdin_getChar_buffer = [], intArrayFromString = (e, t2, _2) => {
    var r = _2 > 0 ? _2 : lengthBytesUTF8(e) + 1, n = new Array(r), a = stringToUTF8Array(e, n, 0, n.length);
    return t2 && (n.length = a), n;
  }, FS_stdin_getChar = () => {
    if (!FS_stdin_getChar_buffer.length) {
      var e = null;
      if (ENVIRONMENT_IS_NODE) {
        var t2 = Buffer.alloc(256), _2 = 0;
        try {
          _2 = fs.readSync(process.stdin.fd, t2, 0, 256);
        } catch (r) {
          if (r.toString().includes("EOF")) _2 = 0;
          else throw r;
        }
        _2 > 0 && (e = t2.toString("utf-8", 0, _2));
      } else globalThis.window?.prompt && (e = window.prompt("Input: "), e !== null && (e += `
`));
      if (!e) return null;
      FS_stdin_getChar_buffer = intArrayFromString(e, true);
    }
    return FS_stdin_getChar_buffer.shift();
  }, TTY = { ttys: [], init() {
  }, shutdown() {
  }, register(e, t2) {
    TTY.ttys[e] = { input: [], output: [], ops: t2 }, FS.registerDevice(e, TTY.stream_ops);
  }, stream_ops: { open(e) {
    var t2 = TTY.ttys[e.node.rdev];
    if (!t2) throw new FS.ErrnoError(43);
    e.tty = t2, e.seekable = false;
  }, close(e) {
    e.tty.ops.fsync(e.tty);
  }, fsync(e) {
    e.tty.ops.fsync(e.tty);
  }, read(e, t2, _2, r, n) {
    if (!e.tty || !e.tty.ops.get_char) throw new FS.ErrnoError(60);
    for (var a = 0, i = 0; i < r; i++) {
      var l;
      try {
        l = e.tty.ops.get_char(e.tty);
      } catch {
        throw new FS.ErrnoError(29);
      }
      if (l === void 0 && !a) throw new FS.ErrnoError(6);
      if (l == null || (a++, t2[_2 + i] = l, l === 10)) break;
    }
    return a && (e.node.atime = Date.now()), a;
  }, write(e, t2, _2, r, n) {
    if (!e.tty || !e.tty.ops.put_char) throw new FS.ErrnoError(60);
    try {
      for (var a = 0; a < r; a++) e.tty.ops.put_char(e.tty, t2[_2 + a]);
    } catch {
      throw new FS.ErrnoError(29);
    }
    return r && (e.node.mtime = e.node.ctime = Date.now()), a;
  } }, default_tty_ops: { get_char(e) {
    return FS_stdin_getChar();
  }, put_char(e, t2) {
    t2 === null || t2 === 10 ? (out(UTF8ArrayToString(e.output)), e.output = []) : t2 != 0 && e.output.push(t2);
  }, fsync(e) {
    e.output?.length > 0 && (out(UTF8ArrayToString(e.output)), e.output = []);
  }, ioctl_tcgets(e) {
    return { c_iflag: 25856, c_oflag: 5, c_cflag: 191, c_lflag: 35387, c_cc: [3, 28, 127, 21, 4, 0, 1, 0, 17, 19, 26, 0, 18, 15, 23, 22, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0] };
  }, ioctl_tcsets(e, t2, _2) {
    return 0;
  }, ioctl_tiocgwinsz(e) {
    return [24, 80];
  } }, default_tty1_ops: { put_char(e, t2) {
    t2 === null || t2 === 10 ? (err(UTF8ArrayToString(e.output)), e.output = []) : t2 != 0 && e.output.push(t2);
  }, fsync(e) {
    e.output?.length > 0 && (err(UTF8ArrayToString(e.output)), e.output = []);
  } } }, zeroMemory = (e, t2) => HEAPU8.fill(0, e, e + t2), mmapAlloc = (e) => {
    e = alignMemory(e, 65536);
    var t2 = _emscripten_builtin_memalign(65536, e);
    return t2 && zeroMemory(t2, e), t2;
  }, MEMFS = { ops_table: null, mount(e) {
    return MEMFS.createNode(null, "/", 16895, 0);
  }, createNode(e, t2, _2, r) {
    if (FS.isBlkdev(_2) || FS.isFIFO(_2)) throw new FS.ErrnoError(63);
    MEMFS.ops_table || (MEMFS.ops_table = { dir: { node: { getattr: MEMFS.node_ops.getattr, setattr: MEMFS.node_ops.setattr, lookup: MEMFS.node_ops.lookup, mknod: MEMFS.node_ops.mknod, rename: MEMFS.node_ops.rename, unlink: MEMFS.node_ops.unlink, rmdir: MEMFS.node_ops.rmdir, readdir: MEMFS.node_ops.readdir, symlink: MEMFS.node_ops.symlink }, stream: { llseek: MEMFS.stream_ops.llseek } }, file: { node: { getattr: MEMFS.node_ops.getattr, setattr: MEMFS.node_ops.setattr }, stream: { llseek: MEMFS.stream_ops.llseek, read: MEMFS.stream_ops.read, write: MEMFS.stream_ops.write, mmap: MEMFS.stream_ops.mmap, msync: MEMFS.stream_ops.msync } }, link: { node: { getattr: MEMFS.node_ops.getattr, setattr: MEMFS.node_ops.setattr, readlink: MEMFS.node_ops.readlink }, stream: {} }, chrdev: { node: { getattr: MEMFS.node_ops.getattr, setattr: MEMFS.node_ops.setattr }, stream: FS.chrdev_stream_ops } });
    var n = FS.createNode(e, t2, _2, r);
    return FS.isDir(n.mode) ? (n.node_ops = MEMFS.ops_table.dir.node, n.stream_ops = MEMFS.ops_table.dir.stream, n.contents = {}) : FS.isFile(n.mode) ? (n.node_ops = MEMFS.ops_table.file.node, n.stream_ops = MEMFS.ops_table.file.stream, n.usedBytes = 0, n.contents = MEMFS.emptyFileContents ?? (MEMFS.emptyFileContents = new Uint8Array(0))) : FS.isLink(n.mode) ? (n.node_ops = MEMFS.ops_table.link.node, n.stream_ops = MEMFS.ops_table.link.stream) : FS.isChrdev(n.mode) && (n.node_ops = MEMFS.ops_table.chrdev.node, n.stream_ops = MEMFS.ops_table.chrdev.stream), n.atime = n.mtime = n.ctime = Date.now(), e && (e.contents[t2] = n, e.atime = e.mtime = e.ctime = n.atime), n;
  }, getFileDataAsTypedArray(e) {
    return e.contents.subarray(0, e.usedBytes);
  }, expandFileStorage(e, t2) {
    var _2 = e.contents.length;
    if (!(_2 >= t2)) {
      t2 = Math.max(t2, _2 * (_2 < 1048576 ? 2 : 1.125) >>> 0), _2 && (t2 = Math.max(t2, 256));
      var r = MEMFS.getFileDataAsTypedArray(e);
      e.contents = new Uint8Array(t2), e.contents.set(r);
    }
  }, resizeFileStorage(e, t2) {
    if (e.usedBytes != t2) {
      var _2 = e.contents;
      e.contents = new Uint8Array(t2), e.contents.set(_2.subarray(0, Math.min(t2, e.usedBytes))), e.usedBytes = t2;
    }
  }, node_ops: { getattr(e) {
    var t2 = {};
    return t2.dev = FS.isChrdev(e.mode) ? e.id : 1, t2.ino = e.id, t2.mode = e.mode, t2.nlink = 1, t2.uid = 0, t2.gid = 0, t2.rdev = e.rdev, FS.isDir(e.mode) ? t2.size = 4096 : FS.isFile(e.mode) ? t2.size = e.usedBytes : FS.isLink(e.mode) ? t2.size = e.link.length : t2.size = 0, t2.atime = new Date(e.atime), t2.mtime = new Date(e.mtime), t2.ctime = new Date(e.ctime), t2.blksize = 4096, t2.blocks = Math.ceil(t2.size / t2.blksize), t2;
  }, setattr(e, t2) {
    for (let _2 of ["mode", "atime", "mtime", "ctime"]) t2[_2] != null && (e[_2] = t2[_2]);
    t2.size !== void 0 && MEMFS.resizeFileStorage(e, t2.size);
  }, lookup(e, t2) {
    throw MEMFS.doesNotExistError || (MEMFS.doesNotExistError = new FS.ErrnoError(44), MEMFS.doesNotExistError.stack = "<generic error, no stack>"), MEMFS.doesNotExistError;
  }, mknod(e, t2, _2, r) {
    return MEMFS.createNode(e, t2, _2, r);
  }, rename(e, t2, _2) {
    var r;
    try {
      r = FS.lookupNode(t2, _2);
    } catch {
    }
    if (r && FS.isDir(e.mode)) for (var n in r.contents) throw new FS.ErrnoError(55);
    delete e.parent.contents[e.name], t2.contents[_2] = e, e.name = _2, t2.ctime = t2.mtime = e.parent.ctime = e.parent.mtime = Date.now();
  }, unlink(e, t2) {
    delete e.contents[t2], e.ctime = e.mtime = Date.now();
  }, rmdir(e, t2) {
    var _2 = FS.lookupNode(e, t2);
    for (var r in _2.contents) throw new FS.ErrnoError(55);
    delete e.contents[t2], e.ctime = e.mtime = Date.now();
  }, readdir(e) {
    return [".", "..", ...Object.keys(e.contents)];
  }, symlink(e, t2, _2) {
    var r = MEMFS.createNode(e, t2, 41471, 0);
    return r.link = _2, r;
  }, readlink(e) {
    if (!FS.isLink(e.mode)) throw new FS.ErrnoError(28);
    return e.link;
  } }, stream_ops: { read(e, t2, _2, r, n) {
    var a = e.node.contents;
    if (n >= e.node.usedBytes) return 0;
    var i = Math.min(e.node.usedBytes - n, r);
    return t2.set(a.subarray(n, n + i), _2), i;
  }, write(e, t2, _2, r, n, a) {
    if (t2.buffer === HEAP8.buffer && (a = false), !r) return 0;
    var i = e.node;
    return i.mtime = i.ctime = Date.now(), a ? (i.contents = t2.subarray(_2, _2 + r), i.usedBytes = r) : !i.usedBytes && !n ? (i.contents = t2.slice(_2, _2 + r), i.usedBytes = r) : (MEMFS.expandFileStorage(i, n + r), i.contents.set(t2.subarray(_2, _2 + r), n), i.usedBytes = Math.max(i.usedBytes, n + r)), r;
  }, llseek(e, t2, _2) {
    var r = t2;
    if (_2 === 1 ? r += e.position : _2 === 2 && FS.isFile(e.node.mode) && (r += e.node.usedBytes), r < 0) throw new FS.ErrnoError(28);
    return r;
  }, mmap(e, t2, _2, r, n) {
    if (!FS.isFile(e.node.mode)) throw new FS.ErrnoError(43);
    var a, i, l = e.node.contents;
    if (!(n & 2) && l.buffer === HEAP8.buffer) i = false, a = l.byteOffset;
    else {
      if (i = true, a = mmapAlloc(t2), !a) throw new FS.ErrnoError(48);
      l && ((_2 > 0 || _2 + t2 < l.length) && (l.subarray ? l = l.subarray(_2, _2 + t2) : l = Array.prototype.slice.call(l, _2, _2 + t2)), HEAP8.set(l, a));
    }
    return { ptr: a, allocated: i };
  }, msync(e, t2, _2, r, n) {
    return MEMFS.stream_ops.write(e, t2, 0, r, _2, false), 0;
  } } }, FS_modeStringToFlags = (e) => {
    if (typeof e != "string") return e;
    var t2 = { r: 0, "r+": 2, w: 577, "w+": 578, a: 1089, "a+": 1090 }[e];
    if (typeof t2 > "u") throw new Error(`Unknown file open mode: ${e}`);
    return t2;
  }, FS_fileDataToTypedArray = (e) => (typeof e == "string" && (e = intArrayFromString(e, true)), e.subarray || (e = new Uint8Array(e)), e), FS_getMode = (e, t2) => {
    var _2 = 0;
    return e && (_2 |= 365), t2 && (_2 |= 146), _2;
  }, IDBFS = { dbs: {}, indexedDB: () => indexedDB, DB_VERSION: 21, DB_STORE_NAME: "FILE_DATA", queuePersist: (e) => {
    function t2() {
      e.idbPersistState === "again" ? _2() : (e.idbPersistState = 0, IDBFS.onAutoPersistStateChanged?.(false));
    }
    function _2() {
      e.idbPersistState = "idb", IDBFS.onAutoPersistStateChanged?.(true), IDBFS.syncfs(e, false, t2);
    }
    e.idbPersistState ? e.idbPersistState === "idb" && (e.idbPersistState = "again") : e.idbPersistState = setTimeout(_2, 0);
  }, mount: (e) => {
    var t2 = MEMFS.mount(e);
    if (e?.opts?.autoPersist) {
      e.idbPersistState = 0;
      var _2 = t2.node_ops;
      t2.node_ops = { ...t2.node_ops }, t2.node_ops.mknod = (r, n, a, i) => {
        var l = _2.mknod(r, n, a, i);
        return l.node_ops = t2.node_ops, l.idbfs_mount = t2.mount, l.memfs_stream_ops = l.stream_ops, l.stream_ops = { ...l.stream_ops }, l.stream_ops.write = (o3, s2, c2, p2, d, u3) => (o3.node.isModified = true, l.memfs_stream_ops.write(o3, s2, c2, p2, d, u3)), l.stream_ops.close = (o3) => {
          var s2 = o3.node;
          if (s2.isModified && (IDBFS.queuePersist(s2.idbfs_mount), s2.isModified = false), s2.memfs_stream_ops.close) return s2.memfs_stream_ops.close(o3);
        }, IDBFS.queuePersist(t2.mount), l;
      }, t2.node_ops.rmdir = (...r) => (IDBFS.queuePersist(t2.mount), _2.rmdir(...r)), t2.node_ops.symlink = (...r) => (IDBFS.queuePersist(t2.mount), _2.symlink(...r)), t2.node_ops.unlink = (...r) => (IDBFS.queuePersist(t2.mount), _2.unlink(...r)), t2.node_ops.rename = (...r) => (IDBFS.queuePersist(t2.mount), _2.rename(...r));
    }
    return t2;
  }, syncfs: (e, t2, _2) => {
    IDBFS.getLocalSet(e, (r, n) => {
      if (r) return _2(r);
      IDBFS.getRemoteSet(e, (a, i) => {
        if (a) return _2(a);
        var l = t2 ? i : n, o3 = t2 ? n : i;
        IDBFS.reconcile(l, o3, _2);
      });
    });
  }, quit: () => {
    for (var e of Object.values(IDBFS.dbs)) e.close();
    IDBFS.dbs = {};
  }, getDB: (e, t2) => {
    var _2 = IDBFS.dbs[e];
    if (_2) return t2(null, _2);
    var r;
    try {
      r = IDBFS.indexedDB().open(e, IDBFS.DB_VERSION);
    } catch (n) {
      return t2(n);
    }
    if (!r) return t2("Unable to connect to IndexedDB");
    r.onupgradeneeded = (n) => {
      var a = n.target.result, i = n.target.transaction, l;
      a.objectStoreNames.contains(IDBFS.DB_STORE_NAME) ? l = i.objectStore(IDBFS.DB_STORE_NAME) : l = a.createObjectStore(IDBFS.DB_STORE_NAME), l.indexNames.contains("timestamp") || l.createIndex("timestamp", "timestamp", { unique: false });
    }, r.onsuccess = () => {
      _2 = r.result, IDBFS.dbs[e] = _2, t2(null, _2);
    }, r.onerror = (n) => {
      t2(n.target.error), n.preventDefault();
    };
  }, getLocalSet: (e, t2) => {
    var _2 = {};
    function r(o3) {
      return o3 !== "." && o3 !== "..";
    }
    function n(o3) {
      return (s2) => PATH.join2(o3, s2);
    }
    for (var a = FS.readdir(e.mountpoint).filter(r).map(n(e.mountpoint)); a.length; ) {
      var i = a.pop(), l;
      try {
        l = FS.lstat(i);
      } catch (o3) {
        return t2(o3);
      }
      FS.isDir(l.mode) && a.push(...FS.readdir(i).filter(r).map(n(i))), _2[i] = { timestamp: l.mtime };
    }
    return t2(null, { type: "local", entries: _2 });
  }, getRemoteSet: (e, t2) => {
    var _2 = {};
    IDBFS.getDB(e.mountpoint, (r, n) => {
      if (r) return t2(r);
      try {
        var a = n.transaction([IDBFS.DB_STORE_NAME], "readonly");
        a.onerror = (o3) => {
          t2(o3.target.error), o3.preventDefault();
        };
        var i = a.objectStore(IDBFS.DB_STORE_NAME), l = i.index("timestamp");
        l.openKeyCursor().onsuccess = (o3) => {
          var s2 = o3.target.result;
          if (!s2) return t2(null, { type: "remote", db: n, entries: _2 });
          _2[s2.primaryKey] = { timestamp: s2.key }, s2.continue();
        };
      } catch (o3) {
        return t2(o3);
      }
    });
  }, loadLocalEntry: (e, t2) => {
    var _2, r;
    try {
      var n = FS.lookupPath(e);
      r = n.node, _2 = FS.lstat(e);
    } catch (a) {
      return t2(a);
    }
    return FS.isDir(_2.mode) ? t2(null, { timestamp: _2.mtime, mode: _2.mode }) : FS.isLink(_2.mode) ? t2(null, { timestamp: _2.mtime, mode: _2.mode, link: r.link }) : FS.isFile(_2.mode) ? (r.contents = MEMFS.getFileDataAsTypedArray(r), t2(null, { timestamp: _2.mtime, mode: _2.mode, contents: r.contents })) : t2(new Error("node type not supported"));
  }, storeLocalEntry: (e, t2, _2) => {
    try {
      if (FS.isDir(t2.mode)) FS.mkdirTree(e, t2.mode);
      else if (FS.isLink(t2.mode)) FS.symlink(t2.link, e);
      else if (FS.isFile(t2.mode)) FS.writeFile(e, t2.contents, { canOwn: true });
      else return _2(new Error("node type not supported"));
      FS.chmod(e, t2.mode), FS.utime(e, t2.timestamp, t2.timestamp);
    } catch (r) {
      return _2(r);
    }
    _2(null);
  }, removeLocalEntry: (e, t2) => {
    try {
      var _2 = FS.lstat(e);
      FS.isDir(_2.mode) ? FS.rmdir(e) : FS.unlink(e);
    } catch (r) {
      return t2(r);
    }
    t2(null);
  }, loadRemoteEntry: (e, t2, _2) => {
    var r = e.get(t2);
    r.onsuccess = (n) => _2(null, n.target.result), r.onerror = (n) => {
      _2(n.target.error), n.preventDefault();
    };
  }, storeRemoteEntry: (e, t2, _2, r) => {
    try {
      var n = e.put(_2, t2);
    } catch (a) {
      r(a);
      return;
    }
    n.onsuccess = () => r(), n.onerror = (a) => {
      r(a.target.error), a.preventDefault();
    };
  }, removeRemoteEntry: (e, t2, _2) => {
    var r = e.delete(t2);
    r.onsuccess = () => _2(), r.onerror = (n) => {
      _2(n.target.error), n.preventDefault();
    };
  }, reconcile: (e, t2, _2) => {
    var r = 0, n = [];
    for (var [a, i] of Object.entries(e.entries)) {
      var l = t2.entries[a];
      (!l || i.timestamp.getTime() != l.timestamp.getTime()) && (n.push(a), r++);
    }
    var o3 = [];
    for (var a of Object.keys(t2.entries)) e.entries[a] || (o3.push(a), r++);
    if (!r) return _2(null);
    var s2 = false, c2 = e.type === "remote" ? e.db : t2.db, p2 = c2.transaction([IDBFS.DB_STORE_NAME], "readwrite"), d = p2.objectStore(IDBFS.DB_STORE_NAME);
    function u3(m3) {
      if (m3 && !s2) return s2 = true, _2(m3);
    }
    p2.onerror = p2.onabort = (m3) => {
      u3(m3.target.error), m3.preventDefault();
    }, p2.oncomplete = () => {
      s2 || _2(null);
    };
    for (let m3 of n.sort()) t2.type === "local" ? IDBFS.loadRemoteEntry(d, m3, (S2, b2) => {
      if (S2) return u3(S2);
      IDBFS.storeLocalEntry(m3, b2, u3);
    }) : IDBFS.loadLocalEntry(m3, (S2, b2) => {
      if (S2) return u3(S2);
      IDBFS.storeRemoteEntry(d, m3, b2, u3);
    });
    for (var f of o3.sort().reverse()) t2.type === "local" ? IDBFS.removeLocalEntry(f, u3) : IDBFS.removeRemoteEntry(d, f, u3);
  } }, ERRNO_CODES = { EPERM: 63, ENOENT: 44, ESRCH: 71, EINTR: 27, EIO: 29, ENXIO: 60, E2BIG: 1, ENOEXEC: 45, EBADF: 8, ECHILD: 12, EAGAIN: 6, EWOULDBLOCK: 6, ENOMEM: 48, EACCES: 2, EFAULT: 21, ENOTBLK: 105, EBUSY: 10, EEXIST: 20, EXDEV: 75, ENODEV: 43, ENOTDIR: 54, EISDIR: 31, EINVAL: 28, ENFILE: 41, EMFILE: 33, ENOTTY: 59, ETXTBSY: 74, EFBIG: 22, ENOSPC: 51, ESPIPE: 70, EROFS: 69, EMLINK: 34, EPIPE: 64, EDOM: 18, ERANGE: 68, ENOMSG: 49, EIDRM: 24, ECHRNG: 106, EL2NSYNC: 156, EL3HLT: 107, EL3RST: 108, ELNRNG: 109, EUNATCH: 110, ENOCSI: 111, EL2HLT: 112, EDEADLK: 16, ENOLCK: 46, EBADE: 113, EBADR: 114, EXFULL: 115, ENOANO: 104, EBADRQC: 103, EBADSLT: 102, EDEADLOCK: 16, EBFONT: 101, ENOSTR: 100, ENODATA: 116, ETIME: 117, ENOSR: 118, ENONET: 119, ENOPKG: 120, EREMOTE: 121, ENOLINK: 47, EADV: 122, ESRMNT: 123, ECOMM: 124, EPROTO: 65, EMULTIHOP: 36, EDOTDOT: 125, EBADMSG: 9, ENOTUNIQ: 126, EBADFD: 127, EREMCHG: 128, ELIBACC: 129, ELIBBAD: 130, ELIBSCN: 131, ELIBMAX: 132, ELIBEXEC: 133, ENOSYS: 52, ENOTEMPTY: 55, ENAMETOOLONG: 37, ELOOP: 32, EOPNOTSUPP: 138, EPFNOSUPPORT: 139, ECONNRESET: 15, ENOBUFS: 42, EAFNOSUPPORT: 5, EPROTOTYPE: 67, ENOTSOCK: 57, ENOPROTOOPT: 50, ESHUTDOWN: 140, ECONNREFUSED: 14, EADDRINUSE: 3, ECONNABORTED: 13, ENETUNREACH: 40, ENETDOWN: 38, ETIMEDOUT: 73, EHOSTDOWN: 142, EHOSTUNREACH: 23, EINPROGRESS: 26, EALREADY: 7, EDESTADDRREQ: 17, EMSGSIZE: 35, EPROTONOSUPPORT: 66, ESOCKTNOSUPPORT: 137, EADDRNOTAVAIL: 4, ENETRESET: 39, EISCONN: 30, ENOTCONN: 53, ETOOMANYREFS: 141, EUSERS: 136, EDQUOT: 19, ESTALE: 72, ENOTSUP: 138, ENOMEDIUM: 148, EILSEQ: 25, EOVERFLOW: 61, ECANCELED: 11, ENOTRECOVERABLE: 56, EOWNERDEAD: 62, ESTRPIPE: 135 }, NODEFS = { isWindows: false, staticInit() {
    NODEFS.isWindows = !!process.platform.match(/^win/);
    var e = { fs: require("fs").constants }.fs;
    NODEFS.flagsForNodeMap = { 1024: e.O_APPEND, 64: e.O_CREAT, 128: e.O_EXCL, 256: e.O_NOCTTY, 0: e.O_RDONLY, 2: e.O_RDWR, 4096: e.O_SYNC, 512: e.O_TRUNC, 1: e.O_WRONLY, 131072: e.O_NOFOLLOW };
  }, convertNodeCode(e) {
    var t2 = e.code;
    return ERRNO_CODES[t2];
  }, tryFSOperation(e) {
    try {
      return e();
    } catch (t2) {
      throw t2.code ? t2.code === "UNKNOWN" ? new FS.ErrnoError(28) : new FS.ErrnoError(NODEFS.convertNodeCode(t2)) : t2;
    }
  }, mount(e) {
    return NODEFS.createNode(null, "/", NODEFS.getMode(e.opts.root), 0);
  }, createNode(e, t2, _2, r) {
    if (!FS.isDir(_2) && !FS.isFile(_2) && !FS.isLink(_2)) throw new FS.ErrnoError(28);
    var n = FS.createNode(e, t2, _2);
    return n.node_ops = NODEFS.node_ops, n.stream_ops = NODEFS.stream_ops, n;
  }, getMode(e) {
    return NODEFS.tryFSOperation(() => {
      var t2 = fs.lstatSync(e).mode;
      return NODEFS.isWindows && (t2 |= (t2 & 292) >> 2), t2;
    });
  }, realPath(e) {
    for (var t2 = []; e.parent !== e; ) t2.push(e.name), e = e.parent;
    return t2.push(e.mount.opts.root), t2.reverse(), PATH.join(...t2);
  }, flagsForNode(e) {
    e &= -2097153, e &= -2049, e &= -32769, e &= -524289, e &= -65537;
    var t2 = 0;
    for (var _2 in NODEFS.flagsForNodeMap) e & _2 && (t2 |= NODEFS.flagsForNodeMap[_2], e ^= _2);
    if (e) throw new FS.ErrnoError(28);
    return t2;
  }, doGetAttr(e, t2) {
    var _2 = NODEFS.tryFSOperation(e);
    return NODEFS.isWindows && (_2.blksize || (_2.blksize = 4096), _2.blocks || (_2.blocks = (_2.size + _2.blksize - 1) / _2.blksize | 0), _2.mode |= (_2.mode & 292) >> 2), { dev: _2.dev, ino: t2.id, mode: _2.mode, nlink: _2.nlink, uid: _2.uid, gid: _2.gid, rdev: _2.rdev, size: _2.size, atime: _2.atime, mtime: _2.mtime, ctime: _2.ctime, blksize: _2.blksize, blocks: _2.blocks };
  }, doSetAttr(e, t2, _2, r, n, a, i) {
    NODEFS.tryFSOperation(() => {
      if (_2.mode !== void 0) {
        var l = _2.mode;
        NODEFS.isWindows && (l &= 384), r(e, l), t2.mode = _2.mode;
      }
      if (typeof (_2.atime ?? _2.mtime) == "number") {
        var o3 = _2.atime, s2 = _2.mtime;
        if (o3 == null || s2 == null) {
          var c2 = i(e);
          o3 ?? (o3 = c2.atimeMs), s2 ?? (s2 = c2.mtimeMs);
        }
        n(e, o3 / 1e3, s2 / 1e3);
      }
      _2.size !== void 0 && a(e, _2.size);
    });
  }, node_ops: { getattr(e) {
    var t2 = NODEFS.realPath(e);
    return NODEFS.doGetAttr(() => fs.lstatSync(t2), e);
  }, setattr(e, t2) {
    var _2 = NODEFS.realPath(e);
    if (t2.mode != null && t2.dontFollow) throw new FS.ErrnoError(52);
    var r = t2.dontFollow ? fs.lutimesSync : fs.utimesSync;
    NODEFS.doSetAttr(_2, e, t2, fs.chmodSync, r, fs.truncateSync, fs.lstatSync);
  }, lookup(e, t2) {
    var _2 = PATH.join2(NODEFS.realPath(e), t2), r = NODEFS.getMode(_2);
    return NODEFS.createNode(e, t2, r);
  }, mknod(e, t2, _2, r) {
    var n = NODEFS.createNode(e, t2, _2, r), a = NODEFS.realPath(n);
    return NODEFS.tryFSOperation(() => {
      FS.isDir(n.mode) ? fs.mkdirSync(a, n.mode) : fs.writeFileSync(a, "", { mode: n.mode });
    }), n;
  }, rename(e, t2, _2) {
    var r = NODEFS.realPath(e), n = PATH.join2(NODEFS.realPath(t2), _2);
    NODEFS.tryFSOperation(() => fs.renameSync(r, n)), e.name = _2;
  }, unlink(e, t2) {
    var _2 = PATH.join2(NODEFS.realPath(e), t2);
    NODEFS.tryFSOperation(() => fs.unlinkSync(_2));
  }, rmdir(e, t2) {
    var _2 = PATH.join2(NODEFS.realPath(e), t2);
    NODEFS.tryFSOperation(() => fs.rmdirSync(_2));
  }, readdir(e) {
    var t2 = NODEFS.realPath(e);
    return NODEFS.tryFSOperation(() => fs.readdirSync(t2));
  }, symlink(e, t2, _2) {
    var r = PATH.join2(NODEFS.realPath(e), t2);
    NODEFS.tryFSOperation(() => fs.symlinkSync(_2, r));
  }, readlink(e) {
    var t2 = NODEFS.realPath(e);
    return NODEFS.tryFSOperation(() => fs.readlinkSync(t2));
  }, statfs(e) {
    var t2 = NODEFS.tryFSOperation(() => fs.statfsSync(e));
    return t2.frsize = t2.bsize, t2;
  } }, stream_ops: { getattr(e) {
    return NODEFS.doGetAttr(() => fs.fstatSync(e.nfd), e.node);
  }, setattr(e, t2) {
    NODEFS.doSetAttr(e.nfd, e.node, t2, fs.fchmodSync, fs.futimesSync, fs.ftruncateSync, fs.fstatSync);
  }, open(e) {
    var t2 = NODEFS.realPath(e.node);
    NODEFS.tryFSOperation(() => {
      e.shared.refcount = 1, e.nfd = fs.openSync(t2, NODEFS.flagsForNode(e.flags));
    });
  }, close(e) {
    NODEFS.tryFSOperation(() => {
      e.nfd && !--e.shared.refcount && fs.closeSync(e.nfd);
    });
  }, dup(e) {
    e.shared.refcount++;
  }, read(e, t2, _2, r, n) {
    return NODEFS.tryFSOperation(() => fs.readSync(e.nfd, t2, _2, r, n));
  }, write(e, t2, _2, r, n) {
    return NODEFS.tryFSOperation(() => fs.writeSync(e.nfd, t2, _2, r, n));
  }, llseek(e, t2, _2) {
    var r = t2;
    if (_2 === 1 ? r += e.position : _2 === 2 && FS.isFile(e.node.mode) && NODEFS.tryFSOperation(() => {
      var n = fs.fstatSync(e.nfd);
      r += n.size;
    }), r < 0) throw new FS.ErrnoError(28);
    return r;
  }, mmap(e, t2, _2, r, n) {
    if (!FS.isFile(e.node.mode)) throw new FS.ErrnoError(43);
    var a = mmapAlloc(t2);
    return NODEFS.stream_ops.read(e, HEAP8, a, t2, _2), { ptr: a, allocated: true };
  }, msync(e, t2, _2, r, n) {
    return NODEFS.stream_ops.write(e, t2, 0, r, _2), 0;
  } } }, PROXYFS = { mount(e) {
    return PROXYFS.createNode(null, "/", e.opts.fs.lstat(e.opts.root).mode, 0);
  }, createNode(e, t2, _2, r) {
    if (!FS.isDir(_2) && !FS.isFile(_2) && !FS.isLink(_2)) throw new FS.ErrnoError(ERRNO_CODES.EINVAL);
    var n = FS.createNode(e, t2, _2);
    return n.node_ops = PROXYFS.node_ops, n.stream_ops = PROXYFS.stream_ops, n;
  }, realPath(e) {
    for (var t2 = []; e.parent !== e; ) t2.push(e.name), e = e.parent;
    return t2.push(e.mount.opts.root), t2.reverse(), PATH.join(...t2);
  }, node_ops: { getattr(e) {
    var t2 = PROXYFS.realPath(e), _2;
    try {
      _2 = e.mount.opts.fs.lstat(t2);
    } catch (r) {
      throw r.code ? new FS.ErrnoError(ERRNO_CODES[r.code]) : r;
    }
    return { dev: _2.dev, ino: _2.ino, mode: _2.mode, nlink: _2.nlink, uid: _2.uid, gid: _2.gid, rdev: _2.rdev, size: _2.size, atime: _2.atime, mtime: _2.mtime, ctime: _2.ctime, blksize: _2.blksize, blocks: _2.blocks };
  }, setattr(e, t2) {
    var _2 = PROXYFS.realPath(e);
    try {
      if (t2.mode !== void 0 && (e.mount.opts.fs.chmod(_2, t2.mode), e.mode = t2.mode), t2.atime || t2.mtime) {
        var r = new Date(t2.atime || t2.mtime), n = new Date(t2.mtime || t2.atime);
        e.mount.opts.fs.utime(_2, r, n);
      }
      t2.size !== void 0 && e.mount.opts.fs.truncate(_2, t2.size);
    } catch (a) {
      throw a.code ? new FS.ErrnoError(ERRNO_CODES[a.code]) : a;
    }
  }, lookup(e, t2) {
    try {
      var _2 = PATH.join2(PROXYFS.realPath(e), t2), r = e.mount.opts.fs.lstat(_2).mode, n = PROXYFS.createNode(e, t2, r);
      return n;
    } catch (a) {
      throw a.code ? new FS.ErrnoError(ERRNO_CODES[a.code]) : a;
    }
  }, mknod(e, t2, _2, r) {
    var n = PROXYFS.createNode(e, t2, _2, r), a = PROXYFS.realPath(n);
    try {
      FS.isDir(n.mode) ? n.mount.opts.fs.mkdir(a, n.mode) : n.mount.opts.fs.writeFile(a, "", { mode: n.mode });
    } catch (i) {
      throw i.code ? new FS.ErrnoError(ERRNO_CODES[i.code]) : i;
    }
    return n;
  }, rename(e, t2, _2) {
    var r = PROXYFS.realPath(e), n = PATH.join2(PROXYFS.realPath(t2), _2);
    try {
      e.mount.opts.fs.rename(r, n), e.name = _2;
    } catch (a) {
      throw a.code ? new FS.ErrnoError(ERRNO_CODES[a.code]) : a;
    }
  }, unlink(e, t2) {
    var _2 = PATH.join2(PROXYFS.realPath(e), t2);
    try {
      e.mount.opts.fs.unlink(_2);
    } catch (r) {
      throw r.code ? new FS.ErrnoError(ERRNO_CODES[r.code]) : r;
    }
  }, rmdir(e, t2) {
    var _2 = PATH.join2(PROXYFS.realPath(e), t2);
    try {
      e.mount.opts.fs.rmdir(_2);
    } catch (r) {
      throw r.code ? new FS.ErrnoError(ERRNO_CODES[r.code]) : r;
    }
  }, readdir(e) {
    var t2 = PROXYFS.realPath(e);
    try {
      return e.mount.opts.fs.readdir(t2);
    } catch (_2) {
      throw _2.code ? new FS.ErrnoError(ERRNO_CODES[_2.code]) : _2;
    }
  }, symlink(e, t2, _2) {
    var r = PATH.join2(PROXYFS.realPath(e), t2);
    try {
      e.mount.opts.fs.symlink(_2, r);
    } catch (n) {
      throw n.code ? new FS.ErrnoError(ERRNO_CODES[n.code]) : n;
    }
  }, readlink(e) {
    var t2 = PROXYFS.realPath(e);
    try {
      return e.mount.opts.fs.readlink(t2);
    } catch (_2) {
      throw _2.code ? new FS.ErrnoError(ERRNO_CODES[_2.code]) : _2;
    }
  } }, stream_ops: { open(e) {
    var t2 = PROXYFS.realPath(e.node);
    try {
      e.nfd = e.node.mount.opts.fs.open(t2, e.flags);
    } catch (_2) {
      throw _2.code ? new FS.ErrnoError(ERRNO_CODES[_2.code]) : _2;
    }
  }, close(e) {
    try {
      e.node.mount.opts.fs.close(e.nfd);
    } catch (t2) {
      throw t2.code ? new FS.ErrnoError(ERRNO_CODES[t2.code]) : t2;
    }
  }, read(e, t2, _2, r, n) {
    try {
      return e.node.mount.opts.fs.read(e.nfd, t2, _2, r, n);
    } catch (a) {
      throw a.code ? new FS.ErrnoError(ERRNO_CODES[a.code]) : a;
    }
  }, write(e, t2, _2, r, n) {
    try {
      return e.node.mount.opts.fs.write(e.nfd, t2, _2, r, n);
    } catch (a) {
      throw a.code ? new FS.ErrnoError(ERRNO_CODES[a.code]) : a;
    }
  }, llseek(e, t2, _2) {
    var r = t2;
    if (_2 === 1) r += e.position;
    else if (_2 === 2 && FS.isFile(e.node.mode)) try {
      var n = e.node.node_ops.getattr(e.node);
      r += n.size;
    } catch (a) {
      throw new FS.ErrnoError(ERRNO_CODES[a.code]);
    }
    if (r < 0) throw new FS.ErrnoError(ERRNO_CODES.EINVAL);
    return r;
  } } }, FS_createDataFile = (...e) => FS.createDataFile(...e), getUniqueRunDependency = (e) => e, dependenciesPromise = null, resolveRunDependencies = async () => dependenciesPromise, runDependencies = 0, dependenciesPromiseResolve = null, removeRunDependency = () => {
    runDependencies--, runDependencies || dependenciesPromiseResolve();
  }, addRunDependency = () => {
    runDependencies || (dependenciesPromise = new Promise((e) => dependenciesPromiseResolve = e)), runDependencies++;
  }, FS_handledByPreloadPlugin = async (e, t2) => {
    typeof Browser < "u" && Browser.init();
    for (var _2 of preloadPlugins) if (_2.canHandle(t2)) return _2.handle(e, t2);
    return e;
  }, FS_preloadFile = async (e, t2, _2, r, n, a, i, l) => {
    var o3 = t2 ? PATH_FS.resolve(PATH.join2(e, t2)) : e, s2 = getUniqueRunDependency(`cp ${o3}`);
    addRunDependency(s2);
    try {
      var c2 = _2;
      typeof _2 == "string" && (c2 = await asyncLoad(_2)), c2 = await FS_handledByPreloadPlugin(c2, o3), l?.(), a || FS_createDataFile(e, t2, c2, r, n, i);
    } finally {
      removeRunDependency(s2);
    }
  }, FS_createPreloadedFile = (e, t2, _2, r, n, a, i, l, o3, s2) => {
    FS_preloadFile(e, t2, _2, r, n, l, o3, s2).then(a).catch(i);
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
    constructor(e, t2, _2, r) {
      P(this, "node_ops", {});
      P(this, "stream_ops", {});
      P(this, "readMode", 365);
      P(this, "writeMode", 146);
      P(this, "mounted", null);
      e || (e = this), this.parent = e, this.mount = e.mount, this.id = FS.nextInode++, this.name = t2, this.mode = _2, this.rdev = r, this.atime = this.mtime = this.ctime = Date.now();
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
    addListener(e, t2 = false) {
      var _2 = { cb: e, exclusive: t2 }, r = this.listeners ?? (this.listeners = /* @__PURE__ */ new Set());
      return r.add(_2), { listeners: r, entry: _2 };
    }
    notifyListeners(e) {
      if (this.listeners) {
        var t2;
        for (var _2 of this.listeners) _2.exclusive ? (t2 || (t2 = [])).push(_2) : _2.cb(e);
        if (t2) {
          var r = (this.exclTurn || 0) % t2.length;
          this.exclTurn = r + 1, t2[r].cb(e);
        }
      }
    }
  }, lookupPath(e, t2 = {}) {
    if (!e) throw new FS.ErrnoError(44);
    t2.follow_mount ?? (t2.follow_mount = true), PATH.isAbs(e) || (e = FS.cwd() + "/" + e);
    e: for (var _2 = 0; _2 < 40; _2++) {
      for (var r = e.split("/").filter((s2) => !!s2), n = FS.root, a = "/", i = 0; i < r.length; i++) {
        var l = i === r.length - 1;
        if (l && t2.parent) break;
        if (r[i] !== ".") {
          if (r[i] === "..") {
            if (a = PATH.dirname(a), FS.isRoot(n)) {
              e = a + "/" + r.slice(i + 1).join("/"), _2--;
              continue e;
            } else n = n.parent;
            continue;
          }
          a = PATH.join2(a, r[i]);
          try {
            n = FS.lookupNode(n, r[i]);
          } catch (s2) {
            if (s2?.errno === 44 && l && t2.noent_okay) return { path: a };
            throw s2;
          }
          if (FS.isMountpoint(n) && (!l || t2.follow_mount) && (n = n.mounted.root), FS.isLink(n.mode) && (!l || t2.follow)) {
            if (!n.node_ops.readlink) throw new FS.ErrnoError(52);
            var o3 = n.node_ops.readlink(n);
            PATH.isAbs(o3) || (o3 = PATH.dirname(a) + "/" + o3), e = o3 + "/" + r.slice(i + 1).join("/");
            continue e;
          }
        }
      }
      return { path: a, node: n };
    }
    throw new FS.ErrnoError(32);
  }, getPath(e) {
    for (var t2; ; ) {
      if (FS.isRoot(e)) {
        var _2 = e.mount.mountpoint;
        return t2 ? _2[_2.length - 1] !== "/" ? `${_2}/${t2}` : _2 + t2 : _2;
      }
      t2 = t2 ? `${e.name}/${t2}` : e.name, e = e.parent;
    }
  }, hashName(e, t2) {
    for (var _2 = 0, r = 0; r < t2.length; r++) _2 = (_2 << 5) - _2 + t2.charCodeAt(r) | 0;
    return (e + _2 >>> 0) % FS.nameTable.length;
  }, hashAddNode(e) {
    var t2 = FS.hashName(e.parent.id, e.name);
    e.name_next = FS.nameTable[t2], FS.nameTable[t2] = e;
  }, hashRemoveNode(e) {
    var t2 = FS.hashName(e.parent.id, e.name);
    if (FS.nameTable[t2] === e) FS.nameTable[t2] = e.name_next;
    else for (var _2 = FS.nameTable[t2]; _2; ) {
      if (_2.name_next === e) {
        _2.name_next = e.name_next;
        break;
      }
      _2 = _2.name_next;
    }
  }, lookupNode(e, t2) {
    var _2 = FS.mayLookup(e);
    if (_2) throw new FS.ErrnoError(_2);
    for (var r = FS.hashName(e.id, t2), n = FS.nameTable[r]; n; n = n.name_next) {
      var a = n.name;
      if (n.parent.id === e.id && a === t2) return n;
    }
    return FS.lookup(e, t2);
  }, createNode(e, t2, _2, r) {
    var n = new FS.FSNode(e, t2, _2, r);
    return FS.hashAddNode(n), n;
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
    var t2 = ["r", "w", "rw"][e & 3];
    return e & 512 && (t2 += "w"), t2;
  }, nodePermissions(e, t2) {
    return FS.ignorePermissions ? 0 : t2.includes("r") && !(e.mode & 292) || t2.includes("w") && !(e.mode & 146) || t2.includes("x") && !(e.mode & 73) ? 2 : 0;
  }, mayLookup(e) {
    if (!FS.isDir(e.mode)) return 54;
    var t2 = FS.nodePermissions(e, "x");
    return t2 || (e.node_ops.lookup ? 0 : 2);
  }, mayCreate(e, t2) {
    if (!FS.isDir(e.mode)) return 54;
    try {
      return FS.lookupNode(e, t2), 20;
    } catch {
    }
    return FS.nodePermissions(e, "wx");
  }, mayDelete(e, t2, _2) {
    var r;
    try {
      r = FS.lookupNode(e, t2);
    } catch (a) {
      return a.errno;
    }
    var n = FS.nodePermissions(e, "wx");
    if (n) return n;
    if (_2) {
      if (!FS.isDir(r.mode)) return 54;
      if (FS.isRoot(r) || FS.getPath(r) === FS.cwd()) return 10;
    } else if (FS.isDir(r.mode)) return 31;
    return 0;
  }, mayOpen(e, t2) {
    if (!e) return 44;
    if (FS.isLink(e.mode)) return 32;
    var _2 = FS.flagsToPermissionString(t2);
    return FS.isDir(e.mode) && (_2 !== "r" || t2 & 576) ? 31 : FS.nodePermissions(e, _2);
  }, checkOpExists(e, t2) {
    if (!e) throw new FS.ErrnoError(t2);
    return e;
  }, MAX_OPEN_FDS: 4096, nextfd() {
    for (var e = 0; e <= FS.MAX_OPEN_FDS; e++) if (!FS.streams[e]) return e;
    throw new FS.ErrnoError(33);
  }, getStreamChecked(e) {
    var t2 = FS.getStream(e);
    if (!t2) throw new FS.ErrnoError(8);
    return t2;
  }, getStream: (e) => FS.streams[e], createStream(e, t2 = -1) {
    return e = Object.assign(new FS.FSStream(), e), t2 == -1 && (t2 = FS.nextfd()), e.fd = t2, FS.streams[t2] = e, e;
  }, closeStream(e) {
    FS.streams[e] = null;
  }, dupStream(e, t2 = -1) {
    var _2 = FS.createStream(e, t2);
    return _2.stream_ops?.dup?.(_2), _2;
  }, doSetAttr(e, t2, _2) {
    var r = e?.stream_ops.setattr, n = r ? e : t2;
    r ?? (r = t2.node_ops.setattr), FS.checkOpExists(r, 63);
    try {
      r(n, _2);
    } catch (a) {
      throw a instanceof RangeError ? new FS.ErrnoError(22) : a;
    }
  }, chrdev_stream_ops: { open(e) {
    var t2 = FS.getDevice(e.node.rdev);
    e.stream_ops = t2.stream_ops, e.stream_ops.open?.(e);
  }, llseek() {
    throw new FS.ErrnoError(70);
  } }, major: (e) => e >> 8, minor: (e) => e & 255, makedev: (e, t2) => e << 8 | t2, registerDevice(e, t2) {
    FS.devices[e] = { stream_ops: t2 };
  }, getDevice: (e) => FS.devices[e], getMounts(e) {
    for (var t2 = [], _2 = [e]; _2.length; ) {
      var r = _2.pop();
      t2.push(r), _2.push(...r.mounts);
    }
    return t2;
  }, syncfs(e, t2) {
    typeof e == "function" && (t2 = e, e = false), FS.syncFSRequests++, FS.syncFSRequests > 1 && err(`warning: ${FS.syncFSRequests} FS.syncfs operations in flight at once, probably just doing extra work`);
    var _2 = FS.getMounts(FS.root.mount), r = 0;
    function n(l) {
      return FS.syncFSRequests--, t2(l);
    }
    function a(l) {
      if (l) return a.errored ? void 0 : (a.errored = true, n(l));
      ++r >= _2.length && n(null);
    }
    for (var i of _2) i.type.syncfs ? i.type.syncfs(i, e, a) : a(null);
  }, mount(e, t2, _2) {
    var r = _2 === "/", n = !_2, a;
    if (r && FS.root) throw new FS.ErrnoError(10);
    if (!r && !n) {
      var i = FS.lookupPath(_2, { follow_mount: false });
      if (_2 = i.path, a = i.node, FS.isMountpoint(a)) throw new FS.ErrnoError(10);
      if (!FS.isDir(a.mode)) throw new FS.ErrnoError(54);
    }
    var l = { type: e, opts: t2, mountpoint: _2, mounts: [] }, o3 = e.mount(l);
    return o3.mount = l, l.root = o3, r ? FS.root = o3 : a && (a.mounted = l, a.mount && a.mount.mounts.push(l)), o3;
  }, unmount(e) {
    var t2 = FS.lookupPath(e, { follow_mount: false });
    if (!FS.isMountpoint(t2.node)) throw new FS.ErrnoError(28);
    var _2 = t2.node, r = _2.mounted, n = FS.getMounts(r);
    for (var [a, i] of Object.entries(FS.nameTable)) for (; i; ) {
      var l = i.name_next;
      n.includes(i.mount) && FS.destroyNode(i), i = l;
    }
    _2.mounted = null;
    var o3 = _2.mount.mounts.indexOf(r);
    _2.mount.mounts.splice(o3, 1);
  }, lookup(e, t2) {
    return e.node_ops.lookup(e, t2);
  }, mknod(e, t2, _2) {
    var r = FS.lookupPath(e, { parent: true }), n = r.node, a = PATH.basename(e);
    if (!a) throw new FS.ErrnoError(28);
    if (a === "." || a === "..") throw new FS.ErrnoError(20);
    var i = FS.mayCreate(n, a);
    if (i) throw new FS.ErrnoError(i);
    if (!n.node_ops.mknod) throw new FS.ErrnoError(63);
    return n.node_ops.mknod(n, a, t2, _2);
  }, statfs(e) {
    return FS.statfsNode(FS.lookupPath(e, { follow: true }).node);
  }, statfsStream(e) {
    return FS.statfsNode(e.node);
  }, statfsNode(e) {
    var t2 = { bsize: 4096, frsize: 4096, blocks: 1e6, bfree: 5e5, bavail: 5e5, files: FS.nextInode, ffree: FS.nextInode - 1, fsid: 42, flags: 2, namelen: 255 };
    return e.node_ops.statfs && Object.assign(t2, e.node_ops.statfs(e.mount.opts.root)), t2;
  }, create(e, t2 = 438) {
    return t2 &= 4095, t2 |= 32768, FS.mknod(e, t2, 0);
  }, mkdir(e, t2 = 511) {
    return t2 &= 1023, t2 |= 16384, FS.mknod(e, t2, 0);
  }, mkdirTree(e, t2 = 511) {
    var _2 = e.split("/"), r = "";
    for (var n of _2) if (n) {
      (r || PATH.isAbs(e)) && (r += "/"), r += n;
      try {
        FS.mkdir(r, t2);
      } catch (a) {
        if (a.errno != 20) throw a;
      }
    }
  }, mkdev(e, t2, _2) {
    return typeof _2 > "u" && (_2 = t2, t2 = 438), t2 |= 8192, FS.mknod(e, t2, _2);
  }, symlink(e, t2) {
    if (!PATH_FS.resolve(e)) throw new FS.ErrnoError(44);
    var _2 = FS.lookupPath(t2, { parent: true }), r = _2.node;
    if (!r) throw new FS.ErrnoError(44);
    var n = PATH.basename(t2), a = FS.mayCreate(r, n);
    if (a) throw new FS.ErrnoError(a);
    if (!r.node_ops.symlink) throw new FS.ErrnoError(63);
    return r.node_ops.symlink(r, n, e);
  }, link(e, t2, _2) {
    var r = FS.lookupPath(t2, { parent: true }), n = r.node;
    if (!n) throw new FS.ErrnoError(44);
    var a = PATH.basename(t2), i = FS.mayCreate(n, a);
    if (i) throw new FS.ErrnoError(i);
    if (!n.node_ops.link) throw new FS.ErrnoError(34);
    return n.node_ops.link(n, a, e, _2);
  }, rename(e, t2) {
    var _2 = PATH.dirname(e), r = PATH.dirname(t2), n = PATH.basename(e), a = PATH.basename(t2), i, l, o3;
    if (i = FS.lookupPath(e, { parent: true }), l = i.node, i = FS.lookupPath(t2, { parent: true }), o3 = i.node, !l || !o3) throw new FS.ErrnoError(44);
    if (l.mount !== o3.mount) throw new FS.ErrnoError(75);
    var s2 = FS.lookupNode(l, n), c2 = PATH_FS.relative(e, r);
    if (c2.charAt(0) !== ".") throw new FS.ErrnoError(28);
    if (c2 = PATH_FS.relative(t2, _2), c2.charAt(0) !== ".") throw new FS.ErrnoError(55);
    var p2;
    try {
      p2 = FS.lookupNode(o3, a);
    } catch {
    }
    if (s2 !== p2) {
      var d = FS.isDir(s2.mode), u3 = FS.mayDelete(l, n, d);
      if (u3) throw new FS.ErrnoError(u3);
      if (u3 = p2 ? FS.mayDelete(o3, a, d) : FS.mayCreate(o3, a), u3) throw new FS.ErrnoError(u3);
      if (!l.node_ops.rename) throw new FS.ErrnoError(63);
      if (FS.isMountpoint(s2) || p2 && FS.isMountpoint(p2)) throw new FS.ErrnoError(10);
      if (o3 !== l && (u3 = FS.nodePermissions(l, "w"), u3)) throw new FS.ErrnoError(u3);
      FS.hashRemoveNode(s2);
      try {
        l.node_ops.rename(s2, o3, a), p2 && FS.hashRemoveNode(p2), s2.parent = o3;
      } catch (f) {
        throw f;
      } finally {
        FS.hashAddNode(s2);
      }
    }
  }, rmdir(e) {
    var t2 = FS.lookupPath(e, { parent: true }), _2 = t2.node, r = PATH.basename(e), n = FS.lookupNode(_2, r), a = FS.mayDelete(_2, r, true);
    if (a) throw new FS.ErrnoError(a);
    if (!_2.node_ops.rmdir) throw new FS.ErrnoError(63);
    if (FS.isMountpoint(n)) throw new FS.ErrnoError(10);
    _2.node_ops.rmdir(_2, r), FS.destroyNode(n);
  }, readdir(e) {
    var t2 = FS.lookupPath(e, { follow: true }), _2 = t2.node, r = FS.checkOpExists(_2.node_ops.readdir, 54);
    return r(_2);
  }, unlink(e) {
    var t2 = FS.lookupPath(e, { parent: true }), _2 = t2.node;
    if (!_2) throw new FS.ErrnoError(44);
    var r = PATH.basename(e), n = FS.lookupNode(_2, r), a = FS.mayDelete(_2, r, false);
    if (a) throw new FS.ErrnoError(a);
    if (!_2.node_ops.unlink) throw new FS.ErrnoError(63);
    if (FS.isMountpoint(n)) throw new FS.ErrnoError(10);
    _2.node_ops.unlink(_2, r), FS.destroyNode(n);
  }, readlink(e) {
    var t2 = FS.lookupPath(e), _2 = t2.node;
    if (!_2) throw new FS.ErrnoError(44);
    if (!_2.node_ops.readlink) throw new FS.ErrnoError(28);
    return _2.node_ops.readlink(_2);
  }, stat(e, t2 = false) {
    var _2 = FS.lookupPath(e, { follow: !t2 }), r = _2.node, n = FS.checkOpExists(r.node_ops.getattr, 63);
    return n(r);
  }, fstat(e) {
    var t2 = FS.getStreamChecked(e), _2 = t2.node, r = t2.stream_ops.getattr, n = r ? t2 : _2;
    return r ?? (r = _2.node_ops.getattr), FS.checkOpExists(r, 63), r(n);
  }, lstat(e) {
    return FS.stat(e, true);
  }, doChmod(e, t2, _2, r = false) {
    FS.doSetAttr(e, t2, { mode: _2 & 4095 | t2.mode & -4096, ctime: Date.now(), dontFollow: r });
  }, chmod(e, t2, _2 = false) {
    var r;
    if (typeof e == "string") {
      var n = FS.lookupPath(e, { follow: !_2 });
      r = n.node;
    } else r = e;
    FS.doChmod(null, r, t2, _2);
  }, lchmod(e, t2) {
    FS.chmod(e, t2, true);
  }, fchmod(e, t2) {
    var _2 = FS.getStreamChecked(e);
    FS.doChmod(_2, _2.node, t2, false);
  }, doChown(e, t2, _2 = false) {
    FS.doSetAttr(e, t2, { timestamp: Date.now(), dontFollow: _2 });
  }, chown(e, t2, _2, r = false) {
    var n;
    if (typeof e == "string") {
      var a = FS.lookupPath(e, { follow: !r });
      n = a.node;
    } else n = e;
    FS.doChown(null, n, r);
  }, lchown(e, t2, _2) {
    FS.chown(e, t2, _2, true);
  }, fchown(e, t2, _2) {
    var r = FS.getStreamChecked(e);
    FS.doChown(r, r.node, false);
  }, doTruncate(e, t2, _2) {
    if (FS.isDir(t2.mode)) throw new FS.ErrnoError(31);
    if (!FS.isFile(t2.mode)) throw new FS.ErrnoError(28);
    var r = FS.nodePermissions(t2, "w");
    if (r) throw new FS.ErrnoError(r);
    FS.doSetAttr(e, t2, { size: _2, timestamp: Date.now() });
  }, truncate(e, t2) {
    if (t2 < 0) throw new FS.ErrnoError(28);
    var _2;
    if (typeof e == "string") {
      var r = FS.lookupPath(e, { follow: true });
      _2 = r.node;
    } else _2 = e;
    FS.doTruncate(null, _2, t2);
  }, ftruncate(e, t2) {
    var _2 = FS.getStreamChecked(e);
    if (t2 < 0 || (_2.flags & 2097155) === 0) throw new FS.ErrnoError(28);
    FS.doTruncate(_2, _2.node, t2);
  }, utime(e, t2, _2, r = false) {
    var n = FS.lookupPath(e, { follow: !r });
    FS.doSetAttr(null, n.node, { atime: t2, mtime: _2, dontFollow: r });
  }, open(e, t2, _2 = 438) {
    if (e === "") throw new FS.ErrnoError(44);
    t2 = FS_modeStringToFlags(t2), t2 & 64 ? _2 = _2 & 4095 | 32768 : _2 = 0;
    var r, n;
    if (typeof e == "object") r = e;
    else {
      n = e.endsWith("/");
      var a = FS.lookupPath(e, { follow: !(t2 & 131072), noent_okay: true });
      r = a.node, e = a.path;
    }
    var i = false;
    if (t2 & 64) if (r) {
      if (t2 & 128) throw new FS.ErrnoError(20);
    } else {
      if (n) throw new FS.ErrnoError(31);
      r = FS.mknod(e, _2 | 511, 0), i = true;
    }
    if (!r) throw new FS.ErrnoError(44);
    if (FS.isChrdev(r.mode) && (t2 &= -513), t2 & 65536 && !FS.isDir(r.mode)) throw new FS.ErrnoError(54);
    if (!i) {
      var l = FS.mayOpen(r, t2);
      if (l) throw new FS.ErrnoError(l);
    }
    t2 & 512 && !i && FS.truncate(r, 0), t2 &= -131713;
    var o3 = FS.createStream({ node: r, path: FS.getPath(r), flags: t2, seekable: true, position: 0, stream_ops: r.stream_ops, ungotten: [], error: false });
    return o3.stream_ops.open && o3.stream_ops.open(o3), i && FS.chmod(r, _2 & 511), o3;
  }, close(e) {
    if (FS.isClosed(e)) throw new FS.ErrnoError(8);
    e.getdents && (e.getdents = null), e.node?.notifyListeners(32);
    try {
      e.stream_ops.close && e.stream_ops.close(e);
    } catch (t2) {
      throw t2;
    } finally {
      FS.closeStream(e.fd);
    }
    e.fd = null;
  }, isClosed(e) {
    return e.fd === null;
  }, llseek(e, t2, _2) {
    if (FS.isClosed(e)) throw new FS.ErrnoError(8);
    if (!e.seekable || !e.stream_ops.llseek) throw new FS.ErrnoError(70);
    if (_2 != 0 && _2 != 1 && _2 != 2) throw new FS.ErrnoError(28);
    return e.position = e.stream_ops.llseek(e, t2, _2), e.ungotten = [], e.position;
  }, read(e, t2, _2, r, n) {
    if (r < 0 || n < 0) throw new FS.ErrnoError(28);
    if (FS.isClosed(e)) throw new FS.ErrnoError(8);
    if ((e.flags & 2097155) === 1) throw new FS.ErrnoError(8);
    if (FS.isDir(e.node.mode)) throw new FS.ErrnoError(31);
    if (!e.stream_ops.read) throw new FS.ErrnoError(28);
    var a = typeof n < "u";
    if (!a) n = e.position;
    else if (!e.seekable) throw new FS.ErrnoError(70);
    var i = e.stream_ops.read(e, t2, _2, r, n);
    return a || (e.position += i), i;
  }, write(e, t2, _2, r, n, a) {
    if (r < 0 || n < 0) throw new FS.ErrnoError(28);
    if (FS.isClosed(e)) throw new FS.ErrnoError(8);
    if ((e.flags & 2097155) === 0) throw new FS.ErrnoError(8);
    if (FS.isDir(e.node.mode)) throw new FS.ErrnoError(31);
    if (!e.stream_ops.write) throw new FS.ErrnoError(28);
    e.seekable && e.flags & 1024 && FS.llseek(e, 0, 2);
    var i = typeof n < "u";
    if (!i) n = e.position;
    else if (!e.seekable) throw new FS.ErrnoError(70);
    var l = e.stream_ops.write(e, t2, _2, r, n, a);
    return i || (e.position += l), l;
  }, mmap(e, t2, _2, r, n) {
    if (r & 2 && !(n & 2) && (e.flags & 2097155) !== 2) throw new FS.ErrnoError(2);
    if ((e.flags & 2097155) === 1) throw new FS.ErrnoError(2);
    if (!e.stream_ops.mmap) throw new FS.ErrnoError(43);
    if (!t2) throw new FS.ErrnoError(28);
    return e.stream_ops.mmap(e, t2, _2, r, n);
  }, msync(e, t2, _2, r, n) {
    return e.stream_ops.msync ? e.stream_ops.msync(e, t2, _2, r, n) : 0;
  }, ioctl(e, t2, _2) {
    if (!e.stream_ops.ioctl) throw new FS.ErrnoError(59);
    return e.stream_ops.ioctl(e, t2, _2);
  }, readFile(e, t2 = {}) {
    t2.flags ?? (t2.flags = 0), t2.encoding ?? (t2.encoding = "binary"), t2.encoding !== "utf8" && t2.encoding !== "binary" && abort(`Invalid encoding type "${t2.encoding}"`);
    var _2 = FS.open(e, t2.flags), r = FS.stat(e), n = r.size, a = new Uint8Array(n);
    return FS.read(_2, a, 0, n, 0), t2.encoding === "utf8" && (a = UTF8ArrayToString(a)), FS.close(_2), a;
  }, writeFile(e, t2, _2 = {}) {
    _2.flags ?? (_2.flags = 577);
    var r = FS.open(e, _2.flags, _2.mode);
    t2 = FS_fileDataToTypedArray(t2), FS.write(r, t2, 0, t2.byteLength, void 0, _2.canOwn), FS.close(r);
  }, cwd: () => FS.currentPath, chdir(e) {
    var t2 = FS.lookupPath(e, { follow: true });
    if (t2.node === null) throw new FS.ErrnoError(44);
    if (!FS.isDir(t2.node.mode)) throw new FS.ErrnoError(54);
    var _2 = FS.nodePermissions(t2.node, "x");
    if (_2) throw new FS.ErrnoError(_2);
    FS.currentPath = t2.path;
  }, createDefaultDirectories() {
    FS.mkdir("/tmp"), FS.mkdir("/home"), FS.mkdir("/home/web_user");
  }, createDefaultDevices() {
    FS.mkdir("/dev"), FS.registerDevice(FS.makedev(1, 3), { read: () => 0, write: (r, n, a, i) => i, llseek: () => 0 }), FS.mkdev("/dev/null", FS.makedev(1, 3)), TTY.register(FS.makedev(5, 0), TTY.default_tty_ops), TTY.register(FS.makedev(6, 0), TTY.default_tty1_ops), FS.mkdev("/dev/tty", FS.makedev(5, 0)), FS.mkdev("/dev/tty1", FS.makedev(6, 0));
    var e = new Uint8Array(1024), t2 = 0, _2 = () => (t2 || (randomFill(e), t2 = e.byteLength), e[--t2]);
    FS.createDevice("/dev", "random", _2), FS.createDevice("/dev", "urandom", _2), FS.mkdir("/dev/shm"), FS.mkdir("/dev/shm/tmp");
  }, createSpecialDirectories() {
    FS.mkdir("/proc");
    var e = FS.mkdir("/proc/self");
    FS.mkdir("/proc/self/fd"), FS.mount({ mount() {
      var t2 = FS.createNode(e, "fd", 16895, 73);
      return t2.stream_ops = { llseek: MEMFS.stream_ops.llseek }, t2.node_ops = { lookup(_2, r) {
        var n = +r, a = FS.getStreamChecked(n), i = { parent: null, mount: { mountpoint: "fake" }, node_ops: { readlink: () => a.path }, id: n + 1 };
        return i.parent = i, i;
      }, readdir() {
        return Array.from(FS.streams.entries()).filter(([_2, r]) => r).map(([_2, r]) => _2.toString());
      } }, t2;
    } }, {}, "/proc/self/fd");
  }, createStandardStreams(e, t2, _2) {
    e ? FS.createDevice("/dev", "stdin", e) : FS.symlink("/dev/tty", "/dev/stdin"), t2 ? FS.createDevice("/dev", "stdout", null, t2) : FS.symlink("/dev/tty", "/dev/stdout"), _2 ? FS.createDevice("/dev", "stderr", null, _2) : FS.symlink("/dev/tty1", "/dev/stderr"), FS.open("/dev/stdin", 0), FS.open("/dev/stdout", 1), FS.open("/dev/stderr", 1);
  }, staticInit() {
    FS.nameTable.length = 4096, FS.mount(MEMFS, {}, "/"), FS.createDefaultDirectories(), FS.createDefaultDevices(), FS.createSpecialDirectories();
  }, init(e, t2, _2) {
    FS.initialized = true, e ?? (e = Module.stdin), t2 ?? (t2 = Module.stdout), FS.createStandardStreams(e, t2, _2);
  }, quit() {
    FS.initialized = false, _fflush(0);
    for (var e of FS.streams) e && FS.close(e);
  }, analyzePath(e, t2 = false) {
    try {
      var _2 = FS.lookupPath(e, { follow: !t2 });
      e = _2.path;
    } catch {
    }
    var r = { isRoot: false, exists: false, error: 0, name: null, path: null, object: null, parentExists: false, parentPath: null, parentObject: null };
    try {
      _2 = FS.lookupPath(e, { parent: true }), r.parentExists = true, r.parentPath = _2.path, r.parentObject = _2.node, r.name = PATH.basename(e), _2 = FS.lookupPath(e, { follow: !t2 }), r.exists = true, r.path = _2.path, r.object = _2.node, r.name = _2.node.name, r.isRoot = _2.path === "/";
    } catch (n) {
      r.error = n.errno;
    }
    return r;
  }, createPath(e, t2, _2, r) {
    e = typeof e == "string" ? e : FS.getPath(e);
    for (var n = t2.split("/").reverse(); n.length; ) {
      var a = n.pop();
      if (a) {
        var i = PATH.join2(e, a);
        try {
          FS.mkdir(i);
        } catch (l) {
          if (l.errno != 20) throw l;
        }
        e = i;
      }
    }
    return i;
  }, createFile(e, t2, _2, r, n) {
    var a = PATH.join2(typeof e == "string" ? e : FS.getPath(e), t2), i = FS_getMode(r, n);
    return FS.create(a, i);
  }, createDataFile(e, t2, _2, r, n, a) {
    var i = t2;
    e && (e = typeof e == "string" ? e : FS.getPath(e), i = t2 ? PATH.join2(e, t2) : e);
    var l = FS_getMode(r, n), o3 = FS.create(i, l);
    if (_2) {
      _2 = FS_fileDataToTypedArray(_2), FS.chmod(o3, l | 146);
      var s2 = FS.open(o3, 577);
      FS.write(s2, _2, 0, _2.length, 0, a), FS.close(s2), FS.chmod(o3, l);
    }
  }, createDevice(e, t2, _2, r) {
    var l;
    var n = PATH.join2(typeof e == "string" ? e : FS.getPath(e), t2), a = FS_getMode(!!_2, !!r);
    (l = FS.createDevice).major ?? (l.major = 64);
    var i = FS.makedev(FS.createDevice.major++, 0);
    return FS.registerDevice(i, { open(o3) {
      o3.seekable = false;
    }, close(o3) {
      r?.buffer?.length && r(10);
    }, read(o3, s2, c2, p2, d) {
      for (var u3 = 0, f = 0; f < p2; f++) {
        var m3;
        try {
          m3 = _2();
        } catch {
          throw new FS.ErrnoError(29);
        }
        if (m3 === void 0 && !u3) throw new FS.ErrnoError(6);
        if (m3 == null) break;
        u3++, s2[c2 + f] = m3;
      }
      return u3 && (o3.node.atime = Date.now()), u3;
    }, write(o3, s2, c2, p2, d) {
      for (var u3 = 0; u3 < p2; u3++) try {
        r(s2[c2 + u3]);
      } catch {
        throw new FS.ErrnoError(29);
      }
      return p2 && (o3.node.mtime = o3.node.ctime = Date.now()), u3;
    } }), FS.mkdev(n, a, i);
  }, forceLoadFile(e) {
    if (e.isDevice || e.isFolder || e.link || e.contents) return true;
    if (globalThis.XMLHttpRequest) abort("Lazy loading should have been performed (contents set) in createLazyFile, but it was not. Lazy loading only works in web workers. Use --embed-file or --preload-file in emcc on the main thread.");
    else try {
      e.contents = readBinary(e.url);
    } catch {
      throw new FS.ErrnoError(29);
    }
  }, createLazyFile(e, t2, _2, r, n) {
    class a {
      constructor() {
        P(this, "lengthKnown", false);
        P(this, "chunks", []);
      }
      get(d) {
        if (!(d > this.length - 1 || d < 0)) {
          var u3 = d % this.chunkSize, f = d / this.chunkSize | 0;
          return this.getter(f)[u3];
        }
      }
      setDataGetter(d) {
        this.getter = d;
      }
      cacheLength() {
        var d = new XMLHttpRequest();
        d.open("HEAD", _2, false), d.send(null), d.status >= 200 && d.status < 300 || d.status === 304 || abort(`Couldn't load ${_2}. Status: ${d.status}`);
        var u3 = Number(d.getResponseHeader("Content-length")), f, m3 = (f = d.getResponseHeader("Accept-Ranges")) && f === "bytes", S2 = (f = d.getResponseHeader("Content-Encoding")) && f === "gzip", b2 = 1048576;
        m3 || (b2 = u3);
        var k2 = (M2, C) => {
          M2 > C && abort(`invalid range (${M2}, ${C}) or no bytes requested!`), C > u3 - 1 && abort(`only ${u3} bytes available! programmer error!`);
          var v3 = new XMLHttpRequest();
          return v3.open("GET", _2, false), u3 !== b2 && v3.setRequestHeader("Range", `bytes=${M2}-${C}`), v3.responseType = "arraybuffer", v3.overrideMimeType && v3.overrideMimeType("text/plain; charset=x-user-defined"), v3.send(null), v3.status >= 200 && v3.status < 300 || v3.status === 304 || abort(`Couldn't load ${_2}. Status: ${v3.status}`), v3.response !== void 0 ? new Uint8Array(v3.response || []) : intArrayFromString(v3.responseText ?? "", true);
        }, P4 = this;
        P4.setDataGetter((M2) => {
          var C = M2 * b2, v3 = (M2 + 1) * b2 - 1;
          return v3 = Math.min(v3, u3 - 1), typeof P4.chunks[M2] > "u" && (P4.chunks[M2] = k2(C, v3)), typeof P4.chunks[M2] > "u" && abort("doXHR failed!"), P4.chunks[M2];
        }), (S2 || !u3) && (b2 = u3 = 1, u3 = this.getter(0).length, b2 = u3, out("LazyFiles on gzip forces download of the whole file when length is accessed")), this._length = u3, this._chunkSize = b2, this.lengthKnown = true;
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
      var i = new a(), l = { isDevice: false, contents: i };
    } else l = { isDevice: false, url: _2 };
    var o3 = FS.createFile(e, t2, l, r, n);
    l.contents ? o3.contents = l.contents : l.url && (o3.contents = null, o3.url = l.url), Object.defineProperties(o3, { usedBytes: { get: function() {
      return this.contents.length;
    } } });
    var s2 = {};
    for (let [p2, d] of Object.entries(o3.stream_ops)) s2[p2] = (...u3) => (FS.forceLoadFile(o3), d(...u3));
    function c2(p2, d, u3, f, m3) {
      var S2 = p2.node.contents;
      if (m3 >= S2.length) return 0;
      var b2 = Math.min(S2.length - m3, f);
      if (S2.slice) for (var k2 = 0; k2 < b2; k2++) d[u3 + k2] = S2[m3 + k2];
      else for (k2 = 0; k2 < b2; k2++) d[u3 + k2] = S2.get(m3 + k2);
      return b2;
    }
    return s2.read = (p2, d, u3, f, m3) => (FS.forceLoadFile(o3), c2(p2, d, u3, f, m3)), s2.mmap = (p2, d, u3) => {
      FS.forceLoadFile(o3);
      var f = mmapAlloc(d);
      if (!f) throw new FS.ErrnoError(48);
      return c2(p2, HEAP8, f, d, u3), { ptr: f, allocated: true };
    }, o3.stream_ops = s2, o3;
  } }, findLibraryFS = (e, t2) => {
    if (runtimeInitialized) {
      if (PATH.isAbs(e)) try {
        return FS.lookupPath(e), e;
      } catch {
        return;
      }
      var _2 = (t2?.paths || []).map((r) => replaceORIGIN(t2?.parentLibPath, r));
      return withStackSave(() => {
        var r = stackAlloc(512), n = stringToUTF8OnStack(_2.join(":")), a = stringToUTF8OnStack(e), i = __emscripten_find_dylib(r, n, a, 512);
        return i ? UTF8ToString(i) : void 0;
      });
    }
  };
  function loadDynamicLibrary(e, t2 = { global: true, nodelete: true }, _2, r) {
    var n = LDSO.loadedLibsByName[e];
    if (n) return t2.global ? n.global || (n.global = true, mergeLibSymbols(n.exports, e)) : _2 && Object.assign(_2, n.exports), t2.nodelete && n.refcount !== 1 / 0 && (n.refcount = 1 / 0), n.refcount++, r && (LDSO.loadedLibsByHandle[r] = n), t2.loadAsync ? Promise.resolve(true) : true;
    n = newDSO(e, r, "loading"), n.refcount = t2.nodelete ? 1 / 0 : 1, n.global = t2.global;
    function a() {
      if (r) {
        var o3 = HEAPU32[r + 28 >> 2], s2 = HEAPU32[r + 32 >> 2];
        if (o3 && s2) {
          var c2 = HEAP8.slice(o3, o3 + s2);
          return t2.loadAsync ? Promise.resolve(c2) : c2;
        }
      }
      var p2 = findLibraryFS(e, t2.rpath);
      if (p2) return c2 = FS.readFile(p2, { encoding: "binary" }), t2.loadAsync ? Promise.resolve(c2) : c2;
      var d = locateFile(e);
      if (t2.loadAsync) return asyncLoad(d);
      if (!readBinary) throw new Error(`${d}: file not found, and synchronous loading of external files is not available`);
      return readBinary(d);
    }
    function i() {
      var o3 = preloadedWasm[e];
      return o3 ? t2.loadAsync ? Promise.resolve(o3) : o3 : t2.loadAsync ? a().then((s2) => loadWebAssemblyModule(s2, t2, e, _2, r)) : loadWebAssemblyModule(a(), t2, e, _2, r);
    }
    function l(o3) {
      n.global ? mergeLibSymbols(o3, e) : _2 && Object.assign(_2, o3), n.exports = o3;
    }
    return t2.loadAsync ? i().then((o3) => (l(o3), true)) : (l(i()), true);
  }
  var reportUndefinedSymbols = () => {
    for (var [e, t2] of Object.entries(GOT)) if (t2.value == -1) {
      var _2 = resolveGlobalSymbol(e, true).sym;
      if (!_2 && !t2.required) {
        t2.value = 0;
        continue;
      }
      if (typeof _2 == "function") t2.value = addFunction(_2, _2.sig);
      else if (typeof _2 == "number") t2.value = _2;
      else if (typeof _2.value == "number") t2.value = _2;
      else throw new Error(`bad export type for '${e}': ${typeof _2} (${_2})`);
    }
  }, loadDylibs = async () => {
    if (!dynamicLibraries.length) {
      reportUndefinedSymbols();
      return;
    }
    for (var e of dynamicLibraries) await loadDynamicLibrary(e, { loadAsync: true, global: true, nodelete: true, allowUndefined: true });
    reportUndefinedSymbols();
  }, noExitRuntime = false;
  function setValue(e, t2, _2 = "i8") {
    switch (_2.endsWith("*") && (_2 = "*"), _2) {
      case "i1":
        HEAP8[e] = t2;
        break;
      case "i8":
        HEAP8[e] = t2;
        break;
      case "i16":
        HEAP16[e >> 1] = t2;
        break;
      case "i32":
        HEAP32[e >> 2] = t2;
        break;
      case "i64":
        HEAP64[e >> 3] = BigInt(t2);
        break;
      case "float":
        HEAPF32[e >> 2] = t2;
        break;
      case "double":
        HEAPF64[e >> 3] = t2;
        break;
      case "*":
        HEAPU32[e >> 2] = t2;
        break;
      default:
        abort(`invalid type for setValue: ${_2}`);
    }
  }
  var wasmMemory, ___assert_fail = (e, t2, _2, r) => abort(`Assertion failed: ${UTF8ToString(e)}, at: ` + [t2 ? UTF8ToString(t2) : "unknown filename", _2, r ? UTF8ToString(r) : "unknown function"]);
  ___assert_fail.sig = "vppip";
  var ___call_sighandler = (e, t2) => getWasmTableEntry(e)(t2);
  ___call_sighandler.sig = "vpi";
  var SOCKFS = { callbacks: {}, on(e, t2) {
    SOCKFS.callbacks[e] = t2;
  }, emit(e, t2) {
    SOCKFS.callbacks[e]?.(t2);
    var _2 = e === "error" ? t2[0] : t2, r = { message: 65, open: 4, connection: 65, close: 17, error: 8 }[e];
    r && FS.getStream(_2)?.node.notifyListeners(r);
  }, mount(e) {
    return FS.createNode(null, "/", 16895, 0);
  }, createSocket(e, t2, _2) {
    if (e != 2) throw new FS.ErrnoError(5);
    if (t2 &= -526337, t2 != 1 && t2 != 2) throw new FS.ErrnoError(28);
    var r = t2 == 1;
    if (r && _2 && _2 != 6) throw new FS.ErrnoError(66);
    var n = { family: e, type: t2, protocol: _2, server: null, error: null, peers: {}, pending: [], recv_queue: [], sock_ops: SOCKFS.websocket_sock_ops }, a = SOCKFS.nextname(), i = FS.createNode(SOCKFS.root, a, 49152, 0);
    i.sock = n;
    var l = FS.createStream({ path: a, node: i, flags: 2, seekable: false, stream_ops: SOCKFS.stream_ops });
    return n.stream = l, n;
  }, getSocket(e) {
    var t2 = FS.getStream(e);
    return !t2 || !FS.isSocket(t2.node.mode) ? null : t2.node.sock;
  }, stream_ops: { getattr(e) {
    var t2 = e.node;
    return { dev: 1, ino: t2.id, mode: 49663, nlink: 1, uid: 0, gid: 0, rdev: 0, size: 0, atime: /* @__PURE__ */ new Date(0), mtime: /* @__PURE__ */ new Date(0), ctime: /* @__PURE__ */ new Date(0), blksize: 4096, blocks: 0 };
  }, poll(e) {
    var t2 = e.node.sock;
    return t2.sock_ops.poll(t2);
  }, ioctl(e, t2, _2) {
    var r = e.node.sock;
    return r.sock_ops.ioctl(r, t2, _2);
  }, read(e, t2, _2, r, n) {
    var a = e.node.sock, i = a.sock_ops.recvmsg(a, r);
    return i ? (t2.set(i.buffer, _2), i.buffer.length) : 0;
  }, write(e, t2, _2, r, n) {
    var a = e.node.sock;
    return a.sock_ops.sendmsg(a, t2, _2, r);
  }, close(e) {
    var t2 = e.node.sock;
    t2.sock_ops.close(t2);
  } }, nextname() {
    return SOCKFS.nextname.current || (SOCKFS.nextname.current = 0), `socket[${SOCKFS.nextname.current++}]`;
  }, websocket_sock_ops: { createPeer(e, t2, _2) {
    var r;
    if (typeof t2 == "object" && (r = t2, t2 = null, _2 = null), r) if (r._socket) t2 = r._socket.remoteAddress, _2 = r._socket.remotePort;
    else {
      var n = /ws[s]?:\/\/([^:]+):(\d+)/.exec(r.url);
      if (!n) throw new Error("WebSocket URL must be in the format ws(s)://address:port");
      t2 = n[1], _2 = parseInt(n[2], 10);
    }
    else try {
      var a = "ws://".replace("#", "//"), i = "binary", l = void 0;
      if (a === "ws://" || a === "wss://") {
        var o3 = t2.split("/");
        a = a + o3[0] + ":" + _2 + "/" + o3.slice(1).join("/");
      }
      i !== "null" && (i = i.replace(/^ +| +$/g, "").split(/ *, */), l = i);
      var s2;
      ENVIRONMENT_IS_NODE ? s2 = require("ws") : s2 = WebSocket, r = new s2(a, l), r.binaryType = "arraybuffer";
    } catch {
      throw new FS.ErrnoError(23);
    }
    var c2 = { addr: t2, port: _2, socket: r, msg_send_queue: [] };
    return SOCKFS.websocket_sock_ops.addPeer(e, c2), SOCKFS.websocket_sock_ops.handlePeerEvents(e, c2), e.type === 2 && typeof e.sport < "u" && c2.msg_send_queue.push(new Uint8Array([255, 255, 255, 255, 112, 111, 114, 116, (e.sport & 65280) >> 8, e.sport & 255])), c2;
  }, getPeer(e, t2, _2) {
    return e.peers[t2 + ":" + _2];
  }, addPeer(e, t2) {
    e.peers[t2.addr + ":" + t2.port] = t2;
  }, removePeer(e, t2) {
    delete e.peers[t2.addr + ":" + t2.port];
  }, handlePeerEvents(e, t2) {
    var _2 = true;
    function r() {
      e.connecting = false, SOCKFS.emit("open", e.stream.fd);
      try {
        for (var a = t2.msg_send_queue.shift(); a; ) t2.socket.send(a), a = t2.msg_send_queue.shift();
      } catch {
        t2.socket.close();
      }
    }
    function n(a) {
      if (typeof a == "string") {
        var i = new TextEncoder();
        a = i.encode(a);
      } else {
        if (a.byteLength == 0) return;
        a = new Uint8Array(a);
      }
      var l = _2;
      if (_2 = false, l && a.length === 10 && a[0] === 255 && a[1] === 255 && a[2] === 255 && a[3] === 255 && a[4] === 112 && a[5] === 111 && a[6] === 114 && a[7] === 116) {
        var o3 = a[8] << 8 | a[9];
        SOCKFS.websocket_sock_ops.removePeer(e, t2), t2.port = o3, SOCKFS.websocket_sock_ops.addPeer(e, t2);
        return;
      }
      e.recv_queue.push({ addr: t2.addr, port: t2.port, data: a }), SOCKFS.emit("message", e.stream.fd);
    }
    if (ENVIRONMENT_IS_NODE) {
      t2.socket.on("open", r), t2.socket.on("message", (a, i) => {
        i && n(new Uint8Array(a).buffer);
      }), t2.socket.on("close", () => SOCKFS.emit("close", e.stream.fd)), t2.socket.on("error", () => {
        e.error = 14, SOCKFS.emit("error", [e.stream.fd, e.error, "ECONNREFUSED: Connection refused"]);
      });
      return;
    }
    t2.socket.onopen = r, t2.socket.onclose = () => SOCKFS.emit("close", e.stream.fd), t2.socket.onmessage = (a) => n(a.data), t2.socket.onerror = () => {
      e.error = 14, SOCKFS.emit("error", [e.stream.fd, e.error, "ECONNREFUSED: Connection refused"]);
    };
  }, poll(e) {
    if (e.type === 1 && (e.server || e.listening)) return e.error ? 8 : e.server ? e.pending.length ? 65 : 0 : 16;
    var t2 = 0;
    e.error && (t2 |= 8);
    var _2 = e.type === 1 ? SOCKFS.websocket_sock_ops.getPeer(e, e.daddr, e.dport) : null;
    return (e.recv_queue.length || !_2 || _2 && _2.socket.readyState === _2.socket.CLOSING || _2 && _2.socket.readyState === _2.socket.CLOSED) && (t2 |= 65), (!_2 || _2 && _2.socket.readyState === _2.socket.OPEN) && (t2 |= 4), (_2 && _2.socket.readyState === _2.socket.CLOSING || _2 && _2.socket.readyState === _2.socket.CLOSED) && (e.connecting ? t2 |= 4 : t2 |= 8208), t2;
  }, ioctl(e, t2, _2) {
    switch (t2) {
      case 21531:
        var r = 0;
        return e.recv_queue.length && (r = e.recv_queue[0].data.length), HEAP32[_2 >> 2] = r, 0;
      case 21537:
        var n = HEAP32[_2 >> 2];
        return n ? e.stream.flags |= 2048 : e.stream.flags &= -2049, 0;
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
    for (var t2 of Object.values(e.peers)) {
      try {
        t2.socket.close();
      } catch {
      }
      SOCKFS.websocket_sock_ops.removePeer(e, t2);
    }
    return 0;
  }, bind(e, t2, _2) {
    if (typeof e.saddr < "u" || typeof e.sport < "u") throw new FS.ErrnoError(28);
    if (e.saddr = t2, e.sport = _2, e.type === 2) {
      e.server && (e.server.close(), e.server = null);
      try {
        e.sock_ops.listen(e, 0);
      } catch (r) {
        if (r.name !== "ErrnoError" || r.errno !== 138) throw r;
      }
    }
  }, connect(e, t2, _2) {
    if (e.server) throw new FS.ErrnoError(138);
    if (typeof e.daddr < "u" && typeof e.dport < "u") {
      var r = SOCKFS.websocket_sock_ops.getPeer(e, e.daddr, e.dport);
      if (r) throw r.socket.readyState === r.socket.CONNECTING ? new FS.ErrnoError(7) : new FS.ErrnoError(30);
    }
    var n = SOCKFS.websocket_sock_ops.createPeer(e, t2, _2);
    e.daddr = n.addr, e.dport = n.port, e.connecting = true;
  }, listen(e, t2) {
    if (!ENVIRONMENT_IS_NODE) throw new FS.ErrnoError(138);
    if (e.server || e.listening) throw new FS.ErrnoError(28);
    var _2 = require("ws").Server, r = e.saddr;
    e.server = new _2({ host: r, port: e.sport }), e.listening = true, SOCKFS.emit("listen", e.stream.fd), e.server.on("connection", (n) => {
      if (e.type === 1) {
        var a = SOCKFS.createSocket(e.family, e.type, e.protocol), i = SOCKFS.websocket_sock_ops.createPeer(a, n);
        a.daddr = i.addr, a.dport = i.port, e.pending.push(a), SOCKFS.emit("connection", a.stream.fd), e.stream.node.notifyListeners(65);
      } else SOCKFS.websocket_sock_ops.createPeer(e, n), SOCKFS.emit("connection", e.stream.fd);
    }), e.server.on("close", () => {
      SOCKFS.emit("close", e.stream.fd), e.server = null;
    }), e.server.on("error", (n) => {
      if (e.error = n.code && ERRNO_CODES[n.code] || 29, SOCKFS.emit("error", [e.stream.fd, e.error, n.message || n.code || "Server error"]), e.server) {
        try {
          e.server.close();
        } catch {
        }
        e.server = null;
      }
    });
  }, accept(e) {
    if (e.error) {
      var t2 = e.error;
      throw e.error = null, new FS.ErrnoError(t2);
    }
    if (!e.server || !e.pending.length) throw new FS.ErrnoError(28);
    var _2 = e.pending.shift();
    return _2.stream.flags = e.stream.flags, _2;
  }, getname(e, t2) {
    var _2, r;
    if (t2) {
      if (e.daddr === void 0 || e.dport === void 0) throw new FS.ErrnoError(53);
      _2 = e.daddr, r = e.dport;
    } else _2 = e.saddr || 0, r = e.sport || 0;
    return { addr: _2, port: r };
  }, sendmsg(e, t2, _2, r, n, a) {
    if (e.type === 2) {
      if ((n === void 0 || a === void 0) && (n = e.daddr, a = e.dport), n === void 0 || a === void 0) throw new FS.ErrnoError(17);
    } else n = e.daddr, a = e.dport;
    var i = SOCKFS.websocket_sock_ops.getPeer(e, n, a);
    if (e.type === 1 && (!i || i.socket.readyState === i.socket.CLOSING || i.socket.readyState === i.socket.CLOSED)) throw new FS.ErrnoError(53);
    ArrayBuffer.isView(t2) && (_2 += t2.byteOffset, t2 = t2.buffer);
    var l = t2.slice(_2, _2 + r);
    if (!i || i.socket.readyState !== i.socket.OPEN) return e.type === 2 && (!i || i.socket.readyState === i.socket.CLOSING || i.socket.readyState === i.socket.CLOSED) && (i = SOCKFS.websocket_sock_ops.createPeer(e, n, a)), i.msg_send_queue.push(l), r;
    try {
      return i.socket.send(l), r;
    } catch {
      throw new FS.ErrnoError(28);
    }
  }, recvmsg(e, t2, _2) {
    if (e.type === 1 && e.server) throw new FS.ErrnoError(53);
    var r = _2 & 2, n = e.recv_queue[0];
    if (!n) {
      if (e.type === 1) {
        var a = SOCKFS.websocket_sock_ops.getPeer(e, e.daddr, e.dport);
        if (!a) throw new FS.ErrnoError(53);
        if (a.socket.readyState === a.socket.CLOSING || a.socket.readyState === a.socket.CLOSED) return null;
        throw new FS.ErrnoError(6);
      }
      throw new FS.ErrnoError(6);
    }
    var i = n.data.byteLength || n.data.length, l = n.data.byteOffset || 0, o3 = n.data.buffer || n.data, s2 = Math.min(t2, i), c2 = { buffer: new Uint8Array(o3, l, s2), addr: n.addr, port: n.port };
    if (r) return c2;
    if (e.recv_queue.shift(), e.type === 1 && s2 < i) {
      var p2 = i - s2;
      n.data = new Uint8Array(o3, l + s2, p2), e.recv_queue.unshift(n);
    }
    return c2;
  } } }, getSocketFromFD = (e) => {
    var t2 = SOCKFS.getSocket(e);
    if (!t2) throw new FS.ErrnoError(8);
    return t2;
  }, inetPton4 = (e) => {
    for (var t2 = e.split("."), _2 = 0; _2 < 4; _2++) {
      var r = Number(t2[_2]);
      if (isNaN(r)) return null;
      t2[_2] = r;
    }
    return (t2[0] | t2[1] << 8 | t2[2] << 16 | t2[3] << 24) >>> 0;
  }, inetPton6 = (e) => {
    var t2, _2, r, n, a = [];
    if (!/^((?=.*::)(?!.*::.+::)(::)?([\dA-F]{1,4}:(:|\b)|){5}|([\dA-F]{1,4}:){6})((([\dA-F]{1,4}((?!\3)::|:\b|$))|(?!\2\3)){2}|(((2[0-4]|1\d|[1-9])?\d|25[0-5])\.?\b){4})$/i.test(e)) return null;
    if (e === "::") return [0, 0, 0, 0, 0, 0, 0, 0];
    for (e.startsWith("::") ? e = e.replace("::", "Z:") : e = e.replace("::", ":Z:"), e.indexOf(".") > 0 ? (e = e.replace(new RegExp("[.]", "g"), ":"), t2 = e.split(":"), t2[t2.length - 4] = Number(t2[t2.length - 4]) + Number(t2[t2.length - 3]) * 256, t2[t2.length - 3] = Number(t2[t2.length - 2]) + Number(t2[t2.length - 1]) * 256, t2 = t2.slice(0, t2.length - 2)) : t2 = e.split(":"), r = 0, n = 0, _2 = 0; _2 < t2.length; _2++) if (typeof t2[_2] == "string") if (t2[_2] === "Z") {
      for (n = 0; n < 8 - t2.length + 1; n++) a[_2 + n] = 0;
      r = n - 1;
    } else a[_2 + r] = _htons(parseInt(t2[_2], 16));
    else a[_2 + r] = t2[_2];
    return [a[1] << 16 | a[0], a[3] << 16 | a[2], a[5] << 16 | a[4], a[7] << 16 | a[6]];
  }, DNS = { address_map: { id: 1, addrs: {}, names: {} }, lookup_name(e) {
    var t2 = inetPton4(e);
    if (t2 !== null || (t2 = inetPton6(e), t2 !== null)) return e;
    var _2;
    if (DNS.address_map.addrs[e]) _2 = DNS.address_map.addrs[e];
    else {
      var r = DNS.address_map.id++;
      _2 = "172.29." + (r & 255) + "." + (r & 65280), DNS.address_map.names[_2] = e, DNS.address_map.addrs[e] = _2;
    }
    return _2;
  }, lookup_addr(e) {
    return DNS.address_map.names[e] ? DNS.address_map.names[e] : null;
  } }, writeSockaddr = (e, t2, _2, r, n) => {
    switch (t2) {
      case 2:
        _2 = inetPton4(DNS.lookup_name(_2)), zeroMemory(e, 16), n && (HEAP32[n >> 2] = 16), HEAP16[e >> 1] = t2, HEAP32[e + 4 >> 2] = _2, HEAP16[e + 2 >> 1] = _htons(r);
        break;
      case 10:
        _2 = inetPton6(DNS.lookup_name(_2)), zeroMemory(e, 28), n && (HEAP32[n >> 2] = 28), HEAP32[e >> 2] = t2, HEAP32[e + 8 >> 2] = _2[0], HEAP32[e + 12 >> 2] = _2[1], HEAP32[e + 16 >> 2] = _2[2], HEAP32[e + 20 >> 2] = _2[3], HEAP16[e + 2 >> 1] = _htons(r);
        break;
      default:
        return 5;
    }
    return 0;
  };
  function ___syscall_accept4(e, t2, _2) {
    try {
      var r = getSocketFromFD(e), n = r.sock_ops.accept(r);
      return t2 && writeSockaddr(t2, n.family, n.daddr, n.dport, _2), n.stream.fd;
    } catch (a) {
      if (typeof FS > "u" || a.name !== "ErrnoError") throw a;
      return -a.errno;
    }
  }
  ___syscall_accept4.sig = "iippiii";
  var inetNtop4 = (e) => (e & 255) + "." + (e >> 8 & 255) + "." + (e >> 16 & 255) + "." + (e >> 24 & 255), inetNtop6 = (e) => {
    var t2 = "", _2 = 0, r = 0, n = 0, a = 0, i = 0, l = 0, o3 = [e[0] & 65535, e[0] >> 16, e[1] & 65535, e[1] >> 16, e[2] & 65535, e[2] >> 16, e[3] & 65535, e[3] >> 16], s2 = true, c2 = "";
    for (l = 0; l < 5; l++) if (o3[l]) {
      s2 = false;
      break;
    }
    if (s2) {
      if (c2 = inetNtop4(o3[6] | o3[7] << 16), o3[5] === -1) return t2 = "::ffff:", t2 += c2, t2;
      if (!o3[5]) return t2 = "::", c2 === "0.0.0.0" && (c2 = ""), c2 === "0.0.0.1" && (c2 = "1"), t2 += c2, t2;
    }
    for (_2 = 0; _2 < 8; _2++) o3[_2] || (_2 - n > 1 && (i = 0), n = _2, i++), i > r && (r = i, a = _2 - r + 1);
    for (_2 = 0; _2 < 8; _2++) {
      if (r > 1 && !o3[_2] && _2 >= a && _2 < a + r) {
        _2 === a && (t2 += ":", a || (t2 += ":"));
        continue;
      }
      t2 += Number(_ntohs(o3[_2] & 65535)).toString(16), t2 += _2 < 7 ? ":" : "";
    }
    return t2;
  }, readSockaddr = (e, t2) => {
    var _2 = HEAP16[e >> 1], r = _ntohs(HEAPU16[e + 2 >> 1]), n;
    switch (_2) {
      case 2:
        if (t2 !== 16) return { errno: 28 };
        n = HEAP32[e + 4 >> 2], n = inetNtop4(n);
        break;
      case 10:
        if (t2 !== 28) return { errno: 28 };
        n = [HEAP32[e + 8 >> 2], HEAP32[e + 12 >> 2], HEAP32[e + 16 >> 2], HEAP32[e + 20 >> 2]], n = inetNtop6(n);
        break;
      default:
        return { errno: 5 };
    }
    return { family: _2, addr: n, port: r };
  }, getSocketAddress = (e, t2) => {
    var _2 = readSockaddr(e, t2);
    if (_2.errno) throw new FS.ErrnoError(_2.errno);
    return _2.addr = DNS.lookup_addr(_2.addr) || _2.addr, _2;
  };
  function ___syscall_bind(e, t2, _2) {
    try {
      var r = getSocketFromFD(e), n = getSocketAddress(t2, _2);
      return r.sock_ops.bind(r, n.addr, n.port), 0;
    } catch (a) {
      if (typeof FS > "u" || a.name !== "ErrnoError") throw a;
      return -a.errno;
    }
  }
  ___syscall_bind.sig = "iipiiii";
  var SYSCALLS = { currentUmask: 18, calculateAt(e, t2, _2 = false) {
    if (PATH.isAbs(t2)) return t2;
    var r;
    if (e === -100) r = FS.cwd();
    else {
      var n = SYSCALLS.getStreamFromFD(e);
      r = n.path;
    }
    if (t2.length == 0) {
      if (!_2) throw new FS.ErrnoError(44);
      return r;
    }
    return r + "/" + t2;
  }, writeStat(e, t2) {
    HEAPU32[e >> 2] = t2.dev, HEAPU32[e + 4 >> 2] = t2.mode, HEAPU32[e + 8 >> 2] = t2.nlink, HEAPU32[e + 12 >> 2] = t2.uid, HEAPU32[e + 16 >> 2] = t2.gid, HEAPU32[e + 20 >> 2] = t2.rdev, HEAP64[e + 24 >> 3] = BigInt(t2.size), HEAP32[e + 32 >> 2] = 4096, HEAP32[e + 36 >> 2] = t2.blocks;
    var _2 = t2.atime.getTime(), r = t2.mtime.getTime(), n = t2.ctime.getTime();
    return HEAP64[e + 40 >> 3] = BigInt(Math.floor(_2 / 1e3)), HEAPU32[e + 48 >> 2] = _2 % 1e3 * 1e3 * 1e3, HEAP64[e + 56 >> 3] = BigInt(Math.floor(r / 1e3)), HEAPU32[e + 64 >> 2] = r % 1e3 * 1e3 * 1e3, HEAP64[e + 72 >> 3] = BigInt(Math.floor(n / 1e3)), HEAPU32[e + 80 >> 2] = n % 1e3 * 1e3 * 1e3, HEAP64[e + 88 >> 3] = BigInt(t2.ino), 0;
  }, writeStatFs(e, t2) {
    HEAPU32[e + 4 >> 2] = t2.bsize, HEAPU32[e + 60 >> 2] = t2.bsize, HEAP64[e + 8 >> 3] = BigInt(t2.blocks), HEAP64[e + 16 >> 3] = BigInt(t2.bfree), HEAP64[e + 24 >> 3] = BigInt(t2.bavail), HEAP64[e + 32 >> 3] = BigInt(t2.files), HEAP64[e + 40 >> 3] = BigInt(t2.ffree), HEAPU32[e + 48 >> 2] = t2.fsid, HEAPU32[e + 64 >> 2] = t2.flags, HEAPU32[e + 56 >> 2] = t2.namelen;
  }, doMsync(e, t2, _2, r, n) {
    if (!FS.isFile(t2.node.mode)) throw new FS.ErrnoError(43);
    if (r & 2) return 0;
    var a = HEAPU8.subarray(e, e + _2);
    FS.msync(t2, a, n, _2, r);
  }, getStreamFromFD(e) {
    var t2 = FS.getStreamChecked(e);
    return t2;
  }, varargs: void 0, getStr(e) {
    var t2 = UTF8ToString(e);
    return t2;
  } };
  function ___syscall_chdir(e) {
    try {
      return e = SYSCALLS.getStr(e), FS.chdir(e), 0;
    } catch (t2) {
      if (typeof FS > "u" || t2.name !== "ErrnoError") throw t2;
      return -t2.errno;
    }
  }
  ___syscall_chdir.sig = "ip";
  function ___syscall_chmod(e, t2) {
    try {
      return e = SYSCALLS.getStr(e), FS.chmod(e, t2), 0;
    } catch (_2) {
      if (typeof FS > "u" || _2.name !== "ErrnoError") throw _2;
      return -_2.errno;
    }
  }
  ___syscall_chmod.sig = "ipi";
  function ___syscall_connect(e, t2, _2) {
    try {
      var r = getSocketFromFD(e), n = getSocketAddress(t2, _2);
      return r.sock_ops.connect(r, n.addr, n.port), 0;
    } catch (a) {
      if (typeof FS > "u" || a.name !== "ErrnoError") throw a;
      return -a.errno;
    }
  }
  ___syscall_connect.sig = "iipiiii";
  function ___syscall_dup(e) {
    try {
      var t2 = SYSCALLS.getStreamFromFD(e);
      return FS.dupStream(t2).fd;
    } catch (_2) {
      if (typeof FS > "u" || _2.name !== "ErrnoError") throw _2;
      return -_2.errno;
    }
  }
  ___syscall_dup.sig = "ii";
  function ___syscall_dup3(e, t2, _2) {
    try {
      if (e === t2 || _2 & -524289) return -28;
      var r = SYSCALLS.getStreamFromFD(e);
      if (t2 < 0 || t2 >= FS.MAX_OPEN_FDS) return -8;
      var n = FS.getStream(t2);
      n && FS.close(n);
      var a = FS.dupStream(r, t2);
      return _2 & 524288 && (a.flags |= 524288), a.fd;
    } catch (i) {
      if (typeof FS > "u" || i.name !== "ErrnoError") throw i;
      return -i.errno;
    }
  }
  ___syscall_dup3.sig = "iiii";
  function ___syscall_faccessat(e, t2, _2) {
    try {
      if (t2 = SYSCALLS.getStr(t2), t2 = SYSCALLS.calculateAt(e, t2), _2 & -8) return -28;
      var r = FS.lookupPath(t2, { follow: true }), n = r.node;
      if (!n) return -44;
      var a = "";
      return _2 & 4 && (a += "r"), _2 & 2 && (a += "w"), _2 & 1 && (a += "x"), a && FS.nodePermissions(n, a) ? -2 : 0;
    } catch (i) {
      if (typeof FS > "u" || i.name !== "ErrnoError") throw i;
      return -i.errno;
    }
  }
  ___syscall_faccessat.sig = "iipii";
  var INT53_MAX = 9007199254740992, INT53_MIN = -9007199254740992, bigintToI53Checked = (e) => e < INT53_MIN || e > INT53_MAX ? NaN : Number(e);
  function ___syscall_fadvise64(e, t2, _2) {
    t2 = bigintToI53Checked(t2), _2 = bigintToI53Checked(_2);
    try {
      return SYSCALLS.getStreamFromFD(e).seekable ? 0 : -70;
    } catch (r) {
      if (typeof FS > "u" || r.name !== "ErrnoError") throw r;
      return -r.errno;
    }
  }
  ___syscall_fadvise64.sig = "iijji";
  function ___syscall_fallocate(e, t2, _2, r) {
    _2 = bigintToI53Checked(_2), r = bigintToI53Checked(r);
    try {
      if (isNaN(_2) || isNaN(r)) return -22;
      if (t2 != 0) return -138;
      if (_2 < 0 || r < 0) return -28;
      if (!SYSCALLS.getStreamFromFD(e).seekable) return -70;
      var n = FS.fstat(e).size, a = _2 + r;
      return a > n && FS.ftruncate(e, a), 0;
    } catch (i) {
      if (typeof FS > "u" || i.name !== "ErrnoError") throw i;
      return -i.errno;
    }
  }
  ___syscall_fallocate.sig = "iiijj";
  function ___syscall_fchmod(e, t2) {
    try {
      return FS.fchmod(e, t2), 0;
    } catch (_2) {
      if (typeof FS > "u" || _2.name !== "ErrnoError") throw _2;
      return -_2.errno;
    }
  }
  ___syscall_fchmod.sig = "iii";
  function ___syscall_fchmodat2(e, t2, _2, r) {
    try {
      var n = r & 256;
      return t2 = SYSCALLS.getStr(t2), t2 = SYSCALLS.calculateAt(e, t2), FS.chmod(t2, _2, n), 0;
    } catch (a) {
      if (typeof FS > "u" || a.name !== "ErrnoError") throw a;
      return -a.errno;
    }
  }
  ___syscall_fchmodat2.sig = "iipii";
  function ___syscall_fchown32(e, t2, _2) {
    try {
      return FS.fchown(e, t2, _2), 0;
    } catch (r) {
      if (typeof FS > "u" || r.name !== "ErrnoError") throw r;
      return -r.errno;
    }
  }
  ___syscall_fchown32.sig = "iiii";
  function ___syscall_fchownat(e, t2, _2, r, n) {
    try {
      t2 = SYSCALLS.getStr(t2);
      var a = n & 256;
      return n &= -257, t2 = SYSCALLS.calculateAt(e, t2), (a ? FS.lchown : FS.chown)(t2, _2, r), 0;
    } catch (i) {
      if (typeof FS > "u" || i.name !== "ErrnoError") throw i;
      return -i.errno;
    }
  }
  ___syscall_fchownat.sig = "iipiii";
  var syscallGetVarargI = () => {
    var e = HEAP32[+SYSCALLS.varargs >> 2];
    return SYSCALLS.varargs += 4, e;
  }, syscallGetVarargP = syscallGetVarargI;
  function ___syscall_fcntl64(e, t2, _2) {
    SYSCALLS.varargs = _2;
    try {
      var r = SYSCALLS.getStreamFromFD(e);
      switch (t2) {
        case 0:
          var n = syscallGetVarargI();
          if (n < 0) return -28;
          for (; FS.streams[n]; ) n++;
          var a;
          return a = FS.dupStream(r, n), a.fd;
        case 1:
        case 2:
          return 0;
        case 3:
          return r.flags;
        case 4:
          return n = syscallGetVarargI(), r.flags = r.flags & -289793 | n & 289792, 0;
        case 12:
          return n = syscallGetVarargP(), HEAP16[n + 0 >> 1] = 2, 0;
        case 13:
        case 14:
          return 0;
      }
      return -28;
    } catch (i) {
      if (typeof FS > "u" || i.name !== "ErrnoError") throw i;
      return -i.errno;
    }
  }
  ___syscall_fcntl64.sig = "iiip";
  function ___syscall_fdatasync(e) {
    try {
      return SYSCALLS.getStreamFromFD(e), 0;
    } catch (t2) {
      if (typeof FS > "u" || t2.name !== "ErrnoError") throw t2;
      return -t2.errno;
    }
  }
  ___syscall_fdatasync.sig = "ii";
  function ___syscall_fstat64(e, t2) {
    try {
      return SYSCALLS.writeStat(t2, FS.fstat(e));
    } catch (_2) {
      if (typeof FS > "u" || _2.name !== "ErrnoError") throw _2;
      return -_2.errno;
    }
  }
  ___syscall_fstat64.sig = "iip";
  function ___syscall_ftruncate64(e, t2) {
    t2 = bigintToI53Checked(t2);
    try {
      return isNaN(t2) ? -22 : (FS.ftruncate(e, t2), 0);
    } catch (_2) {
      if (typeof FS > "u" || _2.name !== "ErrnoError") throw _2;
      return -_2.errno;
    }
  }
  ___syscall_ftruncate64.sig = "iij";
  function ___syscall_getcwd(e, t2) {
    try {
      if (!t2) return -28;
      var _2 = FS.cwd(), r = lengthBytesUTF8(_2) + 1;
      return t2 < r ? -68 : (stringToUTF8(_2, e, t2), r);
    } catch (n) {
      if (typeof FS > "u" || n.name !== "ErrnoError") throw n;
      return -n.errno;
    }
  }
  ___syscall_getcwd.sig = "ipp";
  function ___syscall_getdents64(e, t2, _2) {
    try {
      var r = SYSCALLS.getStreamFromFD(e);
      r.getdents || (r.getdents = FS.readdir(r.path));
      for (var n = 0, a = FS.llseek(r, 0, 1), i = Math.floor(a / 280), l = Math.min(r.getdents.length, i + Math.floor(_2 / 280)), o3 = i; o3 < l; o3++) {
        var s2, c2, p2 = r.getdents[o3];
        if (p2 === ".") s2 = r.node.id, c2 = 4;
        else if (p2 === "..") {
          var d = FS.lookupPath(r.path, { parent: true });
          s2 = d.node.id, c2 = 4;
        } else {
          var u3;
          try {
            u3 = FS.lookupNode(r.node, p2);
          } catch (f) {
            if (f?.errno === 28) continue;
            throw f;
          }
          s2 = u3.id, c2 = FS.isChrdev(u3.mode) ? 2 : FS.isDir(u3.mode) ? 4 : FS.isLink(u3.mode) ? 10 : 8;
        }
        HEAP64[t2 + n >> 3] = BigInt(s2), HEAP64[t2 + n + 8 >> 3] = BigInt((o3 + 1) * 280), HEAP16[t2 + n + 16 >> 1] = 280, HEAP8[t2 + n + 18] = c2, stringToUTF8(p2, t2 + n + 19, 256), n += 280;
      }
      return FS.llseek(r, o3 * 280, 0), n;
    } catch (f) {
      if (typeof FS > "u" || f.name !== "ErrnoError") throw f;
      return -f.errno;
    }
  }
  ___syscall_getdents64.sig = "iipp";
  var ___syscall_getegid32 = () => 0;
  ___syscall_getegid32.sig = "i";
  var ___syscall_geteuid32 = () => 0;
  ___syscall_geteuid32.sig = "i";
  var ___syscall_getgid32 = () => 0;
  ___syscall_getgid32.sig = "i";
  function ___syscall_getsockname(e, t2, _2) {
    try {
      var r = getSocketFromFD(e);
      return writeSockaddr(t2, r.family, r.saddr || "0.0.0.0", r.sport, _2), 0;
    } catch (n) {
      if (typeof FS > "u" || n.name !== "ErrnoError") throw n;
      return -n.errno;
    }
  }
  ___syscall_getsockname.sig = "iippiii";
  function ___syscall_getsockopt(e, t2, _2, r, n) {
    try {
      var a = getSocketFromFD(e);
      return t2 === 1 && _2 === 4 ? (HEAP32[r >> 2] = a.error, HEAP32[n >> 2] = 4, a.error = null, 0) : -50;
    } catch (i) {
      if (typeof FS > "u" || i.name !== "ErrnoError") throw i;
      return -i.errno;
    }
  }
  ___syscall_getsockopt.sig = "iiiippi";
  var ___syscall_getuid32 = () => 0;
  ___syscall_getuid32.sig = "i";
  function ___syscall_ioctl(e, t2, _2) {
    SYSCALLS.varargs = _2;
    try {
      var r = SYSCALLS.getStreamFromFD(e);
      switch (t2) {
        case 21509:
          return r.tty ? 0 : -59;
        case 21505:
          if (!r.tty) return -59;
          if (r.tty.ops.ioctl_tcgets) {
            var n = r.tty.ops.ioctl_tcgets(r), a = syscallGetVarargP();
            HEAP32[a >> 2] = n.c_iflag || 0, HEAP32[a + 4 >> 2] = n.c_oflag || 0, HEAP32[a + 8 >> 2] = n.c_cflag || 0, HEAP32[a + 12 >> 2] = n.c_lflag || 0;
            for (var i = 0; i < 32; i++) HEAP8[a + i + 17] = n.c_cc[i] || 0;
            return 0;
          }
          return 0;
        case 21510:
        case 21511:
        case 21512:
          return r.tty ? 0 : -59;
        case 21506:
        case 21507:
        case 21508:
          if (!r.tty) return -59;
          if (r.tty.ops.ioctl_tcsets) {
            a = syscallGetVarargP();
            var l = HEAP32[a >> 2], o3 = HEAP32[a + 4 >> 2], s2 = HEAP32[a + 8 >> 2], c2 = HEAP32[a + 12 >> 2], p2 = [];
            for (i = 0; i < 32; i++) p2.push(HEAP8[a + i + 17]);
            return r.tty.ops.ioctl_tcsets(r.tty, t2, { c_iflag: l, c_oflag: o3, c_cflag: s2, c_lflag: c2, c_cc: p2 });
          }
          return 0;
        case 21519:
          return r.tty ? (a = syscallGetVarargP(), HEAP32[a >> 2] = 0, 0) : -59;
        case 21520:
          return r.tty ? -28 : -59;
        case 21537:
        case 21531:
          return a = syscallGetVarargP(), FS.ioctl(r, t2, a);
        case 21523:
          if (!r.tty) return -59;
          if (r.tty.ops.ioctl_tiocgwinsz) {
            var d = r.tty.ops.ioctl_tiocgwinsz(r.tty);
            a = syscallGetVarargP(), HEAP16[a >> 1] = d[0], HEAP16[a + 2 >> 1] = d[1];
          }
          return 0;
        case 21524:
          return r.tty ? 0 : -59;
        case 21515:
          return r.tty ? 0 : -59;
        default:
          return -28;
      }
    } catch (u3) {
      if (typeof FS > "u" || u3.name !== "ErrnoError") throw u3;
      return -u3.errno;
    }
  }
  ___syscall_ioctl.sig = "iiip";
  function ___syscall_linkat(e, t2, _2, r, n) {
    try {
      return t2 = SYSCALLS.getStr(t2), r = SYSCALLS.getStr(r), t2 = SYSCALLS.calculateAt(e, t2), r = SYSCALLS.calculateAt(_2, r), FS.link(t2, r, n), 0;
    } catch (a) {
      if (typeof FS > "u" || a.name !== "ErrnoError") throw a;
      return -a.errno;
    }
  }
  ___syscall_linkat.sig = "iipipi";
  function ___syscall_listen(e, t2) {
    try {
      var _2 = getSocketFromFD(e);
      return _2.sock_ops.listen(_2, t2), 0;
    } catch (r) {
      if (typeof FS > "u" || r.name !== "ErrnoError") throw r;
      return -r.errno;
    }
  }
  ___syscall_listen.sig = "iiiiiii";
  function ___syscall_lstat64(e, t2) {
    try {
      return e = SYSCALLS.getStr(e), SYSCALLS.writeStat(t2, FS.lstat(e));
    } catch (_2) {
      if (typeof FS > "u" || _2.name !== "ErrnoError") throw _2;
      return -_2.errno;
    }
  }
  ___syscall_lstat64.sig = "ipp";
  function ___syscall_mkdirat(e, t2, _2) {
    try {
      return t2 = SYSCALLS.getStr(t2), t2 = SYSCALLS.calculateAt(e, t2), _2 &= ~SYSCALLS.currentUmask, FS.mkdir(t2, _2), 0;
    } catch (r) {
      if (typeof FS > "u" || r.name !== "ErrnoError") throw r;
      return -r.errno;
    }
  }
  ___syscall_mkdirat.sig = "iipi";
  function ___syscall_newfstatat(e, t2, _2, r) {
    try {
      t2 = SYSCALLS.getStr(t2);
      var n = r & 256, a = r & 4096;
      return r &= -6401, t2 = SYSCALLS.calculateAt(e, t2, a), SYSCALLS.writeStat(_2, n ? FS.lstat(t2) : FS.stat(t2));
    } catch (i) {
      if (typeof FS > "u" || i.name !== "ErrnoError") throw i;
      return -i.errno;
    }
  }
  ___syscall_newfstatat.sig = "iippi";
  function ___syscall_openat(e, t2, _2, r) {
    SYSCALLS.varargs = r;
    try {
      t2 = SYSCALLS.getStr(t2), t2 = SYSCALLS.calculateAt(e, t2);
      var n = r ? syscallGetVarargI() : 0;
      return _2 & 64 && (n &= ~SYSCALLS.currentUmask), FS.open(t2, _2, n).fd;
    } catch (a) {
      if (typeof FS > "u" || a.name !== "ErrnoError") throw a;
      return -a.errno;
    }
  }
  ___syscall_openat.sig = "iipip";
  var PIPEFS = { BUCKET_BUFFER_SIZE: 8192, mount(e) {
    return FS.createNode(null, "/", 16895, 0);
  }, createPipe() {
    var e = { buckets: [], writerCount: 1, writeClosed: false, readerCount: 1, readClosed: false, timestamp: /* @__PURE__ */ new Date() };
    e.buckets.push({ buffer: new Uint8Array(PIPEFS.BUCKET_BUFFER_SIZE), offset: 0, roffset: 0 });
    var t2 = PIPEFS.nextname(), _2 = PIPEFS.nextname(), r = FS.createNode(PIPEFS.root, t2, 4096, 0), n = FS.createNode(PIPEFS.root, _2, 4096, 0);
    r.pipe = e, n.pipe = e, e.readNode = r, e.writeNode = n;
    var a = FS.createStream({ path: t2, node: r, flags: 0, seekable: false, stream_ops: PIPEFS.stream_ops });
    r.stream = a;
    var i = FS.createStream({ path: _2, node: n, flags: 1, seekable: false, stream_ops: PIPEFS.stream_ops });
    return n.stream = i, { readable_fd: a.fd, writable_fd: i.fd };
  }, stream_ops: { getattr(e) {
    var t2 = e.node, _2 = t2.pipe.timestamp;
    return { dev: 14, ino: t2.id, mode: 4480, nlink: 1, uid: 0, gid: 0, rdev: 0, size: 0, atime: _2, mtime: _2, ctime: _2, blksize: 4096, blocks: 0 };
  }, poll(e) {
    var t2 = e.node.pipe;
    if ((e.flags & 2097155) === 1) {
      var _2 = 260;
      return t2.readClosed && (_2 |= 8), _2;
    }
    _2 = 0;
    for (var r of t2.buckets) if (r.offset - r.roffset > 0) {
      _2 = 65;
      break;
    }
    return t2.writeClosed && (_2 |= 17), _2;
  }, dup(e) {
    var t2 = e.node.pipe;
    (e.flags & 2097155) === 1 ? t2.writerCount++ : t2.readerCount++;
  }, ioctl(e, t2, _2) {
    if (t2 == 21531) {
      var r = e.node.pipe, n = 0;
      for (var a of r.buckets) n += a.offset - a.roffset;
      return HEAP32[_2 >> 2] = n, 0;
    }
    return 28;
  }, fsync(e) {
    return 28;
  }, read(e, t2, _2, r, n) {
    var a = e.node.pipe, i = 0;
    for (var l of a.buckets) i += l.offset - l.roffset;
    var o3 = t2.subarray(_2, _2 + r);
    if (r <= 0) return 0;
    if (i == 0) throw new FS.ErrnoError(6);
    var s2 = Math.min(i, r), c2 = s2, p2 = 0;
    for (var l of a.buckets) {
      var d = l.offset - l.roffset;
      if (s2 <= d) {
        var u3 = l.buffer.subarray(l.roffset, l.offset);
        s2 < d ? (u3 = u3.subarray(0, s2), l.roffset += s2) : p2++, o3.set(u3);
        break;
      } else u3 = l.buffer.subarray(l.roffset, l.offset), o3.set(u3), o3 = o3.subarray(u3.byteLength), s2 -= u3.byteLength, p2++;
    }
    return p2 && p2 == a.buckets.length && (p2--, a.buckets[p2].offset = 0, a.buckets[p2].roffset = 0), a.buckets.splice(0, p2), c2;
  }, write(e, t2, _2, r, n) {
    var a = e.node.pipe, i = t2.subarray(_2, _2 + r), l = i.byteLength;
    if (l <= 0) return 0;
    var o3 = null;
    a.buckets.length == 0 ? (o3 = { buffer: new Uint8Array(PIPEFS.BUCKET_BUFFER_SIZE), offset: 0, roffset: 0 }, a.buckets.push(o3)) : o3 = a.buckets[a.buckets.length - 1];
    var s2 = PIPEFS.BUCKET_BUFFER_SIZE - o3.offset;
    if (s2 >= l) return o3.buffer.set(i, o3.offset), o3.offset += l, a.readNode.notifyListeners(65), l;
    s2 > 0 && (o3.buffer.set(i.subarray(0, s2), o3.offset), o3.offset += s2, i = i.subarray(s2, i.byteLength));
    for (var c2 = i.byteLength / PIPEFS.BUCKET_BUFFER_SIZE | 0, p2 = i.byteLength % PIPEFS.BUCKET_BUFFER_SIZE, d = 0; d < c2; d++) {
      var u3 = { buffer: new Uint8Array(PIPEFS.BUCKET_BUFFER_SIZE), offset: PIPEFS.BUCKET_BUFFER_SIZE, roffset: 0 };
      a.buckets.push(u3), u3.buffer.set(i.subarray(0, PIPEFS.BUCKET_BUFFER_SIZE)), i = i.subarray(PIPEFS.BUCKET_BUFFER_SIZE, i.byteLength);
    }
    return p2 > 0 && (u3 = { buffer: new Uint8Array(PIPEFS.BUCKET_BUFFER_SIZE), offset: i.byteLength, roffset: 0 }, a.buckets.push(u3), u3.buffer.set(i)), a.readNode.notifyListeners(65), l;
  }, close(e) {
    var t2 = e.node.pipe;
    (e.flags & 2097155) === 1 ? --t2.writerCount || (t2.writeClosed = true, t2.readNode.notifyListeners(81)) : --t2.readerCount || (t2.readClosed = true, t2.writeNode.notifyListeners(268)), !t2.readerCount && !t2.writerCount && (t2.buckets = null);
  } }, nextname() {
    return PIPEFS.nextname.current || (PIPEFS.nextname.current = 0), "pipe[" + PIPEFS.nextname.current++ + "]";
  } };
  function ___syscall_pipe2(e, t2) {
    try {
      if (e == 0) throw new FS.ErrnoError(21);
      if (t2 & -526337) throw new FS.ErrnoError(138);
      var _2 = PIPEFS.createPipe();
      return t2 & 2048 && (FS.getStream(_2.readable_fd).flags |= 2048, FS.getStream(_2.writable_fd).flags |= 2048), HEAP32[e >> 2] = _2.readable_fd, HEAP32[e + 4 >> 2] = _2.writable_fd, 0;
    } catch (r) {
      if (typeof FS > "u" || r.name !== "ErrnoError") throw r;
      return -r.errno;
    }
  }
  ___syscall_pipe2.sig = "ipi";
  var pollOne = (e, t2) => {
    var _2 = FS.getStream(e);
    if (!_2) return 32;
    var r = _2.stream_ops?.poll?.(_2) ?? 5;
    return r & (56 | t2);
  }, doPollSync = (e, t2) => {
    for (var _2 = 0, r = 0, n = e; r < t2; r++, n += 8) {
      var a = pollOne(HEAP32[n >> 2], HEAP16[n + 4 >> 1]);
      a && _2++, HEAP16[n + 6 >> 1] = a;
    }
    return _2;
  };
  function ___syscall_poll(e, t2) {
    try {
      var _2 = doPollSync(e, t2);
      return _2;
    } catch (r) {
      if (typeof FS > "u" || r.name !== "ErrnoError") throw r;
      return -r.errno;
    }
  }
  ___syscall_poll.sig = "ipii";
  function ___syscall_poll_nonblocking(e, t2) {
    try {
      return doPollSync(e, t2);
    } catch (_2) {
      if (typeof FS > "u" || _2.name !== "ErrnoError") throw _2;
      return -_2.errno;
    }
  }
  ___syscall_poll_nonblocking.sig = "ipi";
  function ___syscall_readlinkat(e, t2, _2, r) {
    try {
      if (t2 = SYSCALLS.getStr(t2), t2 = SYSCALLS.calculateAt(e, t2), r <= 0) return -28;
      var n = FS.readlink(t2), a = Math.min(r, lengthBytesUTF8(n)), i = HEAP8[_2 + a];
      return stringToUTF8(n, _2, r + 1), HEAP8[_2 + a] = i, a;
    } catch (l) {
      if (typeof FS > "u" || l.name !== "ErrnoError") throw l;
      return -l.errno;
    }
  }
  ___syscall_readlinkat.sig = "iippp";
  function ___syscall_recvfrom(e, t2, _2, r, n, a) {
    try {
      var i = getSocketFromFD(e), l = i.sock_ops.recvmsg(i, _2, r);
      return l ? (n && writeSockaddr(n, i.family, l.addr, l.port, a), HEAPU8.set(l.buffer, t2), l.buffer.byteLength) : 0;
    } catch (o3) {
      if (typeof FS > "u" || o3.name !== "ErrnoError") throw o3;
      return -o3.errno;
    }
  }
  ___syscall_recvfrom.sig = "iippipp";
  function ___syscall_renameat(e, t2, _2, r) {
    try {
      return t2 = SYSCALLS.getStr(t2), r = SYSCALLS.getStr(r), t2 = SYSCALLS.calculateAt(e, t2), r = SYSCALLS.calculateAt(_2, r), FS.rename(t2, r), 0;
    } catch (n) {
      if (typeof FS > "u" || n.name !== "ErrnoError") throw n;
      return -n.errno;
    }
  }
  ___syscall_renameat.sig = "iipip";
  function ___syscall_rmdir(e) {
    try {
      return e = SYSCALLS.getStr(e), FS.rmdir(e), 0;
    } catch (t2) {
      if (typeof FS > "u" || t2.name !== "ErrnoError") throw t2;
      return -t2.errno;
    }
  }
  ___syscall_rmdir.sig = "ip";
  function ___syscall_sendto(e, t2, _2, r, n, a) {
    try {
      var i = getSocketFromFD(e);
      if (!n) return FS.write(i.stream, HEAP8, t2, _2);
      var l = getSocketAddress(n, a);
      return i.sock_ops.sendmsg(i, HEAP8, t2, _2, l.addr, l.port);
    } catch (o3) {
      if (typeof FS > "u" || o3.name !== "ErrnoError") throw o3;
      return -o3.errno;
    }
  }
  ___syscall_sendto.sig = "iippipi";
  function ___syscall_setsockopt(e) {
    try {
      return getSocketFromFD(e), -50;
    } catch (t2) {
      if (typeof FS > "u" || t2.name !== "ErrnoError") throw t2;
      return -t2.errno;
    }
  }
  ___syscall_setsockopt.sig = "iiiipii";
  function ___syscall_socket(e, t2, _2) {
    try {
      var r = SOCKFS.createSocket(e, t2, _2);
      return r.stream.fd;
    } catch (n) {
      if (typeof FS > "u" || n.name !== "ErrnoError") throw n;
      return -n.errno;
    }
  }
  ___syscall_socket.sig = "iiiiiii";
  function ___syscall_stat64(e, t2) {
    try {
      return e = SYSCALLS.getStr(e), SYSCALLS.writeStat(t2, FS.stat(e));
    } catch (_2) {
      if (typeof FS > "u" || _2.name !== "ErrnoError") throw _2;
      return -_2.errno;
    }
  }
  ___syscall_stat64.sig = "ipp";
  function ___syscall_statfs64(e, t2, _2) {
    try {
      return SYSCALLS.writeStatFs(_2, FS.statfs(SYSCALLS.getStr(e))), 0;
    } catch (r) {
      if (typeof FS > "u" || r.name !== "ErrnoError") throw r;
      return -r.errno;
    }
  }
  ___syscall_statfs64.sig = "ippp";
  function ___syscall_symlinkat(e, t2, _2) {
    try {
      return e = SYSCALLS.getStr(e), _2 = SYSCALLS.getStr(_2), _2 = SYSCALLS.calculateAt(t2, _2), FS.symlink(e, _2), 0;
    } catch (r) {
      if (typeof FS > "u" || r.name !== "ErrnoError") throw r;
      return -r.errno;
    }
  }
  ___syscall_symlinkat.sig = "ipip";
  function ___syscall_truncate64(e, t2) {
    t2 = bigintToI53Checked(t2);
    try {
      return isNaN(t2) ? -22 : (e = SYSCALLS.getStr(e), FS.truncate(e, t2), 0);
    } catch (_2) {
      if (typeof FS > "u" || _2.name !== "ErrnoError") throw _2;
      return -_2.errno;
    }
  }
  ___syscall_truncate64.sig = "ipj";
  function ___syscall_umask(e) {
    try {
      var t2 = SYSCALLS.currentUmask;
      return SYSCALLS.currentUmask = e, t2;
    } catch (_2) {
      if (typeof FS > "u" || _2.name !== "ErrnoError") throw _2;
      return -_2.errno;
    }
  }
  ___syscall_umask.sig = "ii";
  function ___syscall_unlinkat(e, t2, _2) {
    try {
      if (t2 = SYSCALLS.getStr(t2), t2 = SYSCALLS.calculateAt(e, t2), !_2) FS.unlink(t2);
      else if (_2 === 512) FS.rmdir(t2);
      else return -28;
      return 0;
    } catch (r) {
      if (typeof FS > "u" || r.name !== "ErrnoError") throw r;
      return -r.errno;
    }
  }
  ___syscall_unlinkat.sig = "iipi";
  var readI53FromI64 = (e) => HEAPU32[e >> 2] + HEAP32[e + 4 >> 2] * 4294967296;
  function ___syscall_utimensat(e, t2, _2, r) {
    try {
      var n = r & 256;
      t2 = SYSCALLS.getStr(t2), t2 = SYSCALLS.calculateAt(e, t2, true);
      var a, i, l = Date.now();
      if (!_2) a = l, i = l;
      else {
        let s2 = function(c2) {
          var p2 = HEAP32[c2 + 8 >> 2];
          if (p2 == 1073741823) return l;
          if (p2 == 1073741822) return null;
          var d = readI53FromI64(c2);
          return d * 1e3 + Math.floor(p2 / 1e6);
        };
        var o3 = s2;
        a = s2(_2), i = s2(_2 + 16);
      }
      return (i ?? a) !== null && FS.utime(t2, a, i, n), 0;
    } catch (s2) {
      if (typeof FS > "u" || s2.name !== "ErrnoError") throw s2;
      return -s2.errno;
    }
  }
  ___syscall_utimensat.sig = "iippi";
  var __abort_js = () => abort("");
  __abort_js.sig = "v";
  var dlSetError = (e) => {
    var t2 = stackSave(), _2 = stringToUTF8OnStack(e);
    ___dl_seterr(_2, 0), stackRestore(t2);
  }, dlopenInternal = (e, t2) => {
    var _2 = UTF8ToString(e + 36), r = HEAP32[e + 4 >> 2];
    _2 = PATH.normalize(_2);
    var n = !!(r & 256), a = n ? null : {}, i = { global: n, nodelete: !!(r & 4096), loadAsync: t2.loadAsync };
    if (t2.loadAsync) return loadDynamicLibrary(_2, i, a, e);
    try {
      return loadDynamicLibrary(_2, i, a, e);
    } catch (l) {
      return dlSetError(`could not load dynamic lib: ${_2}
${l}`), 0;
    }
  }, __dlopen_js = (e) => dlopenInternal(e, { loadAsync: false });
  __dlopen_js.sig = "pp";
  var __dlsym_js = (e, t2, _2) => {
    t2 = UTF8ToString(t2);
    var r, n, a = LDSO.loadedLibsByHandle[e];
    if (n = Object.keys(a.exports).indexOf(t2), n == -1 || a.exports[t2].stub) return dlSetError(`Tried to lookup unknown symbol "${t2}" in dynamic lib: ${a.name}`), 0;
    if (r = a.exports[t2], typeof r == "function") {
      var i = getFunctionAddress(r);
      i ? r = i : (r = addFunction(r, r.sig), HEAPU32[_2 >> 2] = n);
    }
    return r;
  };
  __dlsym_js.sig = "pppp";
  var runtimeKeepaliveCounter = 0, __emscripten_runtime_keepalive_clear = () => {
    noExitRuntime = false, runtimeKeepaliveCounter = 0;
  };
  __emscripten_runtime_keepalive_clear.sig = "v";
  var __emscripten_throw_longjmp = () => {
    throw new EmscriptenSjLj();
  };
  __emscripten_throw_longjmp.sig = "v";
  function __gmtime_js(e, t2) {
    e = bigintToI53Checked(e);
    var _2 = new Date(e * 1e3);
    if (isNaN(_2.getTime())) return 1;
    HEAP32[t2 >> 2] = _2.getUTCSeconds(), HEAP32[t2 + 4 >> 2] = _2.getUTCMinutes(), HEAP32[t2 + 8 >> 2] = _2.getUTCHours(), HEAP32[t2 + 12 >> 2] = _2.getUTCDate(), HEAP32[t2 + 16 >> 2] = _2.getUTCMonth(), HEAP32[t2 + 20 >> 2] = _2.getUTCFullYear() - 1900, HEAP32[t2 + 24 >> 2] = _2.getUTCDay();
    var r = Date.UTC(_2.getUTCFullYear(), 0, 1, 0, 0, 0, 0), n = (_2.getTime() - r) / 864e5 | 0;
    return HEAP32[t2 + 28 >> 2] = n, 0;
  }
  __gmtime_js.sig = "ijp";
  var isLeapYear = (e) => e % 4 === 0 && (e % 100 !== 0 || e % 400 === 0), MONTH_DAYS_LEAP_CUMULATIVE = [0, 31, 60, 91, 121, 152, 182, 213, 244, 274, 305, 335], MONTH_DAYS_REGULAR_CUMULATIVE = [0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334], ydayFromDate = (e) => {
    var t2 = isLeapYear(e.getFullYear()), _2 = t2 ? MONTH_DAYS_LEAP_CUMULATIVE : MONTH_DAYS_REGULAR_CUMULATIVE, r = _2[e.getMonth()] + e.getDate() - 1;
    return r;
  };
  function __localtime_js(e, t2) {
    e = bigintToI53Checked(e);
    var _2 = new Date(e * 1e3);
    if (isNaN(_2.getTime())) return 1;
    HEAP32[t2 >> 2] = _2.getSeconds(), HEAP32[t2 + 4 >> 2] = _2.getMinutes(), HEAP32[t2 + 8 >> 2] = _2.getHours(), HEAP32[t2 + 12 >> 2] = _2.getDate(), HEAP32[t2 + 16 >> 2] = _2.getMonth(), HEAP32[t2 + 20 >> 2] = _2.getFullYear() - 1900, HEAP32[t2 + 24 >> 2] = _2.getDay();
    var r = ydayFromDate(_2) | 0;
    HEAP32[t2 + 28 >> 2] = r, HEAP32[t2 + 36 >> 2] = -_2.getTimezoneOffset() * 60;
    var n = new Date(_2.getFullYear(), 0, 1), a = new Date(_2.getFullYear(), 6, 1).getTimezoneOffset(), i = n.getTimezoneOffset(), l = (a != i && _2.getTimezoneOffset() == Math.min(i, a)) | 0;
    return HEAP32[t2 + 32 >> 2] = l, 0;
  }
  __localtime_js.sig = "ijp";
  function __mmap_js(e, t2, _2, r, n, a, i) {
    n = bigintToI53Checked(n);
    try {
      var l = SYSCALLS.getStreamFromFD(r), o3 = FS.mmap(l, e, n, t2, _2), s2 = o3.ptr;
      return HEAP32[a >> 2] = o3.allocated, HEAPU32[i >> 2] = s2, 0;
    } catch (c2) {
      if (typeof FS > "u" || c2.name !== "ErrnoError") throw c2;
      return -c2.errno;
    }
  }
  __mmap_js.sig = "ipiiijpp";
  function __munmap_js(e, t2, _2, r, n, a) {
    a = bigintToI53Checked(a);
    try {
      var i = SYSCALLS.getStreamFromFD(n);
      _2 & 2 && SYSCALLS.doMsync(e, i, t2, r, a);
    } catch (l) {
      if (typeof FS > "u" || l.name !== "ErrnoError") throw l;
      return -l.errno;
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
  }, callUserCallback = (e, ...t2) => {
    if (!(runtimeExited || ABORT)) try {
      return e(...t2);
    } catch (_2) {
      handleException(_2);
    } finally {
      maybeExit();
    }
  }, _emscripten_get_now = () => performance.now();
  _emscripten_get_now.sig = "d";
  var __setitimer_js = (e, t2) => {
    if (timers[e] && (clearTimeout(timers[e].id), delete timers[e]), !t2) return 0;
    var _2 = setTimeout(() => {
      delete timers[e], callUserCallback(__emscripten_timeout, e, _emscripten_get_now());
    }, t2);
    return timers[e] = { id: _2, timeout_ms: t2 }, 0;
  };
  __setitimer_js.sig = "iid";
  var __tzset_js = (e, t2, _2, r) => {
    var n = (/* @__PURE__ */ new Date()).getFullYear(), a = new Date(n, 0, 1), i = new Date(n, 6, 1), l = a.getTimezoneOffset(), o3 = i.getTimezoneOffset(), s2 = Math.max(l, o3);
    HEAPU32[e >> 2] = s2 * 60, HEAP32[t2 >> 2] = +(l != o3);
    var c2 = (u3) => {
      var f = u3 >= 0 ? "-" : "+", m3 = Math.abs(u3), S2 = String(Math.floor(m3 / 60)).padStart(2, "0"), b2 = String(m3 % 60).padStart(2, "0");
      return `UTC${f}${S2}${b2}`;
    }, p2 = c2(l), d = c2(o3);
    o3 < l ? (stringToUTF8(p2, _2, 17), stringToUTF8(d, r, 17)) : (stringToUTF8(p2, r, 17), stringToUTF8(d, _2, 17));
  };
  __tzset_js.sig = "vpppp";
  var _emscripten_date_now = () => Date.now();
  _emscripten_date_now.sig = "d";
  var nowIsMonotonic = 1, checkWasiClock = (e) => e >= 0 && e <= 3;
  function _clock_time_get(e, t2, _2) {
    if (t2 = bigintToI53Checked(t2), !checkWasiClock(e)) return 28;
    var r;
    if (e === 0) r = _emscripten_date_now();
    else if (nowIsMonotonic) r = _emscripten_get_now();
    else return 52;
    var n = Math.round(r * 1e6);
    return HEAP64[_2 >> 3] = BigInt(n), 0;
  }
  _clock_time_get.sig = "iijp";
  var getHeapMax = () => 2147483648, _emscripten_get_heap_max = () => getHeapMax();
  _emscripten_get_heap_max.sig = "p";
  var growMemory = (e) => {
    var t2 = wasmMemory.buffer.byteLength, _2 = (e - t2 + 65535) / 65536 | 0;
    try {
      return wasmMemory.grow(_2), updateMemoryViews(), 1;
    } catch {
    }
  }, _emscripten_resize_heap = (e) => {
    var t2 = HEAPU8.length;
    e >>>= 0;
    var _2 = getHeapMax();
    if (e > _2) return false;
    for (var r = 1; r <= 4; r *= 2) {
      var n = t2 * (1 + 0.2 / r);
      n = Math.min(n, e + 100663296);
      var a = Math.min(_2, alignMemory(Math.max(e, n), 65536)), i = growMemory(a);
      if (i) return true;
    }
    return false;
  };
  _emscripten_resize_heap.sig = "ip";
  var ENV = {}, getExecutableName = () => thisProgram, getEnvStrings = () => {
    if (!getEnvStrings.strings) {
      var e = (globalThis.navigator?.language ?? "C").replace("-", "_") + ".UTF-8", t2 = { USER: "web_user", LOGNAME: "web_user", PATH: "/", PWD: "/", HOME: "/home/web_user", LANG: e, _: getExecutableName() };
      for (var _2 in ENV) ENV[_2] === void 0 ? delete t2[_2] : t2[_2] = ENV[_2];
      var r = [];
      for (var _2 in t2) r.push(`${_2}=${t2[_2]}`);
      getEnvStrings.strings = r;
    }
    return getEnvStrings.strings;
  }, _environ_get = (e, t2) => {
    var _2 = 0, r = 0;
    for (var n of getEnvStrings()) {
      var a = t2 + _2;
      HEAPU32[e + r >> 2] = a, _2 += stringToUTF8(n, a, 1 / 0) + 1, r += 4;
    }
    return 0;
  };
  _environ_get.sig = "ipp";
  var _environ_sizes_get = (e, t2) => {
    var _2 = getEnvStrings();
    HEAPU32[e >> 2] = _2.length;
    var r = 0;
    for (var n of _2) r += lengthBytesUTF8(n) + 1;
    return HEAPU32[t2 >> 2] = r, 0;
  };
  _environ_sizes_get.sig = "ipp";
  function _fd_close(e) {
    try {
      var t2 = SYSCALLS.getStreamFromFD(e);
      return FS.close(t2), 0;
    } catch (_2) {
      if (typeof FS > "u" || _2.name !== "ErrnoError") throw _2;
      return _2.errno;
    }
  }
  _fd_close.sig = "ii";
  function _fd_fdstat_get(e, t2) {
    try {
      var _2 = SYSCALLS.getStreamFromFD(e), r = _2.tty ? 2 : FS.isDir(_2.mode) ? 3 : FS.isLink(_2.mode) ? 7 : 4;
      return HEAP8[t2] = r, HEAP16[t2 + 2 >> 1] = 0, HEAP64[t2 + 8 >> 3] = BigInt(0), HEAP64[t2 + 16 >> 3] = BigInt(0), 0;
    } catch (n) {
      if (typeof FS > "u" || n.name !== "ErrnoError") throw n;
      return n.errno;
    }
  }
  _fd_fdstat_get.sig = "iip";
  var doReadv = (e, t2, _2, r) => {
    for (var n = 0, a = 0; a < _2; a++) {
      var i = HEAPU32[t2 >> 2], l = HEAPU32[t2 + 4 >> 2];
      t2 += 8;
      try {
        var o3 = FS.read(e, HEAP8, i, l, r);
      } catch (s2) {
        if (n > 0 && s2 instanceof FS.ErrnoError && (s2.errno == 6 || s2.errno == 6)) break;
        throw s2;
      }
      if (o3 < 0) return -1;
      if (n += o3, o3 < l) break;
      typeof r < "u" && (r += o3);
    }
    return n;
  };
  function _fd_pread(e, t2, _2, r, n) {
    r = bigintToI53Checked(r);
    try {
      if (isNaN(r)) return 22;
      var a = SYSCALLS.getStreamFromFD(e), i = doReadv(a, t2, _2, r);
      return HEAPU32[n >> 2] = i, 0;
    } catch (l) {
      if (typeof FS > "u" || l.name !== "ErrnoError") throw l;
      return l.errno;
    }
  }
  _fd_pread.sig = "iippjp";
  var doWritev = (e, t2, _2, r) => {
    if (_2 == 1) return FS.write(e, HEAP8, HEAPU32[t2 >> 2], HEAPU32[t2 + 4 >> 2], r);
    for (var n = 0, a = 0, i = t2; a < _2; a++, i += 8) n += HEAPU32[i + 4 >> 2];
    var l = new Uint8Array(n), o3 = 0;
    for (a = 0; a < _2; a++, t2 += 8) {
      var s2 = HEAPU32[t2 >> 2], c2 = HEAPU32[t2 + 4 >> 2];
      l.set(HEAPU8.subarray(s2, s2 + c2), o3), o3 += c2;
    }
    return FS.write(e, l, 0, n, r);
  };
  function _fd_pwrite(e, t2, _2, r, n) {
    r = bigintToI53Checked(r);
    try {
      if (isNaN(r)) return 22;
      var a = SYSCALLS.getStreamFromFD(e), i = doWritev(a, t2, _2, r);
      return HEAPU32[n >> 2] = i, 0;
    } catch (l) {
      if (typeof FS > "u" || l.name !== "ErrnoError") throw l;
      return l.errno;
    }
  }
  _fd_pwrite.sig = "iippjp";
  function _fd_read(e, t2, _2, r) {
    try {
      var n = SYSCALLS.getStreamFromFD(e), a = doReadv(n, t2, _2);
      return HEAPU32[r >> 2] = a, 0;
    } catch (i) {
      if (typeof FS > "u" || i.name !== "ErrnoError") throw i;
      return i.errno;
    }
  }
  _fd_read.sig = "iippp";
  function _fd_seek(e, t2, _2, r) {
    t2 = bigintToI53Checked(t2);
    try {
      if (isNaN(t2)) return 22;
      var n = SYSCALLS.getStreamFromFD(e);
      return FS.llseek(n, t2, _2), HEAP64[r >> 3] = BigInt(n.position), n.getdents && !t2 && _2 === 0 && (n.getdents = null), 0;
    } catch (a) {
      if (typeof FS > "u" || a.name !== "ErrnoError") throw a;
      return a.errno;
    }
  }
  _fd_seek.sig = "iijip";
  function _fd_sync(e) {
    try {
      var t2 = SYSCALLS.getStreamFromFD(e), _2 = t2.stream_ops?.fsync?.(t2);
      return _2;
    } catch (r) {
      if (typeof FS > "u" || r.name !== "ErrnoError") throw r;
      return r.errno;
    }
  }
  _fd_sync.sig = "ii";
  function _fd_write(e, t2, _2, r) {
    try {
      var n = SYSCALLS.getStreamFromFD(e), a = doWritev(n, t2, _2);
      return HEAPU32[r >> 2] = a, 0;
    } catch (i) {
      if (typeof FS > "u" || i.name !== "ErrnoError") throw i;
      return i.errno;
    }
  }
  _fd_write.sig = "iippp";
  var _getaddrinfo = (e, t2, _2, r) => {
    var n = 0, a = 0, i = 0, l = 0, o3 = 0, s2 = 0, c2;
    function p2(d, u3, f, m3, S2, b2) {
      var k2, P4, M2;
      return P4 = d === 10 ? 28 : 16, S2 = d === 10 ? inetNtop6(S2) : inetNtop4(S2), k2 = _malloc(P4), writeSockaddr(k2, d, S2, b2), M2 = _malloc(32), HEAP32[M2 + 4 >> 2] = d, HEAP32[M2 + 8 >> 2] = u3, HEAP32[M2 + 12 >> 2] = f, HEAPU32[M2 + 24 >> 2] = m3, HEAPU32[M2 + 20 >> 2] = k2, d === 10 ? HEAP32[M2 + 16 >> 2] = 28 : HEAP32[M2 + 16 >> 2] = 16, HEAP32[M2 + 28 >> 2] = 0, M2;
    }
    if (_2 && (i = HEAP32[_2 >> 2], l = HEAP32[_2 + 4 >> 2], o3 = HEAP32[_2 + 8 >> 2], s2 = HEAP32[_2 + 12 >> 2]), o3 && !s2 && (s2 = o3 === 2 ? 17 : 6), !o3 && s2 && (o3 = s2 === 17 ? 2 : 1), s2 || (s2 = 6), o3 || (o3 = 1), !e && !t2) return -2;
    if (i & -1088 || _2 && HEAP32[_2 >> 2] & 2 && !e) return -1;
    if (i & 32) return -2;
    if (o3 && o3 !== 1 && o3 !== 2) return -7;
    if (l !== 0 && l !== 2 && l !== 10) return -6;
    if (t2 && (t2 = UTF8ToString(t2), a = parseInt(t2, 10), isNaN(a))) return i & 1024 ? -2 : -8;
    if (!e) return l === 0 && (l = 2), i & 1 || (l === 2 ? n = _htonl(2130706433) : n = [0, 0, 0, _htonl(1)]), c2 = p2(l, o3, s2, null, n, a), HEAPU32[r >> 2] = c2, 0;
    if (e = UTF8ToString(e), n = inetPton4(e), n !== null) if (l === 0 || l === 2) l = 2;
    else if (l === 10 && i & 8) n = [0, 0, _htonl(65535), n], l = 10;
    else return -2;
    else if (n = inetPton6(e), n !== null) if (l === 0 || l === 10) l = 10;
    else return -2;
    return n != null ? (c2 = p2(l, o3, s2, e, n, a), HEAPU32[r >> 2] = c2, 0) : i & 4 ? -2 : (e = DNS.lookup_name(e), n = inetPton4(e), l === 0 ? l = 2 : l === 10 && (n = [0, 0, _htonl(65535), n]), c2 = p2(l, o3, s2, null, n, a), HEAPU32[r >> 2] = c2, 0);
  };
  _getaddrinfo.sig = "ipppp";
  var _getnameinfo = (e, t2, _2, r, n, a, i) => {
    var l = readSockaddr(e, t2);
    if (l.errno) return -6;
    var o3 = l.port, s2 = l.addr;
    function c2(p2) {
      var d = false;
      if (_2 && r) {
        if (p2) s2 = p2;
        else if (i & 8) return -2;
        var u3 = stringToUTF8(s2, _2, r);
        u3 + 1 >= r && (d = true);
      }
      return n && a && (o3 = "" + o3, u3 = stringToUTF8(o3, n, a), u3 + 1 >= a && (d = true)), d ? -12 : 0;
    }
    return _2 && r && !(i & 1) ? c2(DNS.lookup_addr(s2)) : c2(null);
  };
  _getnameinfo.sig = "ipipipii";
  var _random_get = (e, t2) => randomFill(HEAPU8.subarray(e, e + t2));
  _random_get.sig = "ipp";
  var stringToNewUTF8 = (e) => {
    var t2 = lengthBytesUTF8(e) + 1, _2 = _malloc(t2);
    return _2 && stringToUTF8(e, _2, t2), _2;
  }, removeFunction = (e) => {
    functionsInTableMap.delete(getWasmTableEntry(e)), setWasmTableEntry(e, null), freeTableIndexes.push(e);
  }, FS_createPath = (...e) => FS.createPath(...e), FS_unlink = (...e) => FS.unlink(...e), FS_createLazyFile = (...e) => FS.createLazyFile(...e), FS_createDevice = (...e) => FS.createDevice(...e), setTempRet0 = (e) => __emscripten_tempret_set(e), _setTempRet0 = setTempRet0, getTempRet0 = () => __emscripten_tempret_get(), _getTempRet0 = getTempRet0, _emscripten_force_exit = (e) => {
    __emscripten_runtime_keepalive_clear(), _exit(e);
  };
  _emscripten_force_exit.sig = "vi";
  var _sched_yield = () => 0;
  _sched_yield.sig = "i";
  var findMatchingCatch = () => (setTempRet0(0), 0), ___cxa_find_matching_catch_2 = () => findMatchingCatch([]);
  ___cxa_find_matching_catch_2.sig = "p";
  var ___cxa_find_matching_catch_3 = (e) => findMatchingCatch([e]);
  ___cxa_find_matching_catch_3.sig = "pp";
  class ExceptionInfo {
    constructor(t2) {
      this.excPtr = t2, this.ptr = t2 - 24;
    }
    set_type(t2) {
      HEAPU32[this.ptr + 4 >> 2] = t2;
    }
    get_type() {
      return HEAPU32[this.ptr + 4 >> 2];
    }
    set_destructor(t2) {
      HEAPU32[this.ptr + 8 >> 2] = t2;
    }
    get_destructor() {
      return HEAPU32[this.ptr + 8 >> 2];
    }
    set_caught(t2) {
      t2 = t2 ? 1 : 0, HEAP8[this.ptr + 12] = t2;
    }
    get_caught() {
      return HEAP8[this.ptr + 12] != 0;
    }
    set_rethrown(t2) {
      t2 = t2 ? 1 : 0, HEAP8[this.ptr + 13] = t2;
    }
    get_rethrown() {
      return HEAP8[this.ptr + 13] != 0;
    }
    init(t2, _2) {
      this.set_adjusted_ptr(0), this.set_type(t2), this.set_destructor(_2);
    }
    set_adjusted_ptr(t2) {
      HEAPU32[this.ptr + 16 >> 2] = t2;
    }
    get_adjusted_ptr() {
      return HEAPU32[this.ptr + 16 >> 2];
    }
  }
  var uncaughtExceptionCount = 0, __Unwind_RaiseException = () => {
    abort();
  }, ___cxa_throw = (e, t2, _2) => {
    var r = new ExceptionInfo(e);
    r.init(t2, _2), uncaughtExceptionCount++, __Unwind_RaiseException(e);
  };
  ___cxa_throw.sig = "vppp";
  var exceptionCaught = [], ___cxa_rethrow = () => {
    exceptionCaught.length || abort("no exception to throw");
    var e = exceptionCaught.at(-1), t2 = e.excPtr;
    e.set_rethrown(true), e.set_caught(false), uncaughtExceptionCount++, __Unwind_RaiseException(t2);
  };
  ___cxa_rethrow.sig = "v";
  var ___cxa_begin_catch = (e) => {
    var t2 = new ExceptionInfo(e);
    return t2.get_caught() || (t2.set_caught(true), uncaughtExceptionCount--), t2.set_rethrown(false), exceptionCaught.push(t2), ___cxa_get_exception_ptr(e);
  };
  ___cxa_begin_catch.sig = "pp";
  var ___cxa_end_catch = () => {
    _setThrew(0, 0);
    var e = exceptionCaught.pop();
    ___cxa_decrement_exception_refcount(e.excPtr);
  };
  ___cxa_end_catch.sig = "v";
  var ___cxa_uncaught_exceptions = () => uncaughtExceptionCount;
  ___cxa_uncaught_exceptions.sig = "i";
  var ___cxa_current_primary_exception = () => {
    if (!exceptionCaught.length) return 0;
    var e = exceptionCaught[exceptionCaught.length - 1];
    return ___cxa_increment_exception_refcount(e.excPtr), e.excPtr;
  };
  ___cxa_current_primary_exception.sig = "p";
  var ___cxa_rethrow_primary_exception = (e) => {
    if (e) {
      var t2 = new ExceptionInfo(e);
      t2.set_rethrown(true), t2.set_caught(false), uncaughtExceptionCount++, __Unwind_RaiseException(e);
    }
  };
  ___cxa_rethrow_primary_exception.sig = "vp";
  var __Unwind_Resume = () => {
    abort();
  }, ___resumeException = (e) => {
    __Unwind_Resume(e);
  };
  ___resumeException.sig = "vp", registerWasmPlugin(), FS.createPreloadedFile = FS_createPreloadedFile, FS.preloadFile = FS_preloadFile, FS.staticInit(), ENVIRONMENT_IS_NODE && NODEFS.staticInit(), initMemory(), Module.noExitRuntime && (noExitRuntime = Module.noExitRuntime), Module.print && (out = Module.print), Module.printErr && (err = Module.printErr), Module.arguments && (programArgs = Module.arguments), Module.thisProgram && (thisProgram = Module.thisProgram);
  var preInit = Module.preInit;
  if (preInit) for (typeof preInit == "function" && (Module.preInit = preInit = [preInit]); preInit.length > 0; ) preInit.shift()();
  Module.callMain = callMain, Module.stackSave = stackSave, Module.stackRestore = stackRestore, Module.ENV = ENV, Module.addRunDependency = addRunDependency, Module.removeRunDependency = removeRunDependency, Module.addFunction = addFunction, Module.removeFunction = removeFunction, Module.setValue = setValue, Module.getValue = getValue, Module.UTF8ToString = UTF8ToString, Module.stringToNewUTF8 = stringToNewUTF8, Module.stringToUTF8OnStack = stringToUTF8OnStack, Module.FS_preloadFile = FS_preloadFile, Module.FS_unlink = FS_unlink, Module.FS_createPath = FS_createPath, Module.FS_createDevice = FS_createDevice, Module.FS = FS, Module.FS_createDataFile = FS_createDataFile, Module.FS_createLazyFile = FS_createLazyFile, Module.MEMFS = MEMFS, Module.PROXYFS = PROXYFS, Module.NODEFS = NODEFS, Module.IDBFS = IDBFS, Module._exit = _exit, Module._setTempRet0 = _setTempRet0, Module._getTempRet0 = _getTempRet0, Module._emscripten_force_exit = _emscripten_force_exit, Module._sched_yield = _sched_yield, Module.___cxa_find_matching_catch_2 = ___cxa_find_matching_catch_2, Module.___cxa_find_matching_catch_3 = ___cxa_find_matching_catch_3, Module.___cxa_throw = ___cxa_throw, Module.___cxa_rethrow = ___cxa_rethrow, Module.___cxa_begin_catch = ___cxa_begin_catch, Module.___cxa_end_catch = ___cxa_end_catch, Module.___cxa_uncaught_exceptions = ___cxa_uncaught_exceptions, Module.___cxa_current_primary_exception = ___cxa_current_primary_exception, Module.___cxa_rethrow_primary_exception = ___cxa_rethrow_primary_exception, Module.___resumeException = ___resumeException;
  var ASM_CONSTS = {}, _RelationGetNumberOfBlocksInFork, _ExtendBufferedRel, _MarkBufferDirty, _XLogBeginInsert, _XLogRegisterData, _XLogRegisterBuffer, _XLogInsert, _UnlockReleaseBuffer, _palloc, _brin_build_desc, _palloc0, _EnterParallelMode, _CreateParallelContext, _GetTransactionSnapshot, _RegisterSnapshot, _table_parallelscan_estimate, _add_size, _tuplesort_estimate_shared, _mul_size, _strlen, _InitializeParallelDSM, _UnregisterSnapshot, _DestroyParallelContext, _ExitParallelMode, _shm_toc_allocate, _pgstat_get_my_query_id, _ConditionVariableInit, _table_parallelscan_initialize, _tuplesort_initialize_shared, _shm_toc_insert, _LaunchParallelWorkers, _WaitForParallelWorkersToAttach, _s_lock, _ConditionVariableSleep, _ConditionVariableCancelSleep, _tuplesort_performsort, _AllocSetContextCreateInternal, _tuplesort_end, _MemoryContextReset, _brin_deform_tuple, _pfree, _MemoryContextDelete, _errstart_cold, _errmsg_internal, _errfinish, _log_newpage_buffer, _ProcessInterrupts, _errstart, _errcode, _errmsg, _UnlockBuffer, _ReleaseBuffer, _IndexGetRelation, _table_open, _block_range_read_stream_cb, _read_stream_begin_relation, _read_stream_next_buffer, _read_stream_end, _FreeSpaceMapVacuum, _table_close, _build_reloptions, _RelationGetIndexScan, _pgstat_assoc_relation, _palloc0_mul, _index_getprocinfo, _fmgr_info_copy, _FunctionCall4Coll, _palloc_mul, _FunctionCall1Coll, _brin_free_desc, _WaitForParallelWorkersToFinish, _InstrAccumParallelQuery, _PageGetFreeSpace, _BufferGetBlockNumber, _RecordPageWithFreeSpace, _BuildIndexInfo, _DirectFunctionCall2Coll, _RecoveryInProgress, _GetUserIdAndSecContext, _SetUserIdAndSecContext, _NewGUCNestLevel, _RestrictSearchPath, _index_open, _object_ownercheck, _aclcheck_error, _AtEOXact_GUC, _index_close, _errhint, _GetUserId, _ReadBuffer, _LockBufferInternal, _shm_toc_lookup, _pgstat_report_activity, _pgstat_report_query_id, _tuplesort_attach_shared, _InstrStartParallelQuery, _InstrEndParallelQuery, _table_beginscan_parallel, _ConditionVariableSignal, _datumCopy, _lookup_type_cache, _get_fn_opclass_options, _log, _pg_detoast_datum, _index_getprocid, _errdetail_internal, _pg_popcount_optimized, _init_local_reloptions, _initStringInfo, _appendStringInfoChar, _appendStringInfo, _FunctionCall2Coll, _SearchSysCache4, _SysCacheGetAttrNotNull, _ReleaseSysCache, _get_opcode, _fmgr_info_cxt, _numeric_is_nan, _numeric_float8_no_overflow, _DirectFunctionCall1Coll, _pg_detoast_datum_packed, _pg_qsort, _get_typbyval, _get_typlen, _qsort_arg, _add_local_int_reloption, _getTypeOutputInfo, _fmgr_info, _OutputFunctionCall, _cstring_to_text_with_len, _accumArrayResult, _makeArrayResult, _OidOutputFunctionCall, _cstring_to_text, _PageGetExactFreeSpace, _PageIndexTupleOverwrite, _PageInit, _PageAddItemExtended, _GetPageWithFreeSpace, _LockRelationForExtension, _UnlockRelationForExtension, _smgropen, _smgrpin, _ItemPointerEquals, _detoast_external_attr, _CreateTemplateTupleDesc, _TupleDescInitEntry, _TupleDescFinalize, _repalloc, _memcmp, _SearchSysCache1, _get_opfamily_name, _SearchSysCacheList, _check_amproc_signature, _check_amoptsproc_signature, _format_procedure, _format_operator, _check_amop_signature, _identify_opfamily_groups, _format_type_be, _ReleaseCatCacheList, _format_type_with_typemod, _errdetail, _strcmp, _DatumGetEOHP, _EOH_get_flat_size, _EOH_flatten_into, _toast_raw_datum_size, _getmissingattr, _hash_create, _hash_search, _nocachegetattr, _heap_getsysattr, _heap_datum_check, _heap_datum_update_type, _heap_form_tuple, _heap_modify_tuple, _heap_deform_tuple, _heap_modify_tuple_by_cols, _lookup_rowtype_tupdesc, _DecrTupleDescRefCount, _DatumGetHeapTupleHeader, _pg_detoast_datum_copy, _heap_freetuple, _hash_bytes, _index_form_tuple, _MemoryContextAllocZero, _nocache_index_getattr, _index_deform_tuple, _CopyIndexTuple, _CreateTupleDescTruncatedCopy, _enlargeStringInfo, _pg_lltoa, _pg_ltoa, _pq_sendbytes, _pg_printf, _relation_open, _LockRelationOid, _RelationIdGetRelation, _try_relation_open, _SearchSysCacheExists, _UnlockRelationOid, _relation_openrv, _AcceptInvalidationMessages, _RangeVarGetRelidExtended, _relation_close, _RelationClose, _add_reloption_kind, _register_reloptions_validator, _lappend, _pstrdup, _add_int_reloption, _add_real_reloption, _add_enum_reloption, _add_string_reloption, _strdup, _MemoryContextStrdup, _transformRelOptions, _deconstruct_array_builtin, _strncmp, _defGetString, _strchr, _defGetBoolean, _pg_sprintf, _untransformRelOptions, _text_to_cstring, _makeString, _makeDefElem, ___errno_location, _strtoull, _psprintf, _list_make1_impl, _heap_reloptions, _index_reloptions, _strcpy, _MemoryContextAlloc, _parse_bool, _parse_int, _parse_real, _pg_strcasecmp, _ScanKeyInit, _dsm_segment_handle, _dsm_create, _dsm_segment_address, _dsa_pin_mapping, _dsm_attach, _dsm_detach, _ShmemRequestStructWithOpts, _LWLockAcquire, _LWLockRelease, _LWLockConditionalAcquire, _dsa_create_ext, _dsa_allocate_extended, _dsa_get_address, _LWLockInitialize, _dsa_attach, _dsa_free, _dsa_get_total_size, _MemoryContextMemAllocated, _check_stack_depth, _GetCurrentCommandId, _toast_open_indexes, _GetNewOidWithIndex, _heap_insert, _RelationGetIndexList, _list_free, _systable_beginscan, _systable_getnext, _systable_endscan, _toast_close_indexes, _systable_beginscan_ordered, _systable_getnext_ordered, _systable_endscan_ordered, _get_toast_snapshot, _convert_tuples_by_position, _execute_attr_map_tuple, _ExecStoreVirtualTuple, _bms_is_member, _bms_add_member, _free_conversion_map, _CreateTupleDescCopy, _FreeTupleDesc, _ResourceOwnerEnlarge, _ResourceOwnerRemember, _ResourceOwnerForget, _datumIsEqual, _equalRowTypes, _hashRowType, _namestrcpy, _TupleDescInitEntryCollation, _BuildDescFromLists, _stringToNode, _get_typlenbyvalalign, _deconstruct_array, _repalloc_huge, _GinDataLeafPageGetItems, _tbm_add_tuples, _ginPostingListDecode, _ItemPointerCompare, _gintuple_get_attrnum, _gintuple_get_key, _LockPage, _UnlockPage, _vacuum_delay_point, _RecordFreeIndexPage, _IndexFreeSpaceMapVacuum, _repalloc_mul, _initGinState, _pg_prng_double, _pgstat_progress_update_param, _log_newpage_range, _GetFreeIndexPage, _ConditionalLockBuffer, _ReadBufferExtended, _LockBufferForCleanup, _ReadNextFullTransactionId, _PageIndexMultiDelete, _list_delete_first, _lcons, _pow, _smgrnblocks, _list_free_deep, _BufFileCreateTemp, _BufFileWrite, _BufFileReadExact, _BufFileClose, _pairingheap_remove_first, _pairingheap_add, _float8_cmp_internal, _float_overflow_error, _float_underflow_error, _DirectFunctionCall5Coll, _pairingheap_allocate, _get_func_rettype, _OidFunctionCall1Coll, _GenerationContextCreate, _opfamily_can_sort_type, _estimate_rel_size, __hash_spareindex, __hash_getbuf, __hash_relbuf, __hash_get_indextuple_hashkey, _hashcharextended, _hashint8, _hashint8extended, _hash_bytes_extended, _hashfloat8, _hashfloat8extended, __hash_ovflblkno_to_bitno, __hash_get_totalbuckets, _hash_destroy, _list_append_unique_oid, _list_member_oid, _CommandCounterIncrement, _get_opclass_input_type, _list_concat_copy, _GetAccessStrategy, _FreeAccessStrategy, _heap_getnext, _HeapTupleSatisfiesVisibility, _ExecStoreBufferHeapTuple, _heap_fetch, _HeapTupleSatisfiesVacuum, _GetMultiXactIdMembers, _GetBulkInsertState, _FreeBulkInsertState, _visibilitymap_clear, _pgstat_count_heap_insert, _heap_multi_insert, _ExecFetchSlotHeapTuple, _heap_delete, _IsInParallelMode, _visibilitymap_pin, _HeapTupleSatisfiesUpdate, _TransactionIdIsCurrentTransactionId, _TransactionIdDidCommit, _UnlockTuple, _TransactionIdIsInProgress, _bms_free, _bms_add_members, _bms_next_member, _bms_overlap, _HeapTupleGetUpdateXid, _heap_lock_tuple, _heap_tuple_needs_eventual_freeze, _PrefetchBuffer, _RelationTruncate, _FlushRelationBuffers, _smgrexists, _index_beginscan, _index_rescan, _table_slot_create, _index_getnext_slot, _index_endscan, _ExecDropSingleTupleTableSlot, _CreateExecutorState, _MakePerTupleExprContext, _ExecPrepareQual, _GetOldestNonRemovableTransactionId, _FormIndexDatum, _FreeExecutorState, _MakeSingleTupleTableSlot, _tuplesort_getdatum, _ExecStoreHeapTuple, _XidInMVCCSnapshot, _bsearch, _XLogRecGetBlockTagExtended, _visibilitymap_get_status, _set_errcontext_domain, _errcontext_msg, _hash_seq_init, _hash_seq_search, _errcode_for_file_access, _pg_snprintf, _OpenTransientFile, _ftruncate, _pwrite, _CloseTransientFile, _sscanf, _unlink, _fsync_fname, _GetCurrentTimestamp, _get_database_name, _get_namespace_name, _visibilitymap_count, _pg_prng_uint32, _GetRecordedFreeSpace, _vac_estimate_reltuples, _WaitLatch, _ResetLatch, _clock_gettime, _WalUsageAccumDiff, _BufferUsageAccumDiff, _appendStringInfoString, _visibilitymap_prepare_truncate, _GetIndexAmRoutine, _check_enable_rls, _pg_class_aclcheck, _pg_attribute_aclcheck, _try_index_open, _btboolcmp, _btint2cmp, _btint4cmp, _btint8cmp, _btint48cmp, _btint84cmp, _btint24cmp, _btint42cmp, _btint28cmp, _btint82cmp, _btoidcmp, _btcharcmp, __bt_form_posting, __bt_mkscankey, __bt_checkpage, __bt_compare, __bt_relbuf, __bt_search, __bt_binsrch_insert, __bt_metaversion, _get_opfamily_member, _OidFunctionCall2Coll, __bt_allequalimage, ___wasm_setjmp_test, _before_shmem_exit, ___wasm_setjmp, _cancel_before_shmem_exit, _pg_re_throw, _emscripten_longjmp, _ConditionVariableBroadcast, _time, _datum_image_eq, __bt_check_natts, _strlcpy, _strncpy, _timestamptz_to_str, _XLogRecGetBlockRefInfo, _hypot, _varstr_cmp, _get_atttype, _getBaseType, _exprType, _GetActiveSnapshot, _errdetail_relkind_not_supported, _table_slot_callbacks, _clamp_row_est, _pre_format_elog_string, _format_elog_string, _IsTransactionState, _estimate_expression_value, _GetTsmRoutine, _SetConfigOption, _XLogFlush, _get_call_result_type, _HeapTupleHeaderGetDatum, _GenericXLogStart, _GenericXLogRegisterBuffer, _GenericXLogFinish, _GenericXLogAbort, _errmsg_plural, _ReadNextMultiXactId, _ReadMultiXactIdRange, _GetCurrentSubTransactionId, _GetSessionUserId, _WaitForBackgroundWorkerShutdown, _RegisterDynamicBackgroundWorker, _appendBinaryStringInfo, _pq_getmsgbyte, _ThrowErrorData, _pq_getmsgint, _pq_getmsgint64, _BackgroundWorkerUnblockSignals, _load_external_function, _BackgroundWorkerInitializeConnectionByOid, _GetDatabaseEncoding, _StartTransactionCommand, _CommitTransactionCommand, _PushActiveSnapshot, _PopActiveSnapshot, _RmgrNotFound, _InitMaterializedSRF, _tuplestore_putvalues, _LWLockNewTrancheId, _pread, _lseek, _strspn, _strtoll, _AllocateFile, _fgets, _ferror, _FreeFile, _getpid, _read, _write, _durable_rename, _init_MultiFuncCall, _BlessTupleDesc, _per_MultiFuncCall, _end_MultiFuncCall, _fstat, _superuser_arg, _wal_segment_close, _wal_segment_open, _XLogReaderAllocate, _XLogReadRecord, _XLogReaderFree, _rename, _access, _IsAbortedTransactionBlockState, _GetTopFullTransactionId, _GetCurrentFullTransactionId, _GetCurrentTransactionNestLevel, _GetTopReadOnlyTransactionNestLevel, _ResourceOwnerCreate, _message_level_is_interesting, _AbortCurrentTransaction, _PreventInTransactionBlock, _IsTransactionBlock, _RegisterXactCallback, _UnregisterXactCallback, _RegisterSubXactCallback, _BeginInternalSubTransaction, _ReleaseCurrentSubTransaction, _ResourceOwnerDelete, _RollbackAndReleaseCurrentSubTransaction, _pg_usleep, _close, _ReleaseExternalFD, _GetDefaultCharSignedness, _SplitIdentifierString, _guc_malloc, _find_option, _gettimeofday, _pg_strong_random, _stat, _GetFlushRecPtr, _GetXLogReplayRecPtr, _TimestampDifferenceMilliseconds, _strtoul, _readlink, _pg_fprintf, _fflush, _pgl_system, _wait_result_to_str, _replace_percent_placeholders, _makeStringInfo, _numeric_in, _DirectFunctionCall3Coll, _has_privs_of_role, _palloc_extended, _pg_vsnprintf, _XLogFindNextRecord, _RestoreBlockImage, _timestamptz_in, _fscanf, _symlink, _ConditionVariableTimedSleep, _GUC_check_errcode, _ParseDateTime, _DecodeDateTime, _tm2timestamp, _XLogRecStoreStats, _hash_get_num_entries, _read_local_xlog_page_no_wait, _pairingheap_first, _on_shmem_exit, _escape_json_with_len, _BufFileSeek, _list_sort, _lstat, _pgl_geteuid, _getegid, _pg_checksum_page, _CreateDestReceiver, _bbsink_forward_end_archive, _bbsink_forward_begin_manifest, _bbsink_forward_end_manifest, _bbsink_forward_end_backup, _MemoryContextAllocExtended, _appendStringInfoVA, _list_concat, _strrchr, _bbsink_forward_begin_backup, _bbsink_forward_archive_contents, _bbsink_forward_cleanup, _bbsink_forward_begin_archive, _bbsink_forward_manifest_contents, _BaseBackupAddTarget, _list_copy, _tuplestore_puttuple, _isatty, _makeRangeVar, _DefineIndex, _getc, _fread, _clearerr, _pqsignal_be, _OidInputFunctionCall, _makeConst, _nodeToString, _copyObjectImpl, _lappend_oid, _get_object_address, _makeTypeNameFromNameList, _get_rolespec_oid, _SearchSysCacheLocked1, _SearchSysCache2, _SysCacheGetAttr, _CatalogTupleUpdate, _get_attnum, _get_rel_name, _CatalogTupleDelete, _get_namespace_oid, _SearchSysCache3, _performDeletion, _CatalogTupleInsert, _recordDependencyOn, _RunObjectPostAlterHook, _aclcheck_error_col, _get_element_type, _object_aclcheck, _isTempNamespace, _pg_attribute_aclcheck_all, _IsToastNamespace, _IsCatalogNamespace, _superuser, _SearchSysCacheAttName, _LockDatabaseObject, _new_object_addresses, _UnlockDatabaseObject, _free_object_addresses, _performMultipleDeletions, _recordDependencyOnExpr, _get_typ_typrelid, _query_tree_walker_impl, _expression_tree_walker_impl, _add_exact_object_address, _isAnyTempNamespace, _get_rel_relkind, _SystemAttributeDefinition, _get_typtype, _list_delete_last, _type_is_collatable, _CatalogOpenIndexes, _CatalogCloseIndexes, _get_relname_relid, _GetSysCacheOid, _SearchSysCacheCopy, _CheckTableNotInUse, _RelationForgetRelation, _CacheInvalidateRelcacheByRelid, _construct_array, _make_parsestate, _addRangeTableEntryForRelation, _addNSItemToQuery, _transformExpr, _coerce_to_boolean, _assign_expr_collations, _pull_var_clause, _get_attname, _equal, _coerce_to_target_type, _list_delete_nth_cell, _lappend_int, _CatalogTupleInsertWithInfo, _heap_truncate_find_FKs, _list_oid_cmp, _buildint2vector, _buildoidvector, _parser_errposition, _check_functions_in_node, _exprLocation, _exprTypmod, _get_base_element_type, _make_ands_explicit, _SystemFuncName, _CreateTrigger, _plan_create_index_workers, _GetLatestSnapshot, _make_ands_implicit, _RelationGetIndexPredicate, _get_rel_relispartition, _get_partition_ancestors, _tuplesort_begin_datum, _tuplesort_putdatum, _list_delete_oid, _get_rel_namespace, _ExecOpenIndices, _ExecCloseIndices, _CatalogTupleUpdateWithInfo, _ConditionalLockRelationOid, _RelnameGetRelid, _get_relkind_objtype, _RelationIsVisible, _TypenameGetTypid, _FuncnameGetCandidates, _DeconstructQualifiedName, _get_func_arg_info, _NameListToString, _OpernameGetOprid, _OpclassnameGetOpcid, _OpclassIsVisible, _get_ts_config_oid, _makeRangeVarFromNameList, _quote_identifier, _atoi, _GetSearchPathMatcher, _SearchPathMatchesCurrentEnvironment, _get_collation_oid, _GetDatabaseEncodingName, _CacheRegisterSyscacheCallback, _fetch_search_path, _list_copy_head, _get_extension_oid, _get_tablespace_oid, _get_role_oid, _get_language_oid, _get_am_oid, _get_index_am_oid, _GetForeignServerByName, _typeStringToTypeName, _makeFloat, _list_make2_impl, _check_object_ownership, _GetUserNameFromId, _format_type_extended, _quote_qualified_identifier, _get_tablespace_name, _GetForeignServerExtended, _GetForeignServer, _get_extension_name, _construct_empty_array, _format_type_be_qualified, _get_namespace_name_or_temp, _list_make3_impl, _get_am_name, _construct_md_array, _pull_varattnos, _makeBoolExpr, _eval_const_expressions, _get_func_name, _construct_array_builtin, _makeObjectName, _get_primary_key_attnos, _check_functional_grouping, _bms_is_subset, _ProcessGUCArray, _LockHeldByMe, _CheckRelationOidLockedByMe, _getExtensionOfObject, _deleteDependencyRecordsFor, _find_inheritance_children, _ActiveSnapshotSet, _find_all_inheritors, _has_superclass, _get_opname, _strstr, _memchr, _build_function_result_tupdesc_t, _CheckFunctionValidatorAccess, _AcquireRewriteLocks, _pg_parse_query, _get_func_result_type, _function_parse_error_transpose, _geterrposition, _getinternalerrposition, _pg_mblen_cstr, _pg_mbstrlen_with_len, _errposition, _internalerrposition, _internalerrquery, _bms_num_members, _list_concat_unique_oid, _ATExecChangeOwner, _quote_literal_cstr, _get_array_type, _pnstrdup, _pg_mbcliplen, _smgrtruncate, _smgrreadv, _NewRelationCreateToastTable, _parse_analyze_fixedparams, _transformStmt, _free_parsestate, _makeFromExpr, _assign_query_collations, _makeTargetEntry, _ParseFuncOrColumn, _select_common_type, _coerce_to_common_type, _select_common_collation, _contain_vars_of_level, _expandNSItemAttrs, _transformSortClause, _addRangeTableEntryForSubquery, _assign_list_collations, _expandNSItemVars, _makeAlias, _exprCollation, _markTargetListOrigins, _transformDistinctClause, _addRangeTableEntryForJoin, _list_truncate, _makeVar, _analyze_requires_snapshot, _get_tle_by_resno, _makeNullConst, _get_sort_group_operators, _refnameNamespaceItem, _getRTEPermissionInfo, _locate_var_of_level, _setup_parser_errposition_callback, _cancel_parser_errposition_callback, _makeBoolean, _makeInteger, _defGetInt32, _makeSimpleA_Expr, _makeTypeName, _SystemTypeName, _makeFuncCall, _makeA_Expr, _list_make4_impl, _addTargetToSortList, _locate_agg_of_level, _list_intersection_int, _get_sortgroupclause_tle, _list_member_int, _list_union_int, _makeFuncExpr, _get_rte_attribute_name, _expression_tree_mutator_impl, _IncrementVarSublevelsUp, _checkNameSpaceConflicts, _addRangeTableEntryForENR, _addRangeTableEntry, _FigureColname, _addRangeTableEntryForFunction, _coerce_to_specific_type, _typenameTypeIdAndMod, _get_typcollation, _markNullableIfNeeded, _markVarForSelectPriv, _coerce_type, _LookupFuncName, _parserOpenTable, _strip_implicit_coercions, _colNameToVar, _op_hashjoinable, _get_commutator, _get_ordering_op_properties, _can_coerce_type, _get_sortgroupref_tle, _assignSortGroupRef, _targetIsInSortList, _contain_aggs_of_level, _find_coercion_pathway, _typeidType, _typeTypeCollation, _typeLen, _typeByVal, _get_type_category_preferred, _type_is_enum, _verify_common_type, _type_is_range, _bms_del_member, _list_member, _raw_expression_tree_walker_impl, _type_is_rowtype, _scanNSItemForColumn, _make_op, _make_scalar_array_op, _makeBoolConst, _count_nonjunk_tlist_entries, _getTypeInputInfo, _get_typlenbyval, _makeWholeRowVar, _expandRTE, _contain_var_clause, _jsonb_in, _get_func_prokind, _escape_json, _geterrcode, _bit_in, _repalloc0, _bms_union, _varstr_levenshtein_less_equal, _get_atttypetypmodcoll, _raw_parser, _errsave_start, _errsave_finish, _makeColumnDef, _GetDefaultOpClass, _transformIndexStmt, _ChooseRelationName, _deparse_context_for, _deparse_expression, _expression_planner, _scanner_init, _scanner_finish, _core_yylex, _isxdigit, _scanner_isspace, _truncate_identifier, _ScanKeywordLookup, _pg_verifymbstr, _downcase_truncate_identifier, _pg_strtoint32_safe, _downcase_identifier, _pg_database_encoding_max_length, _RenameSchema, _check_can_set_role, _namein, _BlockSampler_Init, _reservoir_init_selection_state, _reservoir_get_next_S, _sampler_random_fract, _pgstat_report_analyze, _attribute_is_analyzable, _std_typanalyze, _BlockSampler_HasMore, _BlockSampler_Next, _Async_Notify, _dsa_pin, _dshash_create, _dsa_get_handle, _dshash_get_hash_table_handle, _dshash_attach, _dshash_find_or_insert_extended, _dshash_release_lock, _dshash_find, _dshash_delete_entry, _dshash_seq_init, _dshash_seq_next, _dshash_delete_current, _dshash_seq_term, _dshash_memcmp, _dshash_memcpy, _OpenPipeStream, _pg_is_ascii, _ClosePipeStream, _fix_opfuncids, _PreventCommandIfReadOnly, _BeginCopyFrom, _EndCopyFrom, _ProcessCopyOptions, _pg_strtoint64, _CopyFromErrorCallback, _bms_make_singleton, _ExecInitRangeTable, _ExecInitResultRelation, _ExecInitQual, _contain_volatile_functions, _NextCopyFrom, _ExecCloseResultRelations, _ExecCloseRangeTableRelations, _ExecComputeStoredGenerated, _ExecConstraints, _ExecInsertIndexTuples, _build_column_default, _ExecInitExpr, _fileno, _NextCopyFromRawFields, _resetStringInfo, _pq_copymsgbytes, _pg_encoding_max_length, _pg_plan_query, _PushCopiedSnapshot, _UpdateActiveSnapshotCommandId, _CreateQueryDesc, _ExecutorStart, _ExecutorFinish, _ExecutorEnd, _FreeQueryDesc, _ExecutorRun, _pg_server_to_any, _fwrite, _composite_to_json, _CreateTableAsRelExists, _QueryRewrite, _DefineRelation, _strpbrk, _rmdir, _atof, _int8in, _oidin, _GetCommandTagEnum, _CreateCommandTag, _GetCommandTagName, _NewExplainState, _ExplainBeginOutput, _ExplainEndOutput, _ExplainOpenGroup, _ExplainPrintPlan, _ExplainIndentText, _ExplainPropertyInteger, _ExplainCloseGroup, _ExplainPropertyFloat, _ExplainPrintTriggers, _ExplainPropertyUInteger, _ExplainPropertyText, _GetConfigOptionByName, _ExplainPrintJITSummary, _ExplainPropertyBool, _appendStringInfoSpaces, _ExplainQueryText, _ExplainQueryParameters, _get_func_namespace, _escape_xml, _ApplyExtensionExplainOption, _GetExplainExtensionId, _GetExplainExtensionState, _SetExplainExtensionState, _RegisterExtensionExplainOption, _GUCCheckExplainExtensionOption, _GUCCheckBooleanExplainOption, _strtol, _get_extension_schema, _get_function_sibling_type, _GetSysCacheHashValue, _CreateSchemaCommand, _get_rel_type_id, _set_config_option, _pg_any_to_server, _DirectFunctionCall4Coll, _replace_text, _ProcessUtility, _CleanQuerytext, _GetForeignDataWrapper, _CreateExprContext, _EnsurePortalSnapshotExists, _CheckIndexCompatible, _op_input_types, _ResolveOpClass, _get_opclass_family, _get_opfamily_member_for_cmptype, _RangeVarCallbackMaintainsTable, _make_new_heap, _finish_heap_swap, _pgstat_count_truncate, _SPI_connect, _SPI_exec, _SPI_execute, _SPI_getvalue, _generate_operator_clause, _SPI_finish, _CreateTransientRelDestReceiver, _MemoryContextSetIdentifier, _checkExprHasSubLink, _MemoryContextSetParent, _copyParamList, _SetTuplestoreDestReceiverParams, _tuplestore_rescan, _MemoryContextDeleteChildren, _GetCachedPlan, _makeParamList, _ReleaseCachedPlan, _bms_equal, _func_volatile, _SharedFileSetInit, _ConditionVariablePrepareToSleep, _BufFileOpenFileSet, _InitResultRelInfo, _RenameRelationInternal, _ExecForceStoreHeapTuple, _SharedFileSetAttach, _BufFileCreateFileSet, _register_label_provider, _DefineSequence, _AlterSequence, _RangeVarCallbackOwnsRelation, _nextval, _textToQualifiedNameList, _nextval_internal, _setval_oid, _tuplestore_gettupleslot, _list_delete, _tuplestore_end, _list_append_unique, _get_rel_relam, _contain_mutable_functions, _RemoveRelations, _ExecuteTruncateGuts, _AlterTableLookupRelation, _AlterTable, _AlterTableInternal, _AlterTableGetLockLevel, _pg_get_indexdef_string, _ExecStoreAllNullTuple, _chmod, _ChangeVarNodes, _tuplestore_begin_heap, _tuplestore_puttupleslot, _ExecUpdateLockMode, _bms_copy, _strtoint, _strtod, _plain_crypt_verify, _ProcessConfigFile, _pgl_exit, _pg_strncasecmp, _guc_free, _ExecReScan, _ExecAsyncResponse, _ExecAsyncRequestDone, _ExecAsyncRequestPending, _ExprEvalPushStep, _lookup_rowtype_tupdesc_copy, _ExecInitExprWithParams, _ExecInitExprList, _ExecGetResultType, _ExecInitExtraTupleSlot, _MakeExpandedObjectReadOnlyInternal, _tuplesort_puttupleslot, _ArrayGetNItems, _expanded_record_fetch_field, _json_validate, _JsonbValueToJsonb, _numeric_out, _boolout, _bool_int4, _lookup_rowtype_tupdesc_domain, _MemoryContextGetParent, _DeleteExpandedObject, _CreateStandaloneExprContext, _ExecFindJunkAttributeInTlist, _standard_ExecutorStart, _ExecInitNode, _standard_ExecutorRun, _standard_ExecutorFinish, _standard_ExecutorEnd, _ExecEndNode, _MakeTupleTableSlot, _ExecWithCheckOptions, _ExecInitScanTupleSlot, _TupleDescGetAttInMetadata, _BuildTupleFromCStrings, _InputFunctionCall, _list_delete_ptr, _FreeExprContext, _ExecAssignExprContext, _ExecAssignProjectionInfo, _ExecOpenScanRelation, _bms_intersect, _GetAttributeByName, _GetAttributeByNum, _ExecGetReturningSlot, _ExecGetResultRelCheckAsUser, _MemoryContextRegisterResetCallback, _cached_function_compile, _CommandIsReadOnly, _InstrUpdateTupleCount, _tuplesort_begin_heap, _AggCheckCallContext, _tuplesort_gettupleslot, _bms_del_members, _AddWaitEventToSet, _GetNumRegisteredWaitEvents, _tuplestore_clear, _get_attstatsslot, _free_attstatsslot, _tuplesort_reset, _bms_nonempty_difference, _datum_image_hash, _tuplesort_rescan, _WinGetPartitionLocalMemory, _WinGetCurrentPosition, _WinGetPartitionRowCount, _WinGetFuncArgInPartition, _WinGetFuncArgCurrent, _SPI_connect_ext, _SPI_commit, _CopyErrorData, _FlushErrorState, _ReThrowError, _SPI_commit_and_chain, _SPI_rollback, _SPI_rollback_and_chain, _SPI_freetuptable, _SPI_execute_extended, _SPI_execute_plan, _SPI_execp, _SPI_execute_plan_extended, _SPI_execute_plan_with_paramlist, _SPI_execute_with_args, _SPI_prepare, _SPI_prepare_extended, _SPI_keepplan, _SPI_saveplan, _SPI_freeplan, _SPI_copytuple, _SPI_returntuple, _SPI_modifytuple, _SPI_fnumber, _SPI_fname, _SPI_getbinval, _SPI_gettype, _SPI_gettypeid, _SPI_getrelname, _SPI_palloc, _SPI_repalloc, _SPI_pfree, _SPI_datumTransfer, _datumTransfer, _SPI_cursor_open_with_args, _SPI_cursor_open_with_paramlist, _SPI_cursor_parse_open, _SPI_cursor_find, _SPI_cursor_fetch, _SPI_scroll_cursor_fetch, _SPI_scroll_cursor_move, _SPI_cursor_close, _SPI_plan_is_valid, _SPI_result_code_string, _SPI_plan_get_plan_sources, _SPI_plan_get_cached_plan, _SPI_register_relation, _create_queryEnv, _register_ENR, _SPI_register_trigger_data, _tuplestore_tuple_count, _GetUserMapping, _GetForeignTable, _GetForeignColumnOptions, _initClosestMatch, _updateClosestMatch, _getClosestMatch, _GetExistingLocalJoinPath, _pathkeys_contained_in, _bloom_create, _bloom_free, _bloom_add_element, _bloom_lacks_element, _bloom_prop_bits_set, _dshash_detach, _dshash_destroy, _dshash_delete_key, _dshash_memhash, _tag_hash, _dshash_strcmp, _dshash_strhash, _dshash_strcpy, _ldexp, _pg_b64_enc_len, _pg_b64_encode, _gai_strerror, _bind, _pgl_connect, _pgl_send, _pgl_recv, _libpqsrv_is_valid_proxy_option, _be_lo_unlink, _text_to_cstring_buffer, _feof, _pg_mb2wchar_with_len, _pg_regcomp, _pg_regerror, _freeaddrinfo, _pgl_getsockname, _pgl_setsockopt, _pgl_fcntl, _listen, _accept, _utime, _pq_buffer_remaining_data, _pgl_getsockopt, _pq_sendtext, _pq_sendfloat4, _pq_sendfloat8, _pq_begintypsend, _pq_endtypsend, _pq_getmsgfloat4, _pq_getmsgfloat8, _pq_getmsgtext, _pg_strtoint32, _main, _pgl_getuid, _getenv, _bms_subset_compare, _bms_singleton_member, _bms_get_singleton_member, _bms_membership, _RegisterExtensibleNodeMethods, _list_make5_impl, _GetMemoryChunkContext, _list_insert_nth, _list_member_ptr, _list_delete_int, _list_intersection, _list_append_unique_ptr, _list_append_unique_int, _list_concat_unique_int, _make_opclause, _exprIsLengthCoercion, _outToken, _outBitmapset, _outNode, _appendStringInfoStringQuoted, _EnableQueryId, _ComputeConstantLengths, _nodeRead, _pg_strtok, _debackslash, _GetPlannerExtensionId, _exp2, _find_base_rel, _add_path, _create_sort_path, _get_agg_clause_costs, _grouping_is_sortable, _estimate_num_groups, _create_projection_path, _set_baserel_size_estimates, _get_func_support, _clauselist_selectivity, _get_tablespace_page_costs, _cost_qual_eval, _pull_varnos, _cost_sort, _get_sortgrouplist_exprs, _get_attavgwidth, _make_restrictinfo, _setup_eclass_member_iterator, _eclass_member_iterator_next, _remove_nulling_relids, _get_mergejoin_opfamilies, _generate_implied_equalities_for_column, _eclass_useful_for_merging, _join_clause_is_movable_to, _get_plan_rowmark, _is_pseudo_constant_for_index, _update_mergeclause_eclasses, _pull_vars_of_level, _find_join_rel, _make_canonical_pathkey, _get_sortgroupref_clause_noerr, _get_relids_in_jointree, _op_mergejoinable, _extract_actual_clauses, _tlist_member, _change_plan_targetlist, _make_foreignscan, _find_nonnullable_rels, _setup_simple_rel_arrays, _standard_planner, _flatten_join_alias_vars, _SS_process_sublinks, _add_new_columns_to_pathtarget, _copy_pathtarget, _contain_nonstrict_functions, _get_translated_update_targetlist, _add_row_identity_var, _SetPlannerGlobalExtensionState, _SetRelOptInfoExtensionState, _get_rel_all_updated_cols, _get_baserel_parampathinfo, _create_foreignscan_path, _create_foreign_join_path, _create_foreign_upper_path, _adjust_limit_rows_costs, _add_to_flat_tlist, _get_fn_expr_variadic, _get_fn_expr_argtype, _pgl_shmdt, _pgl_shmctl, _pgl_shmat, _mmap, _pgl_shmget, _pgl_munmap, _SignalHandlerForConfigReload, _SignalHandlerForShutdownRequest, _procsignal_sigusr1_handler, _die, _ConditionalLockDatabaseObject, _pgstat_beinit, _pgstat_bestart_initial, _pgstat_bestart_final, _RegisterBackgroundWorker, _WaitForBackgroundWorkerStartup, _open, _GetConfigOption, _puts, _fopen, _fclose, _fputc, _ftello, _malloc, _free, _realloc, _pg_reg_getinitialstate, _pg_reg_getfinalstate, _pg_reg_getnumoutarcs, _pg_reg_getoutarcs, _pg_reg_getnumcolors, _pg_reg_colorisbegin, _pg_reg_colorisend, _pg_reg_getnumcharacters, _pg_reg_getcharacters, _OutputPluginPrepareWrite, _OutputPluginWrite, _array_contains_nulls, _CacheRegisterRelcacheCallback, _hash_seq_term, _FreeErrorData, _RelidByRelfilenumber, _GetRunningTransactionData, _SnapBuildRestoreSnapshot, _destroyStringInfo, _WaitLatchOrSocket, _BufFileTell, _get_row_security_policies, _import_attribute_statistics, _delete_attribute_statistics, _HasRelationExtStatistics, _int4in, _import_relation_statistics, _extract_variadic_args, _errhidestmt, _errhidecontext, _read_stream_pause, _read_stream_resume, _ShmemRequestHashWithOpts, _hash_search_with_hash_value, _LockBufHdr, _EvictUnpinnedBuffer, _EvictAllUnpinnedBuffers, _EvictRelUnpinnedBuffers, _MarkDirtyUnpinnedBuffer, _MarkDirtyRelUnpinnedBuffers, _MarkDirtyAllUnpinnedBuffers, _calloc, _BufFileExportFileSet, _BufFileRead, _copy_file, _fdatasync, _truncate, _dup, _AcquireExternalFD, _mkdir, _pgl_popen, _pgl_pclose, _closedir, _opendir, _readdir, _GetNamedDSMSegment, _pgl_atexit, _RequestAddinShmemSpace, _RegisterShmemCallbacks, _BackendXidGetPid, _hash_estimate_size, _ShmemInitStruct, _pg_numa_init, _sysconf, _pg_numa_query_pages, _pg_get_shmem_pagesize, _ShmemInitHash, _LockAcquire, _LockRelease, _pgl_poll, _GetLockmodeName, _GetNamedLWLockTranche, _RequestNamedLWLockTranche, _LWLockHeldByMe, _LWLockHeldByMeInMode, _ProcessStartupPacket, _pg_ulltoa_n, _htons, _htonl, _pgl_startPGlite, _pgl_pq_flush, _pgl_getMyProcPort, _pgl_sendConnData, _PostgresMainLongJmp, _PostgresMainLoopOnce, _PostgresSendReadyForQueryIfNecessary, _GetCommandLogLevel, _standard_ProcessUtility, _lookup_ts_dictionary_cache, _get_tsearch_config_filename, _str_tolower, _readstoplist, _searchstoplist, _tsearch_readline_begin, _tsearch_readline, _tsearch_readline_end, _stringToQualifiedNameList, _getTSCurrentConfig, _to_tsvector_byid, _t_isalnum_with_len, _pg_database_locale, _t_isalnum_cstr, _pg_mblen_unbounded, _get_restriction_variable, _pg_mblen_range, _MemoryContextAllocHuge, _fseek, _WaitEventExtensionNew, _isalnum, _regprocedurein, _is_member_of_role, _expand_array, _exp, _arraycontsel, _arraycontjoinsel, _initArrayResult, _array_create_iterator, _array_iterate, _array_free_iterator, _ArrayGetIntegerTypmods, _boolin, _pg_detoast_datum_slice, _byteaeq, _bytealt, _byteale, _byteagt, _byteage, _byteacmp, ___multi3, _cash_cmp, _int64_to_numeric, _numeric_div, _numeric_round, _j2date, _EncodeDateOnly, _EncodeSpecialDate, _date_eq, _date_lt, _date_le, _date_gt, _date_ge, _date_cmp, _date_mi, _date2timestamp_safe, _date2timestamptz_safe, _date_cmp_timestamp, _date_cmp_timestamptz, _timestamp_cmp_date, _timestamptz_cmp_date, _timestamp2date_safe, _timestamp2tm, _timestamptz2date_safe, _time2tm, _EncodeTimeOnly, _time_eq, _time_lt, _time_le, _time_gt, _time_ge, _time_cmp, _time_mi_time, _timetz2tm, _timetz_cmp, _pg_tolower, _pg_toupper, _EncodeDateTime, _TransferExpandedObject, _forkname_to_number, _numeric_abs, _numeric_lt, _numeric_ge, _numeric_add, _numeric_sub, _numeric_mul, _numeric_int8, _err_generic_string, _domain_check, _enum_lt, _enum_le, _enum_ge, _enum_gt, _enum_cmp, _make_expanded_record_from_typeid, _make_expanded_record_from_tupdesc, _make_expanded_record_from_exprecord, _expanded_record_set_tuple, _expanded_record_fetch_tupdesc, _expanded_record_get_tuple, _deconstruct_expanded_record, _expanded_record_lookup_field, _expanded_record_set_field_internal, _expanded_record_set_fields, _float4in_internal, _strtof, _float_to_shortest_decimal_buf, _float8in, _float8in_internal, _float8out, _float8out_internal, _float8pl, _float4_cmp_internal, _btfloat4cmp, _btfloat8cmp, _btfloat48cmp, _btfloat84cmp, _dtoi4, _dtoi2, _cbrt, _dexp, _log10, _dacos, _acos, _dasin, _asin, _datan, _atan, _datan2, _atan2, _dcos, _cos, _dcot, _tan, _dsin, _sin, _dtan, _fmod, _degrees, _dpi, _radians, _sinh, _cosh, _tanh, _asinh, _acosh, _atanh, _float8_accum, _float8_stddev_pop, _float8_stddev_samp, _frexp, _strcat, _asc_tolower, _str_toupper, _pg_strfold, _numeric_power, _dtoi8, _int8out, _fseeko, _int4_bool, _int8pl, _int84, _int82, _json_in, _EncodeSpecialTimestamp, _pushJsonbValue, _numeric_int2, _numeric_int4, _numeric_float4, _numeric_float8, _numeric_normalize, _numeric_cmp, _numeric_eq, _hash_numeric, _hash_numeric_extended, _int2_numeric, _int4_numeric, _int8_numeric, _float4_numeric, _float8_numeric, _numeric_uminus, _ltrim1, _rtrim1, _btrim1, _numeric_ceil, _numeric_floor, _timestamp_cmp, _timestamp_cmp_timestamptz_internal, _pg_wchar2mb_with_len, _macaddr_cmp, _macaddr_lt, _macaddr_le, _macaddr_eq, _macaddr_ge, _macaddr_gt, _macaddr8_cmp, _macaddr8_lt, _macaddr8_le, _macaddr8_eq, _macaddr8_ge, _macaddr8_gt, _current_query, _generate_collation_name, _get_fn_expr_arg_stable, _unpack_sql_state, _get_fn_expr_rettype, _btnamecmp, _inet_in, _network_cmp, _convert_network_to_scalar, _numeric_sign, _numeric_gt, _numeric_le, _numeric_mod, _numeric_sqrt, ___divti3, _numeric_exp, _numeric_ln, _numeric_log, _oidout, _tuplesort_skiptuples, _interval_mi, _setlocale, _newlocale, _strftime_l, _freelocale, _pg_utf_mblen_private, _uselocale, _strcoll_l, _strxfrm_l, _towlower_l, _towupper_l, _iswdigit_l, _iswalpha_l, _iswupper_l, _iswlower_l, _iswprint_l, _iswpunct_l, _iswspace_l, _iswxdigit_l, _isdigit_l, _isxdigit_l, _toupper_l, _tolower_l, _drandom, _quote_ident, _textregexeq, _text_substr, _regexp_split_to_array, _regclassin, _regtypeout, _regconfigout, _pg_get_indexdef_columns_extended, _pg_get_querydef, _strcspn, _generic_restriction_selectivity, _genericcostestimate, _tidin, _tidout, _timestamp_in, _timestamp2timestamptz_safe, _timestamptz2timestamp_safe, _timestamp_eq, _timestamp_lt, _timestamp_gt, _timestamp_le, _timestamp_ge, _timestamp_cmp_timestamptz, _timestamptz_cmp_timestamp, _interval_eq, _interval_lt, _interval_gt, _interval_le, _interval_ge, _interval_cmp, _timestamp_mi, _interval_um, _tsquery_requires_match, _TS_execute_ternary, _has_fn_opclass_options, _uuid_in, _uuid_out, _uuid_cmp, _gen_random_uuid, _varbit_in, _biteq, _bitlt, _bitle, _bitgt, _bitge, _bitcmp, _bitlength, _bpchareq, _bpcharlt, _bpcharle, _bpchargt, _bpcharge, _bpcharcmp, _text_substr_no_len, _texteq, _text_lt, _text_le, _text_gt, _text_ge, _bttextcmp, _btnametextcmp, _bttextnamecmp, _scan_identifier, _to_hex32, _text_left, _text_right, _text_reverse, _varstr_levenshtein, _wcslen, _pg_xml_init, _xml_ereport, _pg_xml_done, _pg_do_encoding_conversion, _pg_xml_error_occurred, _CreateCacheMemoryContext, _cfunc_resolve_polymorphic_argtypes, _get_typsubscript, _CachedPlanAllowsSimpleValidityCheck, _CachedPlanIsSimplyValid, _GetCachedExpression, _FreeCachedExpression, _ReleaseAllPlanCacheRefsInOwner, _SearchSysCache, _lookup_rowtype_tupdesc_noerror, _abort, _in_error_recursion_trouble, _pg_vfprintf, _pgl_longjmp, _openlog, _syslog, _GetErrorContextStack, _initStringInfoExt, _closelog, _dlsym, _dlopen, _dlerror, _dlclose, _find_rendezvous_variable, _CallerFInfoFunctionCall1, _CallerFInfoFunctionCall2, _FunctionCall0Coll, _RelationNameGetTupleDesc, _memcpy, _hash_freeze, _chdir, _InitializeSessionUserIdStandalone, _pg_bindtextdomain, _pg_mblen, _check_encoding_conversion_args, _DefineCustomBoolVariable, _DefineCustomIntVariable, _DefineCustomRealVariable, _DefineCustomStringVariable, _DefineCustomEnumVariable, _MarkGUCPrefixReserved, _sampler_random_init_state, _dsa_trim, _MemoryContextUnregisterResetCallback, _pchomp, _PinPortal, _UnpinPortal, ___lshrti3, _realpath, _float_to_shortest_decimal_bufn, _IsValidJsonNumber, _pg_prng_uint64, _makeStringInfoExt, _pgl_getpwuid, _getcwd, _pthread_mutex_lock, _localeconv, _pthread_mutex_unlock, _nanosleep, _sigaction, _strchrnul, _snprintf, _strerror_r, _clear_setitimer, _pgl_setPGliteActive, _pgl_siglongjmp, _pgl_set_system_fn, _pgl_set_popen_fn, _pgl_set_pclose_fn, _pgl_run_atexit_funcs, _pgl_freopen, _fiprintf, _pgl_set_use_native_sockets, _socket, _pgl_set_rw_cbs, _fcntl, _connect, _vfprintf, _pthread_key_create, _pthread_getspecific, _pthread_key_delete, _pthread_setspecific, _toupper, _iconv_open, _iconv_close, _iconv, _pthread_mutex_init, _pthread_mutex_destroy, _pthread_cond_init, _pthread_cond_destroy, _pthread_self, _pthread_cond_wait, _pthread_cond_signal, _pthread_once, ___cxa_atexit, _fputs, _vsnprintf, ___small_fprintf, _zcalloc, _zcfree, ___dynamic_cast, ___cxa_pure_virtual, _modf, _localtime_r, _strncat, _munmap, ___ctype_get_mb_cur_max, ___ctype_tolower_loc, ___ctype_toupper_loc, _fdopen, _sqrt, _acosl, _aligned_alloc, _atan2l, ___funcs_on_exit, _atexit, ___cxa_finalize, _btowc, _clock, _scalbn, _cosl, _dladdr, ___dl_seterr, _duplocale, __emscripten_find_dylib, _memmove, _memset, _fchmod, _fchmodat, _fchown, _fdopendir, _fma, _fmax, _fmin, _fputwc, _ftell, _getentropy, _geteuid, _getgid, _mbtowc, _getuid, _getwc, _gmtime, _mbrtowc, _ioctl, _isalpha, _isgraph, _isspace, _iswblank_l, _iswcntrl_l, _pthread_cond_broadcast, _pthread_atfork, _pthread_mutex_trylock, _pthread_create, _pthread_join, _pthread_cond_timedwait, _pthread_detach, _link, _llround, _localtime, _log2, _logb, _lround, _mbrlen, _mbsnrtowcs, _mbsrtowcs, _memmem, _memrchr, _emscripten_builtin_memalign, _nextafter, _nextafterf, _ntohs, _openat, _pathconf, _perror, _iprintf, ___small_printf, _pthread_mutexattr_getprotocol, _pthread_mutexattr_getpshared, _pthread_mutexattr_getrobust, _pthread_mutexattr_gettype, _pthread_mutexattr_destroy, _pthread_mutexattr_init, _pthread_mutexattr_setprotocol, _pthread_mutexattr_setpshared, _pthread_mutexattr_settype, _putchar, _qsort, _srand, _rand, _remainder, _remove, _remquo, _round, _roundf, _select, __emscripten_timeout, _sinl, _siprintf, _sqrtl, _vsscanf, _statvfs, _strcasecmp, _strerror, _strftime, _strncasecmp, ___floatsitf, ___multf3, ___addtf3, ___extenddftf2, ___getf2, ___subtf3, ___divtf3, ___eqtf2, ___letf2, ___trunctfdf2, _strtold, _strtof_l, _strtod_l, _strtold_l, _strtok, _strtoull_l, _strtoll_l, _swprintf, _tolower, _trunc, _ungetc, _ungetwc, _unlinkat, _usleep, _utimensat, _vasprintf, _wcrtomb, _wcscoll_l, _wcsnrtombs, _wcstof, _wcstod, _wcstold, _wcstoull, _wcstoll, _wcstoul, _wcstol, _wcsxfrm_l, _wctob, _wmemchr, _wmemcmp, _emscripten_get_sbrk_ptr, ___ashlti3, ___lttf2, _setThrew, __emscripten_tempret_set, __emscripten_tempret_get, ___fixtfsi, __emscripten_stack_restore, __emscripten_stack_alloc, _emscripten_stack_get_current, ___cxa_decrement_exception_refcount, ___cxa_increment_exception_refcount, ___cxa_bad_cast, ___cxa_bad_typeid, ___cxa_allocate_exception, ___cxa_free_exception, ___cxa_init_primary_exception, ___cxa_get_exception_ptr, _recvfrom, _sendto, ___stack_pointer, ___memory_base, _LocalBufferBlockPointers, _BufferBlocks, _wal_level, _CurrentMemoryContext, _SnapshotAnyData, _debug_query_string, _maintenance_work_mem, ___table_base, __indirect_function_table, _CritSectionCount, _InterruptPending, _ParallelWorkerNumber, _pg_number_of_ones, _TopMemoryContext, _MainLWLockArray, _CurrentResourceOwner, _MyBackendType, _work_mem, _pg_global_prng_state, _NBuffers, _XactIsoLevel, _MyDatabaseId, _MyDatabaseTableSpace, _TTSOpsBufferHeapTuple, _RecentXmin, _bsysscan, _CheckXidAlive, _TTSOpsHeapTuple, _pgWalUsage, _pgBufferUsage, _error_context_stack, _MyLatch, _SnapshotSelfData, ___THREW__, ___threwValue, _PG_exception_stack, _TTSOpsVirtual, _GUC_check_errdetail_string, _MyProc, _TransamVariables, _TopTransactionContext, _InterruptHoldoffCount, _MyProcPid, _RmgrTable, _process_shared_preload_libraries_in_progress, _wal_segment_size, _XactReadOnly, _XactDeferrable, _TopTransactionResourceOwner, _IsBinaryUpgrade, _arch_module_check_errdetail_string, _stdout, _stdin, _creating_extension, _object_access_hook, _InvalidObjectAddress, _check_function_bodies, _post_parse_analyze_hook, _ScanKeywords, _None_Receiver, _explain_per_plan_hook, _explain_get_index_name_hook, _explain_per_node_hook, _CacheMemoryContext, _SPI_processed, _SPI_tuptable, _TTSOpsMinimalTuple, _check_password_hook, _ConfigReloadPending, _max_parallel_maintenance_workers, _DateStyle, _ExecutorStart_hook, _ExecutorRun_hook, _ExecutorFinish_hook, _ExecutorEnd_hook, _ExecutorCheckPerms_hook, _SPI_result, _stderr, _MyProcPort, _ClientAuthentication_hook, _set_rel_pathlist_hook, _cpu_tuple_cost, _cpu_operator_cost, _seq_page_cost, _enable_seqscan, _join_path_setup_hook, _planner_hook, _planner_setup_hook, _planner_shutdown_hook, _build_simple_rel_hook, _joinrel_setup_hook, _QueryCancelPending, _ShutdownRequestPending, _MyStartTime, _cluster_name, _ProcDiePending, _application_name, _row_security_policy_hook_restrictive, _row_security_policy_hook_permissive, _BufferDescriptors, _shmem_startup_hook, _ProcessUtility_hook, _IntervalStyle, _extra_float_digits, _ScanKeywordCategories, _pg_crc32_table, _shmem_request_hook, _z_errmsg, __length_code, __dist_code, ___heap_base, wasmTable;
  function assignWasmExports(e) {
    _RelationGetNumberOfBlocksInFork = Module._RelationGetNumberOfBlocksInFork = e.RelationGetNumberOfBlocksInFork, _ExtendBufferedRel = Module._ExtendBufferedRel = e.ExtendBufferedRel, _MarkBufferDirty = Module._MarkBufferDirty = e.MarkBufferDirty, _XLogBeginInsert = Module._XLogBeginInsert = e.XLogBeginInsert, _XLogRegisterData = Module._XLogRegisterData = e.XLogRegisterData, _XLogRegisterBuffer = Module._XLogRegisterBuffer = e.XLogRegisterBuffer, _XLogInsert = Module._XLogInsert = e.XLogInsert, _UnlockReleaseBuffer = Module._UnlockReleaseBuffer = e.UnlockReleaseBuffer, _palloc = Module._palloc = e.palloc, _brin_build_desc = Module._brin_build_desc = e.brin_build_desc, _palloc0 = Module._palloc0 = e.palloc0, _EnterParallelMode = Module._EnterParallelMode = e.EnterParallelMode, _CreateParallelContext = Module._CreateParallelContext = e.CreateParallelContext, _GetTransactionSnapshot = Module._GetTransactionSnapshot = e.GetTransactionSnapshot, _RegisterSnapshot = Module._RegisterSnapshot = e.RegisterSnapshot, _table_parallelscan_estimate = Module._table_parallelscan_estimate = e.table_parallelscan_estimate, _add_size = Module._add_size = e.add_size, _tuplesort_estimate_shared = Module._tuplesort_estimate_shared = e.tuplesort_estimate_shared, _mul_size = Module._mul_size = e.mul_size, _strlen = Module._strlen = e.strlen, _InitializeParallelDSM = Module._InitializeParallelDSM = e.InitializeParallelDSM, _UnregisterSnapshot = Module._UnregisterSnapshot = e.UnregisterSnapshot, _DestroyParallelContext = Module._DestroyParallelContext = e.DestroyParallelContext, _ExitParallelMode = Module._ExitParallelMode = e.ExitParallelMode, _shm_toc_allocate = Module._shm_toc_allocate = e.shm_toc_allocate, _pgstat_get_my_query_id = Module._pgstat_get_my_query_id = e.pgstat_get_my_query_id, _ConditionVariableInit = Module._ConditionVariableInit = e.ConditionVariableInit, _table_parallelscan_initialize = Module._table_parallelscan_initialize = e.table_parallelscan_initialize, _tuplesort_initialize_shared = Module._tuplesort_initialize_shared = e.tuplesort_initialize_shared, _shm_toc_insert = Module._shm_toc_insert = e.shm_toc_insert, _LaunchParallelWorkers = Module._LaunchParallelWorkers = e.LaunchParallelWorkers, _WaitForParallelWorkersToAttach = Module._WaitForParallelWorkersToAttach = e.WaitForParallelWorkersToAttach, _s_lock = Module._s_lock = e.s_lock, _ConditionVariableSleep = Module._ConditionVariableSleep = e.ConditionVariableSleep, _ConditionVariableCancelSleep = Module._ConditionVariableCancelSleep = e.ConditionVariableCancelSleep, _tuplesort_performsort = Module._tuplesort_performsort = e.tuplesort_performsort, _AllocSetContextCreateInternal = Module._AllocSetContextCreateInternal = e.AllocSetContextCreateInternal, _tuplesort_end = Module._tuplesort_end = e.tuplesort_end, _MemoryContextReset = Module._MemoryContextReset = e.MemoryContextReset, _brin_deform_tuple = Module._brin_deform_tuple = e.brin_deform_tuple, _pfree = Module._pfree = e.pfree, _MemoryContextDelete = Module._MemoryContextDelete = e.MemoryContextDelete, _errstart_cold = Module._errstart_cold = e.errstart_cold, _errmsg_internal = Module._errmsg_internal = e.errmsg_internal, _errfinish = Module._errfinish = e.errfinish, _log_newpage_buffer = Module._log_newpage_buffer = e.log_newpage_buffer, _ProcessInterrupts = Module._ProcessInterrupts = e.ProcessInterrupts, _errstart = Module._errstart = e.errstart, _errcode = Module._errcode = e.errcode, _errmsg = Module._errmsg = e.errmsg, _UnlockBuffer = Module._UnlockBuffer = e.UnlockBuffer, _ReleaseBuffer = Module._ReleaseBuffer = e.ReleaseBuffer, _IndexGetRelation = Module._IndexGetRelation = e.IndexGetRelation, _table_open = Module._table_open = e.table_open, _block_range_read_stream_cb = Module._block_range_read_stream_cb = e.block_range_read_stream_cb, _read_stream_begin_relation = Module._read_stream_begin_relation = e.read_stream_begin_relation, _read_stream_next_buffer = Module._read_stream_next_buffer = e.read_stream_next_buffer, _read_stream_end = Module._read_stream_end = e.read_stream_end, _FreeSpaceMapVacuum = Module._FreeSpaceMapVacuum = e.FreeSpaceMapVacuum, _table_close = Module._table_close = e.table_close, _build_reloptions = Module._build_reloptions = e.build_reloptions, _RelationGetIndexScan = Module._RelationGetIndexScan = e.RelationGetIndexScan, _pgstat_assoc_relation = Module._pgstat_assoc_relation = e.pgstat_assoc_relation, _palloc0_mul = Module._palloc0_mul = e.palloc0_mul, _index_getprocinfo = Module._index_getprocinfo = e.index_getprocinfo, _fmgr_info_copy = Module._fmgr_info_copy = e.fmgr_info_copy, _FunctionCall4Coll = Module._FunctionCall4Coll = e.FunctionCall4Coll, _palloc_mul = Module._palloc_mul = e.palloc_mul, _FunctionCall1Coll = Module._FunctionCall1Coll = e.FunctionCall1Coll, _brin_free_desc = Module._brin_free_desc = e.brin_free_desc, _WaitForParallelWorkersToFinish = Module._WaitForParallelWorkersToFinish = e.WaitForParallelWorkersToFinish, _InstrAccumParallelQuery = Module._InstrAccumParallelQuery = e.InstrAccumParallelQuery, _PageGetFreeSpace = Module._PageGetFreeSpace = e.PageGetFreeSpace, _BufferGetBlockNumber = Module._BufferGetBlockNumber = e.BufferGetBlockNumber, _RecordPageWithFreeSpace = Module._RecordPageWithFreeSpace = e.RecordPageWithFreeSpace, _BuildIndexInfo = Module._BuildIndexInfo = e.BuildIndexInfo, _DirectFunctionCall2Coll = Module._DirectFunctionCall2Coll = e.DirectFunctionCall2Coll, _RecoveryInProgress = Module._RecoveryInProgress = e.RecoveryInProgress, _GetUserIdAndSecContext = Module._GetUserIdAndSecContext = e.GetUserIdAndSecContext, _SetUserIdAndSecContext = Module._SetUserIdAndSecContext = e.SetUserIdAndSecContext, _NewGUCNestLevel = Module._NewGUCNestLevel = e.NewGUCNestLevel, _RestrictSearchPath = Module._RestrictSearchPath = e.RestrictSearchPath, _index_open = Module._index_open = e.index_open, _object_ownercheck = Module._object_ownercheck = e.object_ownercheck, _aclcheck_error = Module._aclcheck_error = e.aclcheck_error, _AtEOXact_GUC = Module._AtEOXact_GUC = e.AtEOXact_GUC, _index_close = Module._index_close = e.index_close, _errhint = Module._errhint = e.errhint, _GetUserId = Module._GetUserId = e.GetUserId, _ReadBuffer = Module._ReadBuffer = e.ReadBuffer, _LockBufferInternal = Module._LockBufferInternal = e.LockBufferInternal, _shm_toc_lookup = Module._shm_toc_lookup = e.shm_toc_lookup, _pgstat_report_activity = Module._pgstat_report_activity = e.pgstat_report_activity, _pgstat_report_query_id = Module._pgstat_report_query_id = e.pgstat_report_query_id, _tuplesort_attach_shared = Module._tuplesort_attach_shared = e.tuplesort_attach_shared, _InstrStartParallelQuery = Module._InstrStartParallelQuery = e.InstrStartParallelQuery, _InstrEndParallelQuery = Module._InstrEndParallelQuery = e.InstrEndParallelQuery, _table_beginscan_parallel = Module._table_beginscan_parallel = e.table_beginscan_parallel, _ConditionVariableSignal = Module._ConditionVariableSignal = e.ConditionVariableSignal, _datumCopy = Module._datumCopy = e.datumCopy, _lookup_type_cache = Module._lookup_type_cache = e.lookup_type_cache, _get_fn_opclass_options = Module._get_fn_opclass_options = e.get_fn_opclass_options, _log = Module._log = e.log, _pg_detoast_datum = Module._pg_detoast_datum = e.pg_detoast_datum, _index_getprocid = Module._index_getprocid = e.index_getprocid, _errdetail_internal = Module._errdetail_internal = e.errdetail_internal, _pg_popcount_optimized = Module._pg_popcount_optimized = e.pg_popcount_optimized, _init_local_reloptions = Module._init_local_reloptions = e.init_local_reloptions, _initStringInfo = Module._initStringInfo = e.initStringInfo, _appendStringInfoChar = Module._appendStringInfoChar = e.appendStringInfoChar, _appendStringInfo = Module._appendStringInfo = e.appendStringInfo, _FunctionCall2Coll = Module._FunctionCall2Coll = e.FunctionCall2Coll, _SearchSysCache4 = Module._SearchSysCache4 = e.SearchSysCache4, _SysCacheGetAttrNotNull = Module._SysCacheGetAttrNotNull = e.SysCacheGetAttrNotNull, _ReleaseSysCache = Module._ReleaseSysCache = e.ReleaseSysCache, _get_opcode = Module._get_opcode = e.get_opcode, _fmgr_info_cxt = Module._fmgr_info_cxt = e.fmgr_info_cxt, _numeric_is_nan = Module._numeric_is_nan = e.numeric_is_nan, _numeric_float8_no_overflow = Module._numeric_float8_no_overflow = e.numeric_float8_no_overflow, _DirectFunctionCall1Coll = Module._DirectFunctionCall1Coll = e.DirectFunctionCall1Coll, _pg_detoast_datum_packed = Module._pg_detoast_datum_packed = e.pg_detoast_datum_packed, _pg_qsort = Module._pg_qsort = e.pg_qsort, _get_typbyval = Module._get_typbyval = e.get_typbyval, _get_typlen = Module._get_typlen = e.get_typlen, _qsort_arg = Module._qsort_arg = e.qsort_arg, _add_local_int_reloption = Module._add_local_int_reloption = e.add_local_int_reloption, _getTypeOutputInfo = Module._getTypeOutputInfo = e.getTypeOutputInfo, _fmgr_info = Module._fmgr_info = e.fmgr_info, _OutputFunctionCall = Module._OutputFunctionCall = e.OutputFunctionCall, _cstring_to_text_with_len = Module._cstring_to_text_with_len = e.cstring_to_text_with_len, _accumArrayResult = Module._accumArrayResult = e.accumArrayResult, _makeArrayResult = Module._makeArrayResult = e.makeArrayResult, _OidOutputFunctionCall = Module._OidOutputFunctionCall = e.OidOutputFunctionCall, _cstring_to_text = Module._cstring_to_text = e.cstring_to_text, _PageGetExactFreeSpace = Module._PageGetExactFreeSpace = e.PageGetExactFreeSpace, _PageIndexTupleOverwrite = Module._PageIndexTupleOverwrite = e.PageIndexTupleOverwrite, _PageInit = Module._PageInit = e.PageInit, _PageAddItemExtended = Module._PageAddItemExtended = e.PageAddItemExtended, _GetPageWithFreeSpace = Module._GetPageWithFreeSpace = e.GetPageWithFreeSpace, _LockRelationForExtension = Module._LockRelationForExtension = e.LockRelationForExtension, _UnlockRelationForExtension = Module._UnlockRelationForExtension = e.UnlockRelationForExtension, _smgropen = Module._smgropen = e.smgropen, _smgrpin = Module._smgrpin = e.smgrpin, _ItemPointerEquals = Module._ItemPointerEquals = e.ItemPointerEquals, _detoast_external_attr = Module._detoast_external_attr = e.detoast_external_attr, _CreateTemplateTupleDesc = Module._CreateTemplateTupleDesc = e.CreateTemplateTupleDesc, _TupleDescInitEntry = Module._TupleDescInitEntry = e.TupleDescInitEntry, _TupleDescFinalize = Module._TupleDescFinalize = e.TupleDescFinalize, _repalloc = Module._repalloc = e.repalloc, _memcmp = Module._memcmp = e.memcmp, _SearchSysCache1 = Module._SearchSysCache1 = e.SearchSysCache1, _get_opfamily_name = Module._get_opfamily_name = e.get_opfamily_name, _SearchSysCacheList = Module._SearchSysCacheList = e.SearchSysCacheList, _check_amproc_signature = Module._check_amproc_signature = e.check_amproc_signature, _check_amoptsproc_signature = Module._check_amoptsproc_signature = e.check_amoptsproc_signature, _format_procedure = Module._format_procedure = e.format_procedure, _format_operator = Module._format_operator = e.format_operator, _check_amop_signature = Module._check_amop_signature = e.check_amop_signature, _identify_opfamily_groups = Module._identify_opfamily_groups = e.identify_opfamily_groups, _format_type_be = Module._format_type_be = e.format_type_be, _ReleaseCatCacheList = Module._ReleaseCatCacheList = e.ReleaseCatCacheList, _format_type_with_typemod = Module._format_type_with_typemod = e.format_type_with_typemod, _errdetail = Module._errdetail = e.errdetail, _strcmp = Module._strcmp = e.strcmp, _DatumGetEOHP = Module._DatumGetEOHP = e.DatumGetEOHP, _EOH_get_flat_size = Module._EOH_get_flat_size = e.EOH_get_flat_size, _EOH_flatten_into = Module._EOH_flatten_into = e.EOH_flatten_into, _toast_raw_datum_size = Module._toast_raw_datum_size = e.toast_raw_datum_size, _getmissingattr = Module._getmissingattr = e.getmissingattr, _hash_create = Module._hash_create = e.hash_create, _hash_search = Module._hash_search = e.hash_search, _nocachegetattr = Module._nocachegetattr = e.nocachegetattr, _heap_getsysattr = Module._heap_getsysattr = e.heap_getsysattr, _heap_datum_check = Module._heap_datum_check = e.heap_datum_check, _heap_datum_update_type = Module._heap_datum_update_type = e.heap_datum_update_type, _heap_form_tuple = Module._heap_form_tuple = e.heap_form_tuple, _heap_modify_tuple = Module._heap_modify_tuple = e.heap_modify_tuple, _heap_deform_tuple = Module._heap_deform_tuple = e.heap_deform_tuple, _heap_modify_tuple_by_cols = Module._heap_modify_tuple_by_cols = e.heap_modify_tuple_by_cols, _lookup_rowtype_tupdesc = Module._lookup_rowtype_tupdesc = e.lookup_rowtype_tupdesc, _DecrTupleDescRefCount = Module._DecrTupleDescRefCount = e.DecrTupleDescRefCount, _DatumGetHeapTupleHeader = Module._DatumGetHeapTupleHeader = e.DatumGetHeapTupleHeader, _pg_detoast_datum_copy = Module._pg_detoast_datum_copy = e.pg_detoast_datum_copy, _heap_freetuple = Module._heap_freetuple = e.heap_freetuple, _hash_bytes = Module._hash_bytes = e.hash_bytes, _index_form_tuple = Module._index_form_tuple = e.index_form_tuple, _MemoryContextAllocZero = Module._MemoryContextAllocZero = e.MemoryContextAllocZero, _nocache_index_getattr = Module._nocache_index_getattr = e.nocache_index_getattr, _index_deform_tuple = Module._index_deform_tuple = e.index_deform_tuple, _CopyIndexTuple = Module._CopyIndexTuple = e.CopyIndexTuple, _CreateTupleDescTruncatedCopy = Module._CreateTupleDescTruncatedCopy = e.CreateTupleDescTruncatedCopy, _enlargeStringInfo = Module._enlargeStringInfo = e.enlargeStringInfo, _pg_lltoa = Module._pg_lltoa = e.pg_lltoa, _pg_ltoa = Module._pg_ltoa = e.pg_ltoa, _pq_sendbytes = Module._pq_sendbytes = e.pq_sendbytes, _pg_printf = Module._pg_printf = e.pg_printf, _relation_open = Module._relation_open = e.relation_open, _LockRelationOid = Module._LockRelationOid = e.LockRelationOid, _RelationIdGetRelation = Module._RelationIdGetRelation = e.RelationIdGetRelation, _try_relation_open = Module._try_relation_open = e.try_relation_open, _SearchSysCacheExists = Module._SearchSysCacheExists = e.SearchSysCacheExists, _UnlockRelationOid = Module._UnlockRelationOid = e.UnlockRelationOid, _relation_openrv = Module._relation_openrv = e.relation_openrv, _AcceptInvalidationMessages = Module._AcceptInvalidationMessages = e.AcceptInvalidationMessages, _RangeVarGetRelidExtended = Module._RangeVarGetRelidExtended = e.RangeVarGetRelidExtended, _relation_close = Module._relation_close = e.relation_close, _RelationClose = Module._RelationClose = e.RelationClose, _add_reloption_kind = Module._add_reloption_kind = e.add_reloption_kind, _register_reloptions_validator = Module._register_reloptions_validator = e.register_reloptions_validator, _lappend = Module._lappend = e.lappend, _pstrdup = Module._pstrdup = e.pstrdup, _add_int_reloption = Module._add_int_reloption = e.add_int_reloption, _add_real_reloption = Module._add_real_reloption = e.add_real_reloption, _add_enum_reloption = Module._add_enum_reloption = e.add_enum_reloption, _add_string_reloption = Module._add_string_reloption = e.add_string_reloption, _strdup = Module._strdup = e.strdup, _MemoryContextStrdup = Module._MemoryContextStrdup = e.MemoryContextStrdup, _transformRelOptions = Module._transformRelOptions = e.transformRelOptions, _deconstruct_array_builtin = Module._deconstruct_array_builtin = e.deconstruct_array_builtin, _strncmp = Module._strncmp = e.strncmp, _defGetString = Module._defGetString = e.defGetString, _strchr = Module._strchr = e.strchr, _defGetBoolean = Module._defGetBoolean = e.defGetBoolean, _pg_sprintf = Module._pg_sprintf = e.pg_sprintf, _untransformRelOptions = Module._untransformRelOptions = e.untransformRelOptions, _text_to_cstring = Module._text_to_cstring = e.text_to_cstring, _makeString = Module._makeString = e.makeString, _makeDefElem = Module._makeDefElem = e.makeDefElem, ___errno_location = Module.___errno_location = e.__errno_location, _strtoull = Module._strtoull = e.strtoull, _psprintf = Module._psprintf = e.psprintf, _list_make1_impl = Module._list_make1_impl = e.list_make1_impl, _heap_reloptions = Module._heap_reloptions = e.heap_reloptions, _index_reloptions = Module._index_reloptions = e.index_reloptions, _strcpy = Module._strcpy = e.strcpy, _MemoryContextAlloc = Module._MemoryContextAlloc = e.MemoryContextAlloc, _parse_bool = Module._parse_bool = e.parse_bool, _parse_int = Module._parse_int = e.parse_int, _parse_real = Module._parse_real = e.parse_real, _pg_strcasecmp = Module._pg_strcasecmp = e.pg_strcasecmp, _ScanKeyInit = Module._ScanKeyInit = e.ScanKeyInit, _dsm_segment_handle = Module._dsm_segment_handle = e.dsm_segment_handle, _dsm_create = Module._dsm_create = e.dsm_create, _dsm_segment_address = Module._dsm_segment_address = e.dsm_segment_address, _dsa_pin_mapping = Module._dsa_pin_mapping = e.dsa_pin_mapping, _dsm_attach = Module._dsm_attach = e.dsm_attach, _dsm_detach = Module._dsm_detach = e.dsm_detach, _ShmemRequestStructWithOpts = Module._ShmemRequestStructWithOpts = e.ShmemRequestStructWithOpts, _LWLockAcquire = Module._LWLockAcquire = e.LWLockAcquire, _LWLockRelease = Module._LWLockRelease = e.LWLockRelease, _LWLockConditionalAcquire = Module._LWLockConditionalAcquire = e.LWLockConditionalAcquire, _dsa_create_ext = Module._dsa_create_ext = e.dsa_create_ext, _dsa_allocate_extended = Module._dsa_allocate_extended = e.dsa_allocate_extended, _dsa_get_address = Module._dsa_get_address = e.dsa_get_address, _LWLockInitialize = Module._LWLockInitialize = e.LWLockInitialize, _dsa_attach = Module._dsa_attach = e.dsa_attach, _dsa_free = Module._dsa_free = e.dsa_free, _dsa_get_total_size = Module._dsa_get_total_size = e.dsa_get_total_size, _MemoryContextMemAllocated = Module._MemoryContextMemAllocated = e.MemoryContextMemAllocated, _check_stack_depth = Module._check_stack_depth = e.check_stack_depth, _GetCurrentCommandId = Module._GetCurrentCommandId = e.GetCurrentCommandId, _toast_open_indexes = Module._toast_open_indexes = e.toast_open_indexes, _GetNewOidWithIndex = Module._GetNewOidWithIndex = e.GetNewOidWithIndex, _heap_insert = Module._heap_insert = e.heap_insert, _RelationGetIndexList = Module._RelationGetIndexList = e.RelationGetIndexList, _list_free = Module._list_free = e.list_free, _systable_beginscan = Module._systable_beginscan = e.systable_beginscan, _systable_getnext = Module._systable_getnext = e.systable_getnext, _systable_endscan = Module._systable_endscan = e.systable_endscan, _toast_close_indexes = Module._toast_close_indexes = e.toast_close_indexes, _systable_beginscan_ordered = Module._systable_beginscan_ordered = e.systable_beginscan_ordered, _systable_getnext_ordered = Module._systable_getnext_ordered = e.systable_getnext_ordered, _systable_endscan_ordered = Module._systable_endscan_ordered = e.systable_endscan_ordered, _get_toast_snapshot = Module._get_toast_snapshot = e.get_toast_snapshot, _convert_tuples_by_position = Module._convert_tuples_by_position = e.convert_tuples_by_position, _execute_attr_map_tuple = Module._execute_attr_map_tuple = e.execute_attr_map_tuple, _ExecStoreVirtualTuple = Module._ExecStoreVirtualTuple = e.ExecStoreVirtualTuple, _bms_is_member = Module._bms_is_member = e.bms_is_member, _bms_add_member = Module._bms_add_member = e.bms_add_member, _free_conversion_map = Module._free_conversion_map = e.free_conversion_map, _CreateTupleDescCopy = Module._CreateTupleDescCopy = e.CreateTupleDescCopy, _FreeTupleDesc = Module._FreeTupleDesc = e.FreeTupleDesc, _ResourceOwnerEnlarge = Module._ResourceOwnerEnlarge = e.ResourceOwnerEnlarge, _ResourceOwnerRemember = Module._ResourceOwnerRemember = e.ResourceOwnerRemember, _ResourceOwnerForget = Module._ResourceOwnerForget = e.ResourceOwnerForget, _datumIsEqual = Module._datumIsEqual = e.datumIsEqual, _equalRowTypes = Module._equalRowTypes = e.equalRowTypes, _hashRowType = Module._hashRowType = e.hashRowType, _namestrcpy = Module._namestrcpy = e.namestrcpy, _TupleDescInitEntryCollation = Module._TupleDescInitEntryCollation = e.TupleDescInitEntryCollation, _BuildDescFromLists = Module._BuildDescFromLists = e.BuildDescFromLists, _stringToNode = Module._stringToNode = e.stringToNode, _get_typlenbyvalalign = Module._get_typlenbyvalalign = e.get_typlenbyvalalign, _deconstruct_array = Module._deconstruct_array = e.deconstruct_array, _repalloc_huge = Module._repalloc_huge = e.repalloc_huge, _GinDataLeafPageGetItems = Module._GinDataLeafPageGetItems = e.GinDataLeafPageGetItems, _tbm_add_tuples = Module._tbm_add_tuples = e.tbm_add_tuples, _ginPostingListDecode = Module._ginPostingListDecode = e.ginPostingListDecode, _ItemPointerCompare = Module._ItemPointerCompare = e.ItemPointerCompare, _gintuple_get_attrnum = Module._gintuple_get_attrnum = e.gintuple_get_attrnum, _gintuple_get_key = Module._gintuple_get_key = e.gintuple_get_key, _LockPage = Module._LockPage = e.LockPage, _UnlockPage = Module._UnlockPage = e.UnlockPage, _vacuum_delay_point = Module._vacuum_delay_point = e.vacuum_delay_point, _RecordFreeIndexPage = Module._RecordFreeIndexPage = e.RecordFreeIndexPage, _IndexFreeSpaceMapVacuum = Module._IndexFreeSpaceMapVacuum = e.IndexFreeSpaceMapVacuum, _repalloc_mul = Module._repalloc_mul = e.repalloc_mul, _initGinState = Module._initGinState = e.initGinState, _pg_prng_double = Module._pg_prng_double = e.pg_prng_double, _pgstat_progress_update_param = Module._pgstat_progress_update_param = e.pgstat_progress_update_param, _log_newpage_range = Module._log_newpage_range = e.log_newpage_range, _GetFreeIndexPage = Module._GetFreeIndexPage = e.GetFreeIndexPage, _ConditionalLockBuffer = Module._ConditionalLockBuffer = e.ConditionalLockBuffer, _ReadBufferExtended = Module._ReadBufferExtended = e.ReadBufferExtended, _LockBufferForCleanup = Module._LockBufferForCleanup = e.LockBufferForCleanup, _ReadNextFullTransactionId = Module._ReadNextFullTransactionId = e.ReadNextFullTransactionId, _PageIndexMultiDelete = Module._PageIndexMultiDelete = e.PageIndexMultiDelete, _list_delete_first = Module._list_delete_first = e.list_delete_first, _lcons = Module._lcons = e.lcons, _pow = Module._pow = e.pow, _smgrnblocks = Module._smgrnblocks = e.smgrnblocks, _list_free_deep = Module._list_free_deep = e.list_free_deep, _BufFileCreateTemp = Module._BufFileCreateTemp = e.BufFileCreateTemp, _BufFileWrite = Module._BufFileWrite = e.BufFileWrite, _BufFileReadExact = Module._BufFileReadExact = e.BufFileReadExact, _BufFileClose = Module._BufFileClose = e.BufFileClose, _pairingheap_remove_first = Module._pairingheap_remove_first = e.pairingheap_remove_first, _pairingheap_add = Module._pairingheap_add = e.pairingheap_add, _float8_cmp_internal = Module._float8_cmp_internal = e.float8_cmp_internal, _float_overflow_error = Module._float_overflow_error = e.float_overflow_error, _float_underflow_error = Module._float_underflow_error = e.float_underflow_error, _DirectFunctionCall5Coll = Module._DirectFunctionCall5Coll = e.DirectFunctionCall5Coll, _pairingheap_allocate = Module._pairingheap_allocate = e.pairingheap_allocate, _get_func_rettype = Module._get_func_rettype = e.get_func_rettype, _OidFunctionCall1Coll = Module._OidFunctionCall1Coll = e.OidFunctionCall1Coll, _GenerationContextCreate = Module._GenerationContextCreate = e.GenerationContextCreate, _opfamily_can_sort_type = Module._opfamily_can_sort_type = e.opfamily_can_sort_type, _estimate_rel_size = Module._estimate_rel_size = e.estimate_rel_size, __hash_spareindex = Module.__hash_spareindex = e._hash_spareindex, __hash_getbuf = Module.__hash_getbuf = e._hash_getbuf, __hash_relbuf = Module.__hash_relbuf = e._hash_relbuf, __hash_get_indextuple_hashkey = Module.__hash_get_indextuple_hashkey = e._hash_get_indextuple_hashkey, _hashcharextended = Module._hashcharextended = e.hashcharextended, _hashint8 = Module._hashint8 = e.hashint8, _hashint8extended = Module._hashint8extended = e.hashint8extended, _hash_bytes_extended = Module._hash_bytes_extended = e.hash_bytes_extended, _hashfloat8 = Module._hashfloat8 = e.hashfloat8, _hashfloat8extended = Module._hashfloat8extended = e.hashfloat8extended, __hash_ovflblkno_to_bitno = Module.__hash_ovflblkno_to_bitno = e._hash_ovflblkno_to_bitno, __hash_get_totalbuckets = Module.__hash_get_totalbuckets = e._hash_get_totalbuckets, _hash_destroy = Module._hash_destroy = e.hash_destroy, _list_append_unique_oid = Module._list_append_unique_oid = e.list_append_unique_oid, _list_member_oid = Module._list_member_oid = e.list_member_oid, _CommandCounterIncrement = Module._CommandCounterIncrement = e.CommandCounterIncrement, _get_opclass_input_type = Module._get_opclass_input_type = e.get_opclass_input_type, _list_concat_copy = Module._list_concat_copy = e.list_concat_copy, _GetAccessStrategy = Module._GetAccessStrategy = e.GetAccessStrategy, _FreeAccessStrategy = Module._FreeAccessStrategy = e.FreeAccessStrategy, _heap_getnext = Module._heap_getnext = e.heap_getnext, _HeapTupleSatisfiesVisibility = Module._HeapTupleSatisfiesVisibility = e.HeapTupleSatisfiesVisibility, _ExecStoreBufferHeapTuple = Module._ExecStoreBufferHeapTuple = e.ExecStoreBufferHeapTuple, _heap_fetch = Module._heap_fetch = e.heap_fetch, _HeapTupleSatisfiesVacuum = Module._HeapTupleSatisfiesVacuum = e.HeapTupleSatisfiesVacuum, _GetMultiXactIdMembers = Module._GetMultiXactIdMembers = e.GetMultiXactIdMembers, _GetBulkInsertState = Module._GetBulkInsertState = e.GetBulkInsertState, _FreeBulkInsertState = Module._FreeBulkInsertState = e.FreeBulkInsertState, _visibilitymap_clear = Module._visibilitymap_clear = e.visibilitymap_clear, _pgstat_count_heap_insert = Module._pgstat_count_heap_insert = e.pgstat_count_heap_insert, _heap_multi_insert = Module._heap_multi_insert = e.heap_multi_insert, _ExecFetchSlotHeapTuple = Module._ExecFetchSlotHeapTuple = e.ExecFetchSlotHeapTuple, _heap_delete = Module._heap_delete = e.heap_delete, _IsInParallelMode = Module._IsInParallelMode = e.IsInParallelMode, _visibilitymap_pin = Module._visibilitymap_pin = e.visibilitymap_pin, _HeapTupleSatisfiesUpdate = Module._HeapTupleSatisfiesUpdate = e.HeapTupleSatisfiesUpdate, _TransactionIdIsCurrentTransactionId = Module._TransactionIdIsCurrentTransactionId = e.TransactionIdIsCurrentTransactionId, _TransactionIdDidCommit = Module._TransactionIdDidCommit = e.TransactionIdDidCommit, _UnlockTuple = Module._UnlockTuple = e.UnlockTuple, _TransactionIdIsInProgress = Module._TransactionIdIsInProgress = e.TransactionIdIsInProgress, _bms_free = Module._bms_free = e.bms_free, _bms_add_members = Module._bms_add_members = e.bms_add_members, _bms_next_member = Module._bms_next_member = e.bms_next_member, _bms_overlap = Module._bms_overlap = e.bms_overlap, _HeapTupleGetUpdateXid = Module._HeapTupleGetUpdateXid = e.HeapTupleGetUpdateXid, _heap_lock_tuple = Module._heap_lock_tuple = e.heap_lock_tuple, _heap_tuple_needs_eventual_freeze = Module._heap_tuple_needs_eventual_freeze = e.heap_tuple_needs_eventual_freeze, _PrefetchBuffer = Module._PrefetchBuffer = e.PrefetchBuffer, _RelationTruncate = Module._RelationTruncate = e.RelationTruncate, _FlushRelationBuffers = Module._FlushRelationBuffers = e.FlushRelationBuffers, _smgrexists = Module._smgrexists = e.smgrexists, _index_beginscan = Module._index_beginscan = e.index_beginscan, _index_rescan = Module._index_rescan = e.index_rescan, _table_slot_create = Module._table_slot_create = e.table_slot_create, _index_getnext_slot = Module._index_getnext_slot = e.index_getnext_slot, _index_endscan = Module._index_endscan = e.index_endscan, _ExecDropSingleTupleTableSlot = Module._ExecDropSingleTupleTableSlot = e.ExecDropSingleTupleTableSlot, _CreateExecutorState = Module._CreateExecutorState = e.CreateExecutorState, _MakePerTupleExprContext = Module._MakePerTupleExprContext = e.MakePerTupleExprContext, _ExecPrepareQual = Module._ExecPrepareQual = e.ExecPrepareQual, _GetOldestNonRemovableTransactionId = Module._GetOldestNonRemovableTransactionId = e.GetOldestNonRemovableTransactionId, _FormIndexDatum = Module._FormIndexDatum = e.FormIndexDatum, _FreeExecutorState = Module._FreeExecutorState = e.FreeExecutorState, _MakeSingleTupleTableSlot = Module._MakeSingleTupleTableSlot = e.MakeSingleTupleTableSlot, _tuplesort_getdatum = Module._tuplesort_getdatum = e.tuplesort_getdatum, _ExecStoreHeapTuple = Module._ExecStoreHeapTuple = e.ExecStoreHeapTuple, _XidInMVCCSnapshot = Module._XidInMVCCSnapshot = e.XidInMVCCSnapshot, _bsearch = Module._bsearch = e.bsearch, _XLogRecGetBlockTagExtended = Module._XLogRecGetBlockTagExtended = e.XLogRecGetBlockTagExtended, _visibilitymap_get_status = Module._visibilitymap_get_status = e.visibilitymap_get_status, _set_errcontext_domain = Module._set_errcontext_domain = e.set_errcontext_domain, _errcontext_msg = Module._errcontext_msg = e.errcontext_msg, _hash_seq_init = Module._hash_seq_init = e.hash_seq_init, _hash_seq_search = Module._hash_seq_search = e.hash_seq_search, _errcode_for_file_access = Module._errcode_for_file_access = e.errcode_for_file_access, _pg_snprintf = Module._pg_snprintf = e.pg_snprintf, _OpenTransientFile = Module._OpenTransientFile = e.OpenTransientFile, _ftruncate = Module._ftruncate = e.ftruncate, _pwrite = Module._pwrite = e.pwrite, _CloseTransientFile = Module._CloseTransientFile = e.CloseTransientFile, _sscanf = Module._sscanf = e.sscanf, _unlink = Module._unlink = e.unlink, _fsync_fname = Module._fsync_fname = e.fsync_fname, _GetCurrentTimestamp = Module._GetCurrentTimestamp = e.GetCurrentTimestamp, _get_database_name = Module._get_database_name = e.get_database_name, _get_namespace_name = Module._get_namespace_name = e.get_namespace_name, _visibilitymap_count = Module._visibilitymap_count = e.visibilitymap_count, _pg_prng_uint32 = Module._pg_prng_uint32 = e.pg_prng_uint32, _GetRecordedFreeSpace = Module._GetRecordedFreeSpace = e.GetRecordedFreeSpace, _vac_estimate_reltuples = Module._vac_estimate_reltuples = e.vac_estimate_reltuples, _WaitLatch = Module._WaitLatch = e.WaitLatch, _ResetLatch = Module._ResetLatch = e.ResetLatch, _clock_gettime = Module._clock_gettime = e.clock_gettime, _WalUsageAccumDiff = Module._WalUsageAccumDiff = e.WalUsageAccumDiff, _BufferUsageAccumDiff = Module._BufferUsageAccumDiff = e.BufferUsageAccumDiff, _appendStringInfoString = Module._appendStringInfoString = e.appendStringInfoString, _visibilitymap_prepare_truncate = Module._visibilitymap_prepare_truncate = e.visibilitymap_prepare_truncate, _GetIndexAmRoutine = Module._GetIndexAmRoutine = e.GetIndexAmRoutine, _check_enable_rls = Module._check_enable_rls = e.check_enable_rls, _pg_class_aclcheck = Module._pg_class_aclcheck = e.pg_class_aclcheck, _pg_attribute_aclcheck = Module._pg_attribute_aclcheck = e.pg_attribute_aclcheck, _try_index_open = Module._try_index_open = e.try_index_open, _btboolcmp = Module._btboolcmp = e.btboolcmp, _btint2cmp = Module._btint2cmp = e.btint2cmp, _btint4cmp = Module._btint4cmp = e.btint4cmp, _btint8cmp = Module._btint8cmp = e.btint8cmp, _btint48cmp = Module._btint48cmp = e.btint48cmp, _btint84cmp = Module._btint84cmp = e.btint84cmp, _btint24cmp = Module._btint24cmp = e.btint24cmp, _btint42cmp = Module._btint42cmp = e.btint42cmp, _btint28cmp = Module._btint28cmp = e.btint28cmp, _btint82cmp = Module._btint82cmp = e.btint82cmp, _btoidcmp = Module._btoidcmp = e.btoidcmp, _btcharcmp = Module._btcharcmp = e.btcharcmp, __bt_form_posting = Module.__bt_form_posting = e._bt_form_posting, __bt_mkscankey = Module.__bt_mkscankey = e._bt_mkscankey, __bt_checkpage = Module.__bt_checkpage = e._bt_checkpage, __bt_compare = Module.__bt_compare = e._bt_compare, __bt_relbuf = Module.__bt_relbuf = e._bt_relbuf, __bt_search = Module.__bt_search = e._bt_search, __bt_binsrch_insert = Module.__bt_binsrch_insert = e._bt_binsrch_insert, __bt_metaversion = Module.__bt_metaversion = e._bt_metaversion, _get_opfamily_member = Module._get_opfamily_member = e.get_opfamily_member, _OidFunctionCall2Coll = Module._OidFunctionCall2Coll = e.OidFunctionCall2Coll, __bt_allequalimage = Module.__bt_allequalimage = e._bt_allequalimage, ___wasm_setjmp_test = Module.___wasm_setjmp_test = e.__wasm_setjmp_test, _before_shmem_exit = Module._before_shmem_exit = e.before_shmem_exit, ___wasm_setjmp = Module.___wasm_setjmp = e.__wasm_setjmp, _cancel_before_shmem_exit = Module._cancel_before_shmem_exit = e.cancel_before_shmem_exit, _pg_re_throw = Module._pg_re_throw = e.pg_re_throw, _emscripten_longjmp = Module._emscripten_longjmp = e.emscripten_longjmp, _ConditionVariableBroadcast = Module._ConditionVariableBroadcast = e.ConditionVariableBroadcast, _time = Module._time = e.time, _datum_image_eq = Module._datum_image_eq = e.datum_image_eq, __bt_check_natts = Module.__bt_check_natts = e._bt_check_natts, _strlcpy = Module._strlcpy = e.strlcpy, _strncpy = Module._strncpy = e.strncpy, _timestamptz_to_str = Module._timestamptz_to_str = e.timestamptz_to_str, _XLogRecGetBlockRefInfo = Module._XLogRecGetBlockRefInfo = e.XLogRecGetBlockRefInfo, _hypot = Module._hypot = e.hypot, _varstr_cmp = Module._varstr_cmp = e.varstr_cmp, _get_atttype = Module._get_atttype = e.get_atttype, _getBaseType = Module._getBaseType = e.getBaseType, _exprType = Module._exprType = e.exprType, _GetActiveSnapshot = Module._GetActiveSnapshot = e.GetActiveSnapshot, _errdetail_relkind_not_supported = Module._errdetail_relkind_not_supported = e.errdetail_relkind_not_supported, _table_slot_callbacks = Module._table_slot_callbacks = e.table_slot_callbacks, _clamp_row_est = Module._clamp_row_est = e.clamp_row_est, _pre_format_elog_string = Module._pre_format_elog_string = e.pre_format_elog_string, _format_elog_string = Module._format_elog_string = e.format_elog_string, _IsTransactionState = Module._IsTransactionState = e.IsTransactionState, _estimate_expression_value = Module._estimate_expression_value = e.estimate_expression_value, _GetTsmRoutine = Module._GetTsmRoutine = e.GetTsmRoutine, _SetConfigOption = Module._SetConfigOption = e.SetConfigOption, _XLogFlush = Module._XLogFlush = e.XLogFlush, _get_call_result_type = Module._get_call_result_type = e.get_call_result_type, _HeapTupleHeaderGetDatum = Module._HeapTupleHeaderGetDatum = e.HeapTupleHeaderGetDatum, _GenericXLogStart = Module._GenericXLogStart = e.GenericXLogStart, _GenericXLogRegisterBuffer = Module._GenericXLogRegisterBuffer = e.GenericXLogRegisterBuffer, _GenericXLogFinish = Module._GenericXLogFinish = e.GenericXLogFinish, _GenericXLogAbort = Module._GenericXLogAbort = e.GenericXLogAbort, _errmsg_plural = Module._errmsg_plural = e.errmsg_plural, _ReadNextMultiXactId = Module._ReadNextMultiXactId = e.ReadNextMultiXactId, _ReadMultiXactIdRange = Module._ReadMultiXactIdRange = e.ReadMultiXactIdRange, _GetCurrentSubTransactionId = Module._GetCurrentSubTransactionId = e.GetCurrentSubTransactionId, _GetSessionUserId = Module._GetSessionUserId = e.GetSessionUserId, _WaitForBackgroundWorkerShutdown = Module._WaitForBackgroundWorkerShutdown = e.WaitForBackgroundWorkerShutdown, _RegisterDynamicBackgroundWorker = Module._RegisterDynamicBackgroundWorker = e.RegisterDynamicBackgroundWorker, _appendBinaryStringInfo = Module._appendBinaryStringInfo = e.appendBinaryStringInfo, _pq_getmsgbyte = Module._pq_getmsgbyte = e.pq_getmsgbyte, _ThrowErrorData = Module._ThrowErrorData = e.ThrowErrorData, _pq_getmsgint = Module._pq_getmsgint = e.pq_getmsgint, _pq_getmsgint64 = Module._pq_getmsgint64 = e.pq_getmsgint64, _BackgroundWorkerUnblockSignals = Module._BackgroundWorkerUnblockSignals = e.BackgroundWorkerUnblockSignals, _load_external_function = Module._load_external_function = e.load_external_function, _BackgroundWorkerInitializeConnectionByOid = Module._BackgroundWorkerInitializeConnectionByOid = e.BackgroundWorkerInitializeConnectionByOid, _GetDatabaseEncoding = Module._GetDatabaseEncoding = e.GetDatabaseEncoding, _StartTransactionCommand = Module._StartTransactionCommand = e.StartTransactionCommand, _CommitTransactionCommand = Module._CommitTransactionCommand = e.CommitTransactionCommand, _PushActiveSnapshot = Module._PushActiveSnapshot = e.PushActiveSnapshot, _PopActiveSnapshot = Module._PopActiveSnapshot = e.PopActiveSnapshot, _RmgrNotFound = Module._RmgrNotFound = e.RmgrNotFound, _InitMaterializedSRF = Module._InitMaterializedSRF = e.InitMaterializedSRF, _tuplestore_putvalues = Module._tuplestore_putvalues = e.tuplestore_putvalues, _LWLockNewTrancheId = Module._LWLockNewTrancheId = e.LWLockNewTrancheId, _pread = Module._pread = e.pread, _lseek = Module._lseek = e.lseek, _strspn = Module._strspn = e.strspn, _strtoll = Module._strtoll = e.strtoll, _AllocateFile = Module._AllocateFile = e.AllocateFile, _fgets = Module._fgets = e.fgets, _ferror = Module._ferror = e.ferror, _FreeFile = Module._FreeFile = e.FreeFile, _getpid = Module._getpid = e.getpid, _read = Module._read = e.read, _write = Module._write = e.write, _durable_rename = Module._durable_rename = e.durable_rename, _init_MultiFuncCall = Module._init_MultiFuncCall = e.init_MultiFuncCall, _BlessTupleDesc = Module._BlessTupleDesc = e.BlessTupleDesc, _per_MultiFuncCall = Module._per_MultiFuncCall = e.per_MultiFuncCall, _end_MultiFuncCall = Module._end_MultiFuncCall = e.end_MultiFuncCall, _fstat = Module._fstat = e.fstat, _superuser_arg = Module._superuser_arg = e.superuser_arg, _wal_segment_close = Module._wal_segment_close = e.wal_segment_close, _wal_segment_open = Module._wal_segment_open = e.wal_segment_open, _XLogReaderAllocate = Module._XLogReaderAllocate = e.XLogReaderAllocate, _XLogReadRecord = Module._XLogReadRecord = e.XLogReadRecord, _XLogReaderFree = Module._XLogReaderFree = e.XLogReaderFree, _rename = Module._rename = e.rename, _access = Module._access = e.access, _IsAbortedTransactionBlockState = Module._IsAbortedTransactionBlockState = e.IsAbortedTransactionBlockState, _GetTopFullTransactionId = Module._GetTopFullTransactionId = e.GetTopFullTransactionId, _GetCurrentFullTransactionId = Module._GetCurrentFullTransactionId = e.GetCurrentFullTransactionId, _GetCurrentTransactionNestLevel = Module._GetCurrentTransactionNestLevel = e.GetCurrentTransactionNestLevel, _GetTopReadOnlyTransactionNestLevel = Module._GetTopReadOnlyTransactionNestLevel = e.GetTopReadOnlyTransactionNestLevel, _ResourceOwnerCreate = Module._ResourceOwnerCreate = e.ResourceOwnerCreate, _message_level_is_interesting = Module._message_level_is_interesting = e.message_level_is_interesting, _AbortCurrentTransaction = Module._AbortCurrentTransaction = e.AbortCurrentTransaction, _PreventInTransactionBlock = Module._PreventInTransactionBlock = e.PreventInTransactionBlock, _IsTransactionBlock = Module._IsTransactionBlock = e.IsTransactionBlock, _RegisterXactCallback = Module._RegisterXactCallback = e.RegisterXactCallback, _UnregisterXactCallback = Module._UnregisterXactCallback = e.UnregisterXactCallback, _RegisterSubXactCallback = Module._RegisterSubXactCallback = e.RegisterSubXactCallback, _BeginInternalSubTransaction = Module._BeginInternalSubTransaction = e.BeginInternalSubTransaction, _ReleaseCurrentSubTransaction = Module._ReleaseCurrentSubTransaction = e.ReleaseCurrentSubTransaction, _ResourceOwnerDelete = Module._ResourceOwnerDelete = e.ResourceOwnerDelete, _RollbackAndReleaseCurrentSubTransaction = Module._RollbackAndReleaseCurrentSubTransaction = e.RollbackAndReleaseCurrentSubTransaction, _pg_usleep = Module._pg_usleep = e.pg_usleep, _close = Module._close = e.close, _ReleaseExternalFD = Module._ReleaseExternalFD = e.ReleaseExternalFD, _GetDefaultCharSignedness = Module._GetDefaultCharSignedness = e.GetDefaultCharSignedness, _SplitIdentifierString = Module._SplitIdentifierString = e.SplitIdentifierString, _guc_malloc = Module._guc_malloc = e.guc_malloc, _find_option = Module._find_option = e.find_option, _gettimeofday = Module._gettimeofday = e.gettimeofday, _pg_strong_random = Module._pg_strong_random = e.pg_strong_random, _stat = Module._stat = e.stat, _GetFlushRecPtr = Module._GetFlushRecPtr = e.GetFlushRecPtr, _GetXLogReplayRecPtr = Module._GetXLogReplayRecPtr = e.GetXLogReplayRecPtr, _TimestampDifferenceMilliseconds = Module._TimestampDifferenceMilliseconds = e.TimestampDifferenceMilliseconds, _strtoul = Module._strtoul = e.strtoul, _readlink = Module._readlink = e.readlink, _pg_fprintf = Module._pg_fprintf = e.pg_fprintf, _fflush = Module._fflush = e.fflush, _pgl_system = Module._pgl_system = e.pgl_system, _wait_result_to_str = Module._wait_result_to_str = e.wait_result_to_str, _replace_percent_placeholders = Module._replace_percent_placeholders = e.replace_percent_placeholders, _makeStringInfo = Module._makeStringInfo = e.makeStringInfo, _numeric_in = Module._numeric_in = e.numeric_in, _DirectFunctionCall3Coll = Module._DirectFunctionCall3Coll = e.DirectFunctionCall3Coll, _has_privs_of_role = Module._has_privs_of_role = e.has_privs_of_role, _palloc_extended = Module._palloc_extended = e.palloc_extended, _pg_vsnprintf = Module._pg_vsnprintf = e.pg_vsnprintf, _XLogFindNextRecord = Module._XLogFindNextRecord = e.XLogFindNextRecord, _RestoreBlockImage = Module._RestoreBlockImage = e.RestoreBlockImage, _timestamptz_in = Module._timestamptz_in = e.timestamptz_in, _fscanf = Module._fscanf = e.fscanf, _symlink = Module._symlink = e.symlink, _ConditionVariableTimedSleep = Module._ConditionVariableTimedSleep = e.ConditionVariableTimedSleep, _GUC_check_errcode = Module._GUC_check_errcode = e.GUC_check_errcode, _ParseDateTime = Module._ParseDateTime = e.ParseDateTime, _DecodeDateTime = Module._DecodeDateTime = e.DecodeDateTime, _tm2timestamp = Module._tm2timestamp = e.tm2timestamp, _XLogRecStoreStats = Module._XLogRecStoreStats = e.XLogRecStoreStats, _hash_get_num_entries = Module._hash_get_num_entries = e.hash_get_num_entries, _read_local_xlog_page_no_wait = Module._read_local_xlog_page_no_wait = e.read_local_xlog_page_no_wait, _pairingheap_first = Module._pairingheap_first = e.pairingheap_first, _on_shmem_exit = Module._on_shmem_exit = e.on_shmem_exit, _escape_json_with_len = Module._escape_json_with_len = e.escape_json_with_len, _BufFileSeek = Module._BufFileSeek = e.BufFileSeek, _list_sort = Module._list_sort = e.list_sort, _lstat = Module._lstat = e.lstat, _pgl_geteuid = Module._pgl_geteuid = e.pgl_geteuid, _getegid = Module._getegid = e.getegid, _pg_checksum_page = Module._pg_checksum_page = e.pg_checksum_page, _CreateDestReceiver = Module._CreateDestReceiver = e.CreateDestReceiver, _bbsink_forward_end_archive = Module._bbsink_forward_end_archive = e.bbsink_forward_end_archive, _bbsink_forward_begin_manifest = Module._bbsink_forward_begin_manifest = e.bbsink_forward_begin_manifest, _bbsink_forward_end_manifest = Module._bbsink_forward_end_manifest = e.bbsink_forward_end_manifest, _bbsink_forward_end_backup = Module._bbsink_forward_end_backup = e.bbsink_forward_end_backup, _MemoryContextAllocExtended = Module._MemoryContextAllocExtended = e.MemoryContextAllocExtended, _appendStringInfoVA = Module._appendStringInfoVA = e.appendStringInfoVA, _list_concat = Module._list_concat = e.list_concat, _strrchr = Module._strrchr = e.strrchr, _bbsink_forward_begin_backup = Module._bbsink_forward_begin_backup = e.bbsink_forward_begin_backup, _bbsink_forward_archive_contents = Module._bbsink_forward_archive_contents = e.bbsink_forward_archive_contents, _bbsink_forward_cleanup = Module._bbsink_forward_cleanup = e.bbsink_forward_cleanup, _bbsink_forward_begin_archive = Module._bbsink_forward_begin_archive = e.bbsink_forward_begin_archive, _bbsink_forward_manifest_contents = Module._bbsink_forward_manifest_contents = e.bbsink_forward_manifest_contents, _BaseBackupAddTarget = Module._BaseBackupAddTarget = e.BaseBackupAddTarget, _list_copy = Module._list_copy = e.list_copy, _tuplestore_puttuple = Module._tuplestore_puttuple = e.tuplestore_puttuple, _isatty = Module._isatty = e.isatty, _makeRangeVar = Module._makeRangeVar = e.makeRangeVar, _DefineIndex = Module._DefineIndex = e.DefineIndex, _getc = Module._getc = e.getc, _fread = Module._fread = e.fread, _clearerr = Module._clearerr = e.clearerr, _pqsignal_be = Module._pqsignal_be = e.pqsignal_be, _OidInputFunctionCall = Module._OidInputFunctionCall = e.OidInputFunctionCall, _makeConst = Module._makeConst = e.makeConst, _nodeToString = Module._nodeToString = e.nodeToString, _copyObjectImpl = Module._copyObjectImpl = e.copyObjectImpl, _lappend_oid = Module._lappend_oid = e.lappend_oid, _get_object_address = Module._get_object_address = e.get_object_address, _makeTypeNameFromNameList = Module._makeTypeNameFromNameList = e.makeTypeNameFromNameList, _get_rolespec_oid = Module._get_rolespec_oid = e.get_rolespec_oid, _SearchSysCacheLocked1 = Module._SearchSysCacheLocked1 = e.SearchSysCacheLocked1, _SearchSysCache2 = Module._SearchSysCache2 = e.SearchSysCache2, _SysCacheGetAttr = Module._SysCacheGetAttr = e.SysCacheGetAttr, _CatalogTupleUpdate = Module._CatalogTupleUpdate = e.CatalogTupleUpdate, _get_attnum = Module._get_attnum = e.get_attnum, _get_rel_name = Module._get_rel_name = e.get_rel_name, _CatalogTupleDelete = Module._CatalogTupleDelete = e.CatalogTupleDelete, _get_namespace_oid = Module._get_namespace_oid = e.get_namespace_oid, _SearchSysCache3 = Module._SearchSysCache3 = e.SearchSysCache3, _performDeletion = Module._performDeletion = e.performDeletion, _CatalogTupleInsert = Module._CatalogTupleInsert = e.CatalogTupleInsert, _recordDependencyOn = Module._recordDependencyOn = e.recordDependencyOn, _RunObjectPostAlterHook = Module._RunObjectPostAlterHook = e.RunObjectPostAlterHook, _aclcheck_error_col = Module._aclcheck_error_col = e.aclcheck_error_col, _get_element_type = Module._get_element_type = e.get_element_type, _object_aclcheck = Module._object_aclcheck = e.object_aclcheck, _isTempNamespace = Module._isTempNamespace = e.isTempNamespace, _pg_attribute_aclcheck_all = Module._pg_attribute_aclcheck_all = e.pg_attribute_aclcheck_all, _IsToastNamespace = Module._IsToastNamespace = e.IsToastNamespace, _IsCatalogNamespace = Module._IsCatalogNamespace = e.IsCatalogNamespace, _superuser = Module._superuser = e.superuser, _SearchSysCacheAttName = Module._SearchSysCacheAttName = e.SearchSysCacheAttName, _LockDatabaseObject = Module._LockDatabaseObject = e.LockDatabaseObject, _new_object_addresses = Module._new_object_addresses = e.new_object_addresses, _UnlockDatabaseObject = Module._UnlockDatabaseObject = e.UnlockDatabaseObject, _free_object_addresses = Module._free_object_addresses = e.free_object_addresses, _performMultipleDeletions = Module._performMultipleDeletions = e.performMultipleDeletions, _recordDependencyOnExpr = Module._recordDependencyOnExpr = e.recordDependencyOnExpr, _get_typ_typrelid = Module._get_typ_typrelid = e.get_typ_typrelid, _query_tree_walker_impl = Module._query_tree_walker_impl = e.query_tree_walker_impl, _expression_tree_walker_impl = Module._expression_tree_walker_impl = e.expression_tree_walker_impl, _add_exact_object_address = Module._add_exact_object_address = e.add_exact_object_address, _isAnyTempNamespace = Module._isAnyTempNamespace = e.isAnyTempNamespace, _get_rel_relkind = Module._get_rel_relkind = e.get_rel_relkind, _SystemAttributeDefinition = Module._SystemAttributeDefinition = e.SystemAttributeDefinition, _get_typtype = Module._get_typtype = e.get_typtype, _list_delete_last = Module._list_delete_last = e.list_delete_last, _type_is_collatable = Module._type_is_collatable = e.type_is_collatable, _CatalogOpenIndexes = Module._CatalogOpenIndexes = e.CatalogOpenIndexes, _CatalogCloseIndexes = Module._CatalogCloseIndexes = e.CatalogCloseIndexes, _get_relname_relid = Module._get_relname_relid = e.get_relname_relid, _GetSysCacheOid = Module._GetSysCacheOid = e.GetSysCacheOid, _SearchSysCacheCopy = Module._SearchSysCacheCopy = e.SearchSysCacheCopy, _CheckTableNotInUse = Module._CheckTableNotInUse = e.CheckTableNotInUse, _RelationForgetRelation = Module._RelationForgetRelation = e.RelationForgetRelation, _CacheInvalidateRelcacheByRelid = Module._CacheInvalidateRelcacheByRelid = e.CacheInvalidateRelcacheByRelid, _construct_array = Module._construct_array = e.construct_array, _make_parsestate = Module._make_parsestate = e.make_parsestate, _addRangeTableEntryForRelation = Module._addRangeTableEntryForRelation = e.addRangeTableEntryForRelation, _addNSItemToQuery = Module._addNSItemToQuery = e.addNSItemToQuery, _transformExpr = Module._transformExpr = e.transformExpr, _coerce_to_boolean = Module._coerce_to_boolean = e.coerce_to_boolean, _assign_expr_collations = Module._assign_expr_collations = e.assign_expr_collations, _pull_var_clause = Module._pull_var_clause = e.pull_var_clause, _get_attname = Module._get_attname = e.get_attname, _equal = Module._equal = e.equal, _coerce_to_target_type = Module._coerce_to_target_type = e.coerce_to_target_type, _list_delete_nth_cell = Module._list_delete_nth_cell = e.list_delete_nth_cell, _lappend_int = Module._lappend_int = e.lappend_int, _CatalogTupleInsertWithInfo = Module._CatalogTupleInsertWithInfo = e.CatalogTupleInsertWithInfo, _heap_truncate_find_FKs = Module._heap_truncate_find_FKs = e.heap_truncate_find_FKs, _list_oid_cmp = Module._list_oid_cmp = e.list_oid_cmp, _buildint2vector = Module._buildint2vector = e.buildint2vector, _buildoidvector = Module._buildoidvector = e.buildoidvector, _parser_errposition = Module._parser_errposition = e.parser_errposition, _check_functions_in_node = Module._check_functions_in_node = e.check_functions_in_node, _exprLocation = Module._exprLocation = e.exprLocation, _exprTypmod = Module._exprTypmod = e.exprTypmod, _get_base_element_type = Module._get_base_element_type = e.get_base_element_type, _make_ands_explicit = Module._make_ands_explicit = e.make_ands_explicit, _SystemFuncName = Module._SystemFuncName = e.SystemFuncName, _CreateTrigger = Module._CreateTrigger = e.CreateTrigger, _plan_create_index_workers = Module._plan_create_index_workers = e.plan_create_index_workers, _GetLatestSnapshot = Module._GetLatestSnapshot = e.GetLatestSnapshot, _make_ands_implicit = Module._make_ands_implicit = e.make_ands_implicit, _RelationGetIndexPredicate = Module._RelationGetIndexPredicate = e.RelationGetIndexPredicate, _get_rel_relispartition = Module._get_rel_relispartition = e.get_rel_relispartition, _get_partition_ancestors = Module._get_partition_ancestors = e.get_partition_ancestors, _tuplesort_begin_datum = Module._tuplesort_begin_datum = e.tuplesort_begin_datum, _tuplesort_putdatum = Module._tuplesort_putdatum = e.tuplesort_putdatum, _list_delete_oid = Module._list_delete_oid = e.list_delete_oid, _get_rel_namespace = Module._get_rel_namespace = e.get_rel_namespace, _ExecOpenIndices = Module._ExecOpenIndices = e.ExecOpenIndices, _ExecCloseIndices = Module._ExecCloseIndices = e.ExecCloseIndices, _CatalogTupleUpdateWithInfo = Module._CatalogTupleUpdateWithInfo = e.CatalogTupleUpdateWithInfo, _ConditionalLockRelationOid = Module._ConditionalLockRelationOid = e.ConditionalLockRelationOid, _RelnameGetRelid = Module._RelnameGetRelid = e.RelnameGetRelid, _get_relkind_objtype = Module._get_relkind_objtype = e.get_relkind_objtype, _RelationIsVisible = Module._RelationIsVisible = e.RelationIsVisible, _TypenameGetTypid = Module._TypenameGetTypid = e.TypenameGetTypid, _FuncnameGetCandidates = Module._FuncnameGetCandidates = e.FuncnameGetCandidates, _DeconstructQualifiedName = Module._DeconstructQualifiedName = e.DeconstructQualifiedName, _get_func_arg_info = Module._get_func_arg_info = e.get_func_arg_info, _NameListToString = Module._NameListToString = e.NameListToString, _OpernameGetOprid = Module._OpernameGetOprid = e.OpernameGetOprid, _OpclassnameGetOpcid = Module._OpclassnameGetOpcid = e.OpclassnameGetOpcid, _OpclassIsVisible = Module._OpclassIsVisible = e.OpclassIsVisible, _get_ts_config_oid = Module._get_ts_config_oid = e.get_ts_config_oid, _makeRangeVarFromNameList = Module._makeRangeVarFromNameList = e.makeRangeVarFromNameList, _quote_identifier = Module._quote_identifier = e.quote_identifier, _atoi = Module._atoi = e.atoi, _GetSearchPathMatcher = Module._GetSearchPathMatcher = e.GetSearchPathMatcher, _SearchPathMatchesCurrentEnvironment = Module._SearchPathMatchesCurrentEnvironment = e.SearchPathMatchesCurrentEnvironment, _get_collation_oid = Module._get_collation_oid = e.get_collation_oid, _GetDatabaseEncodingName = Module._GetDatabaseEncodingName = e.GetDatabaseEncodingName, _CacheRegisterSyscacheCallback = Module._CacheRegisterSyscacheCallback = e.CacheRegisterSyscacheCallback, _fetch_search_path = Module._fetch_search_path = e.fetch_search_path, _list_copy_head = Module._list_copy_head = e.list_copy_head, _get_extension_oid = Module._get_extension_oid = e.get_extension_oid, _get_tablespace_oid = Module._get_tablespace_oid = e.get_tablespace_oid, _get_role_oid = Module._get_role_oid = e.get_role_oid, _get_language_oid = Module._get_language_oid = e.get_language_oid, _get_am_oid = Module._get_am_oid = e.get_am_oid, _get_index_am_oid = Module._get_index_am_oid = e.get_index_am_oid, _GetForeignServerByName = Module._GetForeignServerByName = e.GetForeignServerByName, _typeStringToTypeName = Module._typeStringToTypeName = e.typeStringToTypeName, _makeFloat = Module._makeFloat = e.makeFloat, _list_make2_impl = Module._list_make2_impl = e.list_make2_impl, _check_object_ownership = Module._check_object_ownership = e.check_object_ownership, _GetUserNameFromId = Module._GetUserNameFromId = e.GetUserNameFromId, _format_type_extended = Module._format_type_extended = e.format_type_extended, _quote_qualified_identifier = Module._quote_qualified_identifier = e.quote_qualified_identifier, _get_tablespace_name = Module._get_tablespace_name = e.get_tablespace_name, _GetForeignServerExtended = Module._GetForeignServerExtended = e.GetForeignServerExtended, _GetForeignServer = Module._GetForeignServer = e.GetForeignServer, _get_extension_name = Module._get_extension_name = e.get_extension_name, _construct_empty_array = Module._construct_empty_array = e.construct_empty_array, _format_type_be_qualified = Module._format_type_be_qualified = e.format_type_be_qualified, _get_namespace_name_or_temp = Module._get_namespace_name_or_temp = e.get_namespace_name_or_temp, _list_make3_impl = Module._list_make3_impl = e.list_make3_impl, _get_am_name = Module._get_am_name = e.get_am_name, _construct_md_array = Module._construct_md_array = e.construct_md_array, _pull_varattnos = Module._pull_varattnos = e.pull_varattnos, _makeBoolExpr = Module._makeBoolExpr = e.makeBoolExpr, _eval_const_expressions = Module._eval_const_expressions = e.eval_const_expressions, _get_func_name = Module._get_func_name = e.get_func_name, _construct_array_builtin = Module._construct_array_builtin = e.construct_array_builtin, _makeObjectName = Module._makeObjectName = e.makeObjectName, _get_primary_key_attnos = Module._get_primary_key_attnos = e.get_primary_key_attnos, _check_functional_grouping = Module._check_functional_grouping = e.check_functional_grouping, _bms_is_subset = Module._bms_is_subset = e.bms_is_subset, _ProcessGUCArray = Module._ProcessGUCArray = e.ProcessGUCArray, _LockHeldByMe = Module._LockHeldByMe = e.LockHeldByMe, _CheckRelationOidLockedByMe = Module._CheckRelationOidLockedByMe = e.CheckRelationOidLockedByMe, _getExtensionOfObject = Module._getExtensionOfObject = e.getExtensionOfObject, _deleteDependencyRecordsFor = Module._deleteDependencyRecordsFor = e.deleteDependencyRecordsFor, _find_inheritance_children = Module._find_inheritance_children = e.find_inheritance_children, _ActiveSnapshotSet = Module._ActiveSnapshotSet = e.ActiveSnapshotSet, _find_all_inheritors = Module._find_all_inheritors = e.find_all_inheritors, _has_superclass = Module._has_superclass = e.has_superclass, _get_opname = Module._get_opname = e.get_opname, _strstr = Module._strstr = e.strstr, _memchr = Module._memchr = e.memchr, _build_function_result_tupdesc_t = Module._build_function_result_tupdesc_t = e.build_function_result_tupdesc_t, _CheckFunctionValidatorAccess = Module._CheckFunctionValidatorAccess = e.CheckFunctionValidatorAccess, _AcquireRewriteLocks = Module._AcquireRewriteLocks = e.AcquireRewriteLocks, _pg_parse_query = Module._pg_parse_query = e.pg_parse_query, _get_func_result_type = Module._get_func_result_type = e.get_func_result_type, _function_parse_error_transpose = Module._function_parse_error_transpose = e.function_parse_error_transpose, _geterrposition = Module._geterrposition = e.geterrposition, _getinternalerrposition = Module._getinternalerrposition = e.getinternalerrposition, _pg_mblen_cstr = Module._pg_mblen_cstr = e.pg_mblen_cstr, _pg_mbstrlen_with_len = Module._pg_mbstrlen_with_len = e.pg_mbstrlen_with_len, _errposition = Module._errposition = e.errposition, _internalerrposition = Module._internalerrposition = e.internalerrposition, _internalerrquery = Module._internalerrquery = e.internalerrquery, _bms_num_members = Module._bms_num_members = e.bms_num_members, _list_concat_unique_oid = Module._list_concat_unique_oid = e.list_concat_unique_oid, _ATExecChangeOwner = Module._ATExecChangeOwner = e.ATExecChangeOwner, _quote_literal_cstr = Module._quote_literal_cstr = e.quote_literal_cstr, _get_array_type = Module._get_array_type = e.get_array_type, _pnstrdup = Module._pnstrdup = e.pnstrdup, _pg_mbcliplen = Module._pg_mbcliplen = e.pg_mbcliplen, _smgrtruncate = Module._smgrtruncate = e.smgrtruncate, _smgrreadv = Module._smgrreadv = e.smgrreadv, _NewRelationCreateToastTable = Module._NewRelationCreateToastTable = e.NewRelationCreateToastTable, _parse_analyze_fixedparams = Module._parse_analyze_fixedparams = e.parse_analyze_fixedparams, _transformStmt = Module._transformStmt = e.transformStmt, _free_parsestate = Module._free_parsestate = e.free_parsestate, _makeFromExpr = Module._makeFromExpr = e.makeFromExpr, _assign_query_collations = Module._assign_query_collations = e.assign_query_collations, _makeTargetEntry = Module._makeTargetEntry = e.makeTargetEntry, _ParseFuncOrColumn = Module._ParseFuncOrColumn = e.ParseFuncOrColumn, _select_common_type = Module._select_common_type = e.select_common_type, _coerce_to_common_type = Module._coerce_to_common_type = e.coerce_to_common_type, _select_common_collation = Module._select_common_collation = e.select_common_collation, _contain_vars_of_level = Module._contain_vars_of_level = e.contain_vars_of_level, _expandNSItemAttrs = Module._expandNSItemAttrs = e.expandNSItemAttrs, _transformSortClause = Module._transformSortClause = e.transformSortClause, _addRangeTableEntryForSubquery = Module._addRangeTableEntryForSubquery = e.addRangeTableEntryForSubquery, _assign_list_collations = Module._assign_list_collations = e.assign_list_collations, _expandNSItemVars = Module._expandNSItemVars = e.expandNSItemVars, _makeAlias = Module._makeAlias = e.makeAlias, _exprCollation = Module._exprCollation = e.exprCollation, _markTargetListOrigins = Module._markTargetListOrigins = e.markTargetListOrigins, _transformDistinctClause = Module._transformDistinctClause = e.transformDistinctClause, _addRangeTableEntryForJoin = Module._addRangeTableEntryForJoin = e.addRangeTableEntryForJoin, _list_truncate = Module._list_truncate = e.list_truncate, _makeVar = Module._makeVar = e.makeVar, _analyze_requires_snapshot = Module._analyze_requires_snapshot = e.analyze_requires_snapshot, _get_tle_by_resno = Module._get_tle_by_resno = e.get_tle_by_resno, _makeNullConst = Module._makeNullConst = e.makeNullConst, _get_sort_group_operators = Module._get_sort_group_operators = e.get_sort_group_operators, _refnameNamespaceItem = Module._refnameNamespaceItem = e.refnameNamespaceItem, _getRTEPermissionInfo = Module._getRTEPermissionInfo = e.getRTEPermissionInfo, _locate_var_of_level = Module._locate_var_of_level = e.locate_var_of_level, _setup_parser_errposition_callback = Module._setup_parser_errposition_callback = e.setup_parser_errposition_callback, _cancel_parser_errposition_callback = Module._cancel_parser_errposition_callback = e.cancel_parser_errposition_callback, _makeBoolean = Module._makeBoolean = e.makeBoolean, _makeInteger = Module._makeInteger = e.makeInteger, _defGetInt32 = Module._defGetInt32 = e.defGetInt32, _makeSimpleA_Expr = Module._makeSimpleA_Expr = e.makeSimpleA_Expr, _makeTypeName = Module._makeTypeName = e.makeTypeName, _SystemTypeName = Module._SystemTypeName = e.SystemTypeName, _makeFuncCall = Module._makeFuncCall = e.makeFuncCall, _makeA_Expr = Module._makeA_Expr = e.makeA_Expr, _list_make4_impl = Module._list_make4_impl = e.list_make4_impl, _addTargetToSortList = Module._addTargetToSortList = e.addTargetToSortList, _locate_agg_of_level = Module._locate_agg_of_level = e.locate_agg_of_level, _list_intersection_int = Module._list_intersection_int = e.list_intersection_int, _get_sortgroupclause_tle = Module._get_sortgroupclause_tle = e.get_sortgroupclause_tle, _list_member_int = Module._list_member_int = e.list_member_int, _list_union_int = Module._list_union_int = e.list_union_int, _makeFuncExpr = Module._makeFuncExpr = e.makeFuncExpr, _get_rte_attribute_name = Module._get_rte_attribute_name = e.get_rte_attribute_name, _expression_tree_mutator_impl = Module._expression_tree_mutator_impl = e.expression_tree_mutator_impl, _IncrementVarSublevelsUp = Module._IncrementVarSublevelsUp = e.IncrementVarSublevelsUp, _checkNameSpaceConflicts = Module._checkNameSpaceConflicts = e.checkNameSpaceConflicts, _addRangeTableEntryForENR = Module._addRangeTableEntryForENR = e.addRangeTableEntryForENR, _addRangeTableEntry = Module._addRangeTableEntry = e.addRangeTableEntry, _FigureColname = Module._FigureColname = e.FigureColname, _addRangeTableEntryForFunction = Module._addRangeTableEntryForFunction = e.addRangeTableEntryForFunction, _coerce_to_specific_type = Module._coerce_to_specific_type = e.coerce_to_specific_type, _typenameTypeIdAndMod = Module._typenameTypeIdAndMod = e.typenameTypeIdAndMod, _get_typcollation = Module._get_typcollation = e.get_typcollation, _markNullableIfNeeded = Module._markNullableIfNeeded = e.markNullableIfNeeded, _markVarForSelectPriv = Module._markVarForSelectPriv = e.markVarForSelectPriv, _coerce_type = Module._coerce_type = e.coerce_type, _LookupFuncName = Module._LookupFuncName = e.LookupFuncName, _parserOpenTable = Module._parserOpenTable = e.parserOpenTable, _strip_implicit_coercions = Module._strip_implicit_coercions = e.strip_implicit_coercions, _colNameToVar = Module._colNameToVar = e.colNameToVar, _op_hashjoinable = Module._op_hashjoinable = e.op_hashjoinable, _get_commutator = Module._get_commutator = e.get_commutator, _get_ordering_op_properties = Module._get_ordering_op_properties = e.get_ordering_op_properties, _can_coerce_type = Module._can_coerce_type = e.can_coerce_type, _get_sortgroupref_tle = Module._get_sortgroupref_tle = e.get_sortgroupref_tle, _assignSortGroupRef = Module._assignSortGroupRef = e.assignSortGroupRef, _targetIsInSortList = Module._targetIsInSortList = e.targetIsInSortList, _contain_aggs_of_level = Module._contain_aggs_of_level = e.contain_aggs_of_level, _find_coercion_pathway = Module._find_coercion_pathway = e.find_coercion_pathway, _typeidType = Module._typeidType = e.typeidType, _typeTypeCollation = Module._typeTypeCollation = e.typeTypeCollation, _typeLen = Module._typeLen = e.typeLen, _typeByVal = Module._typeByVal = e.typeByVal, _get_type_category_preferred = Module._get_type_category_preferred = e.get_type_category_preferred, _type_is_enum = Module._type_is_enum = e.type_is_enum, _verify_common_type = Module._verify_common_type = e.verify_common_type, _type_is_range = Module._type_is_range = e.type_is_range, _bms_del_member = Module._bms_del_member = e.bms_del_member, _list_member = Module._list_member = e.list_member, _raw_expression_tree_walker_impl = Module._raw_expression_tree_walker_impl = e.raw_expression_tree_walker_impl, _type_is_rowtype = Module._type_is_rowtype = e.type_is_rowtype, _scanNSItemForColumn = Module._scanNSItemForColumn = e.scanNSItemForColumn, _make_op = Module._make_op = e.make_op, _make_scalar_array_op = Module._make_scalar_array_op = e.make_scalar_array_op, _makeBoolConst = Module._makeBoolConst = e.makeBoolConst, _count_nonjunk_tlist_entries = Module._count_nonjunk_tlist_entries = e.count_nonjunk_tlist_entries, _getTypeInputInfo = Module._getTypeInputInfo = e.getTypeInputInfo, _get_typlenbyval = Module._get_typlenbyval = e.get_typlenbyval, _makeWholeRowVar = Module._makeWholeRowVar = e.makeWholeRowVar, _expandRTE = Module._expandRTE = e.expandRTE, _contain_var_clause = Module._contain_var_clause = e.contain_var_clause, _jsonb_in = Module._jsonb_in = e.jsonb_in, _get_func_prokind = Module._get_func_prokind = e.get_func_prokind, _escape_json = Module._escape_json = e.escape_json, _geterrcode = Module._geterrcode = e.geterrcode, _bit_in = Module._bit_in = e.bit_in, _repalloc0 = Module._repalloc0 = e.repalloc0, _bms_union = Module._bms_union = e.bms_union, _varstr_levenshtein_less_equal = Module._varstr_levenshtein_less_equal = e.varstr_levenshtein_less_equal, _get_atttypetypmodcoll = Module._get_atttypetypmodcoll = e.get_atttypetypmodcoll, _raw_parser = Module._raw_parser = e.raw_parser, _errsave_start = Module._errsave_start = e.errsave_start, _errsave_finish = Module._errsave_finish = e.errsave_finish, _makeColumnDef = Module._makeColumnDef = e.makeColumnDef, _GetDefaultOpClass = Module._GetDefaultOpClass = e.GetDefaultOpClass, _transformIndexStmt = Module._transformIndexStmt = e.transformIndexStmt, _ChooseRelationName = Module._ChooseRelationName = e.ChooseRelationName, _deparse_context_for = Module._deparse_context_for = e.deparse_context_for, _deparse_expression = Module._deparse_expression = e.deparse_expression, _expression_planner = Module._expression_planner = e.expression_planner, _scanner_init = Module._scanner_init = e.scanner_init, _scanner_finish = Module._scanner_finish = e.scanner_finish, _core_yylex = Module._core_yylex = e.core_yylex, _isxdigit = Module._isxdigit = e.isxdigit, _scanner_isspace = Module._scanner_isspace = e.scanner_isspace, _truncate_identifier = Module._truncate_identifier = e.truncate_identifier, _ScanKeywordLookup = Module._ScanKeywordLookup = e.ScanKeywordLookup, _pg_verifymbstr = Module._pg_verifymbstr = e.pg_verifymbstr, _downcase_truncate_identifier = Module._downcase_truncate_identifier = e.downcase_truncate_identifier, _pg_strtoint32_safe = Module._pg_strtoint32_safe = e.pg_strtoint32_safe, _downcase_identifier = Module._downcase_identifier = e.downcase_identifier, _pg_database_encoding_max_length = Module._pg_database_encoding_max_length = e.pg_database_encoding_max_length, _RenameSchema = Module._RenameSchema = e.RenameSchema, _check_can_set_role = Module._check_can_set_role = e.check_can_set_role, _namein = Module._namein = e.namein, _BlockSampler_Init = Module._BlockSampler_Init = e.BlockSampler_Init, _reservoir_init_selection_state = Module._reservoir_init_selection_state = e.reservoir_init_selection_state, _reservoir_get_next_S = Module._reservoir_get_next_S = e.reservoir_get_next_S, _sampler_random_fract = Module._sampler_random_fract = e.sampler_random_fract, _pgstat_report_analyze = Module._pgstat_report_analyze = e.pgstat_report_analyze, _attribute_is_analyzable = Module._attribute_is_analyzable = e.attribute_is_analyzable, _std_typanalyze = Module._std_typanalyze = e.std_typanalyze, _BlockSampler_HasMore = Module._BlockSampler_HasMore = e.BlockSampler_HasMore, _BlockSampler_Next = Module._BlockSampler_Next = e.BlockSampler_Next, _Async_Notify = Module._Async_Notify = e.Async_Notify, _dsa_pin = Module._dsa_pin = e.dsa_pin, _dshash_create = Module._dshash_create = e.dshash_create, _dsa_get_handle = Module._dsa_get_handle = e.dsa_get_handle, _dshash_get_hash_table_handle = Module._dshash_get_hash_table_handle = e.dshash_get_hash_table_handle, _dshash_attach = Module._dshash_attach = e.dshash_attach, _dshash_find_or_insert_extended = Module._dshash_find_or_insert_extended = e.dshash_find_or_insert_extended, _dshash_release_lock = Module._dshash_release_lock = e.dshash_release_lock, _dshash_find = Module._dshash_find = e.dshash_find, _dshash_delete_entry = Module._dshash_delete_entry = e.dshash_delete_entry, _dshash_seq_init = Module._dshash_seq_init = e.dshash_seq_init, _dshash_seq_next = Module._dshash_seq_next = e.dshash_seq_next, _dshash_delete_current = Module._dshash_delete_current = e.dshash_delete_current, _dshash_seq_term = Module._dshash_seq_term = e.dshash_seq_term, _dshash_memcmp = Module._dshash_memcmp = e.dshash_memcmp, _dshash_memcpy = Module._dshash_memcpy = e.dshash_memcpy, _OpenPipeStream = Module._OpenPipeStream = e.OpenPipeStream, _pg_is_ascii = Module._pg_is_ascii = e.pg_is_ascii, _ClosePipeStream = Module._ClosePipeStream = e.ClosePipeStream, _fix_opfuncids = Module._fix_opfuncids = e.fix_opfuncids, _PreventCommandIfReadOnly = Module._PreventCommandIfReadOnly = e.PreventCommandIfReadOnly, _BeginCopyFrom = Module._BeginCopyFrom = e.BeginCopyFrom, _EndCopyFrom = Module._EndCopyFrom = e.EndCopyFrom, _ProcessCopyOptions = Module._ProcessCopyOptions = e.ProcessCopyOptions, _pg_strtoint64 = Module._pg_strtoint64 = e.pg_strtoint64, _CopyFromErrorCallback = Module._CopyFromErrorCallback = e.CopyFromErrorCallback, _bms_make_singleton = Module._bms_make_singleton = e.bms_make_singleton, _ExecInitRangeTable = Module._ExecInitRangeTable = e.ExecInitRangeTable, _ExecInitResultRelation = Module._ExecInitResultRelation = e.ExecInitResultRelation, _ExecInitQual = Module._ExecInitQual = e.ExecInitQual, _contain_volatile_functions = Module._contain_volatile_functions = e.contain_volatile_functions, _NextCopyFrom = Module._NextCopyFrom = e.NextCopyFrom, _ExecCloseResultRelations = Module._ExecCloseResultRelations = e.ExecCloseResultRelations, _ExecCloseRangeTableRelations = Module._ExecCloseRangeTableRelations = e.ExecCloseRangeTableRelations, _ExecComputeStoredGenerated = Module._ExecComputeStoredGenerated = e.ExecComputeStoredGenerated, _ExecConstraints = Module._ExecConstraints = e.ExecConstraints, _ExecInsertIndexTuples = Module._ExecInsertIndexTuples = e.ExecInsertIndexTuples, _build_column_default = Module._build_column_default = e.build_column_default, _ExecInitExpr = Module._ExecInitExpr = e.ExecInitExpr, _fileno = Module._fileno = e.fileno, _NextCopyFromRawFields = Module._NextCopyFromRawFields = e.NextCopyFromRawFields, _resetStringInfo = Module._resetStringInfo = e.resetStringInfo, _pq_copymsgbytes = Module._pq_copymsgbytes = e.pq_copymsgbytes, _pg_encoding_max_length = Module._pg_encoding_max_length = e.pg_encoding_max_length, _pg_plan_query = Module._pg_plan_query = e.pg_plan_query, _PushCopiedSnapshot = Module._PushCopiedSnapshot = e.PushCopiedSnapshot, _UpdateActiveSnapshotCommandId = Module._UpdateActiveSnapshotCommandId = e.UpdateActiveSnapshotCommandId, _CreateQueryDesc = Module._CreateQueryDesc = e.CreateQueryDesc, _ExecutorStart = Module._ExecutorStart = e.ExecutorStart, _ExecutorFinish = Module._ExecutorFinish = e.ExecutorFinish, _ExecutorEnd = Module._ExecutorEnd = e.ExecutorEnd, _FreeQueryDesc = Module._FreeQueryDesc = e.FreeQueryDesc, _ExecutorRun = Module._ExecutorRun = e.ExecutorRun, _pg_server_to_any = Module._pg_server_to_any = e.pg_server_to_any, _fwrite = Module._fwrite = e.fwrite, _composite_to_json = Module._composite_to_json = e.composite_to_json, _CreateTableAsRelExists = Module._CreateTableAsRelExists = e.CreateTableAsRelExists, _QueryRewrite = Module._QueryRewrite = e.QueryRewrite, _DefineRelation = Module._DefineRelation = e.DefineRelation, _strpbrk = Module._strpbrk = e.strpbrk, _rmdir = Module._rmdir = e.rmdir, _atof = Module._atof = e.atof, _int8in = Module._int8in = e.int8in, _oidin = Module._oidin = e.oidin, _GetCommandTagEnum = Module._GetCommandTagEnum = e.GetCommandTagEnum, _CreateCommandTag = Module._CreateCommandTag = e.CreateCommandTag, _GetCommandTagName = Module._GetCommandTagName = e.GetCommandTagName, _NewExplainState = Module._NewExplainState = e.NewExplainState, _ExplainBeginOutput = Module._ExplainBeginOutput = e.ExplainBeginOutput, _ExplainEndOutput = Module._ExplainEndOutput = e.ExplainEndOutput, _ExplainOpenGroup = Module._ExplainOpenGroup = e.ExplainOpenGroup, _ExplainPrintPlan = Module._ExplainPrintPlan = e.ExplainPrintPlan, _ExplainIndentText = Module._ExplainIndentText = e.ExplainIndentText, _ExplainPropertyInteger = Module._ExplainPropertyInteger = e.ExplainPropertyInteger, _ExplainCloseGroup = Module._ExplainCloseGroup = e.ExplainCloseGroup, _ExplainPropertyFloat = Module._ExplainPropertyFloat = e.ExplainPropertyFloat, _ExplainPrintTriggers = Module._ExplainPrintTriggers = e.ExplainPrintTriggers, _ExplainPropertyUInteger = Module._ExplainPropertyUInteger = e.ExplainPropertyUInteger, _ExplainPropertyText = Module._ExplainPropertyText = e.ExplainPropertyText, _GetConfigOptionByName = Module._GetConfigOptionByName = e.GetConfigOptionByName, _ExplainPrintJITSummary = Module._ExplainPrintJITSummary = e.ExplainPrintJITSummary, _ExplainPropertyBool = Module._ExplainPropertyBool = e.ExplainPropertyBool, _appendStringInfoSpaces = Module._appendStringInfoSpaces = e.appendStringInfoSpaces, _ExplainQueryText = Module._ExplainQueryText = e.ExplainQueryText, _ExplainQueryParameters = Module._ExplainQueryParameters = e.ExplainQueryParameters, _get_func_namespace = Module._get_func_namespace = e.get_func_namespace, _escape_xml = Module._escape_xml = e.escape_xml, _ApplyExtensionExplainOption = Module._ApplyExtensionExplainOption = e.ApplyExtensionExplainOption, _GetExplainExtensionId = Module._GetExplainExtensionId = e.GetExplainExtensionId, _GetExplainExtensionState = Module._GetExplainExtensionState = e.GetExplainExtensionState, _SetExplainExtensionState = Module._SetExplainExtensionState = e.SetExplainExtensionState, _RegisterExtensionExplainOption = Module._RegisterExtensionExplainOption = e.RegisterExtensionExplainOption, _GUCCheckExplainExtensionOption = Module._GUCCheckExplainExtensionOption = e.GUCCheckExplainExtensionOption, _GUCCheckBooleanExplainOption = Module._GUCCheckBooleanExplainOption = e.GUCCheckBooleanExplainOption, _strtol = Module._strtol = e.strtol, _get_extension_schema = Module._get_extension_schema = e.get_extension_schema, _get_function_sibling_type = Module._get_function_sibling_type = e.get_function_sibling_type, _GetSysCacheHashValue = Module._GetSysCacheHashValue = e.GetSysCacheHashValue, _CreateSchemaCommand = Module._CreateSchemaCommand = e.CreateSchemaCommand, _get_rel_type_id = Module._get_rel_type_id = e.get_rel_type_id, _set_config_option = Module._set_config_option = e.set_config_option, _pg_any_to_server = Module._pg_any_to_server = e.pg_any_to_server, _DirectFunctionCall4Coll = Module._DirectFunctionCall4Coll = e.DirectFunctionCall4Coll, _replace_text = Module._replace_text = e.replace_text, _ProcessUtility = Module._ProcessUtility = e.ProcessUtility, _CleanQuerytext = Module._CleanQuerytext = e.CleanQuerytext, _GetForeignDataWrapper = Module._GetForeignDataWrapper = e.GetForeignDataWrapper, _CreateExprContext = Module._CreateExprContext = e.CreateExprContext, _EnsurePortalSnapshotExists = Module._EnsurePortalSnapshotExists = e.EnsurePortalSnapshotExists, _CheckIndexCompatible = Module._CheckIndexCompatible = e.CheckIndexCompatible, _op_input_types = Module._op_input_types = e.op_input_types, _ResolveOpClass = Module._ResolveOpClass = e.ResolveOpClass, _get_opclass_family = Module._get_opclass_family = e.get_opclass_family, _get_opfamily_member_for_cmptype = Module._get_opfamily_member_for_cmptype = e.get_opfamily_member_for_cmptype, _RangeVarCallbackMaintainsTable = Module._RangeVarCallbackMaintainsTable = e.RangeVarCallbackMaintainsTable, _make_new_heap = Module._make_new_heap = e.make_new_heap, _finish_heap_swap = Module._finish_heap_swap = e.finish_heap_swap, _pgstat_count_truncate = Module._pgstat_count_truncate = e.pgstat_count_truncate, _SPI_connect = Module._SPI_connect = e.SPI_connect, _SPI_exec = Module._SPI_exec = e.SPI_exec, _SPI_execute = Module._SPI_execute = e.SPI_execute, _SPI_getvalue = Module._SPI_getvalue = e.SPI_getvalue, _generate_operator_clause = Module._generate_operator_clause = e.generate_operator_clause, _SPI_finish = Module._SPI_finish = e.SPI_finish, _CreateTransientRelDestReceiver = Module._CreateTransientRelDestReceiver = e.CreateTransientRelDestReceiver, _MemoryContextSetIdentifier = Module._MemoryContextSetIdentifier = e.MemoryContextSetIdentifier, _checkExprHasSubLink = Module._checkExprHasSubLink = e.checkExprHasSubLink, _MemoryContextSetParent = Module._MemoryContextSetParent = e.MemoryContextSetParent, _copyParamList = Module._copyParamList = e.copyParamList, _SetTuplestoreDestReceiverParams = Module._SetTuplestoreDestReceiverParams = e.SetTuplestoreDestReceiverParams, _tuplestore_rescan = Module._tuplestore_rescan = e.tuplestore_rescan, _MemoryContextDeleteChildren = Module._MemoryContextDeleteChildren = e.MemoryContextDeleteChildren, _GetCachedPlan = Module._GetCachedPlan = e.GetCachedPlan, _makeParamList = Module._makeParamList = e.makeParamList, _ReleaseCachedPlan = Module._ReleaseCachedPlan = e.ReleaseCachedPlan, _bms_equal = Module._bms_equal = e.bms_equal, _func_volatile = Module._func_volatile = e.func_volatile, _SharedFileSetInit = Module._SharedFileSetInit = e.SharedFileSetInit, _ConditionVariablePrepareToSleep = Module._ConditionVariablePrepareToSleep = e.ConditionVariablePrepareToSleep, _BufFileOpenFileSet = Module._BufFileOpenFileSet = e.BufFileOpenFileSet, _InitResultRelInfo = Module._InitResultRelInfo = e.InitResultRelInfo, _RenameRelationInternal = Module._RenameRelationInternal = e.RenameRelationInternal, _ExecForceStoreHeapTuple = Module._ExecForceStoreHeapTuple = e.ExecForceStoreHeapTuple, _SharedFileSetAttach = Module._SharedFileSetAttach = e.SharedFileSetAttach, _BufFileCreateFileSet = Module._BufFileCreateFileSet = e.BufFileCreateFileSet, _register_label_provider = Module._register_label_provider = e.register_label_provider, _DefineSequence = Module._DefineSequence = e.DefineSequence, _AlterSequence = Module._AlterSequence = e.AlterSequence, _RangeVarCallbackOwnsRelation = Module._RangeVarCallbackOwnsRelation = e.RangeVarCallbackOwnsRelation, _nextval = Module._nextval = e.nextval, _textToQualifiedNameList = Module._textToQualifiedNameList = e.textToQualifiedNameList, _nextval_internal = Module._nextval_internal = e.nextval_internal, _setval_oid = Module._setval_oid = e.setval_oid, _tuplestore_gettupleslot = Module._tuplestore_gettupleslot = e.tuplestore_gettupleslot, _list_delete = Module._list_delete = e.list_delete, _tuplestore_end = Module._tuplestore_end = e.tuplestore_end, _list_append_unique = Module._list_append_unique = e.list_append_unique, _get_rel_relam = Module._get_rel_relam = e.get_rel_relam, _contain_mutable_functions = Module._contain_mutable_functions = e.contain_mutable_functions, _RemoveRelations = Module._RemoveRelations = e.RemoveRelations, _ExecuteTruncateGuts = Module._ExecuteTruncateGuts = e.ExecuteTruncateGuts, _AlterTableLookupRelation = Module._AlterTableLookupRelation = e.AlterTableLookupRelation, _AlterTable = Module._AlterTable = e.AlterTable, _AlterTableInternal = Module._AlterTableInternal = e.AlterTableInternal, _AlterTableGetLockLevel = Module._AlterTableGetLockLevel = e.AlterTableGetLockLevel, _pg_get_indexdef_string = Module._pg_get_indexdef_string = e.pg_get_indexdef_string, _ExecStoreAllNullTuple = Module._ExecStoreAllNullTuple = e.ExecStoreAllNullTuple, _chmod = Module._chmod = e.chmod, _ChangeVarNodes = Module._ChangeVarNodes = e.ChangeVarNodes, _tuplestore_begin_heap = Module._tuplestore_begin_heap = e.tuplestore_begin_heap, _tuplestore_puttupleslot = Module._tuplestore_puttupleslot = e.tuplestore_puttupleslot, _ExecUpdateLockMode = Module._ExecUpdateLockMode = e.ExecUpdateLockMode, _bms_copy = Module._bms_copy = e.bms_copy, _strtoint = Module._strtoint = e.strtoint, _strtod = Module._strtod = e.strtod, _plain_crypt_verify = Module._plain_crypt_verify = e.plain_crypt_verify, _ProcessConfigFile = Module._ProcessConfigFile = e.ProcessConfigFile, _pgl_exit = Module._pgl_exit = e.pgl_exit, _pg_strncasecmp = Module._pg_strncasecmp = e.pg_strncasecmp, _guc_free = Module._guc_free = e.guc_free, _ExecReScan = Module._ExecReScan = e.ExecReScan, _ExecAsyncResponse = Module._ExecAsyncResponse = e.ExecAsyncResponse, _ExecAsyncRequestDone = Module._ExecAsyncRequestDone = e.ExecAsyncRequestDone, _ExecAsyncRequestPending = Module._ExecAsyncRequestPending = e.ExecAsyncRequestPending, _ExprEvalPushStep = Module._ExprEvalPushStep = e.ExprEvalPushStep, _lookup_rowtype_tupdesc_copy = Module._lookup_rowtype_tupdesc_copy = e.lookup_rowtype_tupdesc_copy, _ExecInitExprWithParams = Module._ExecInitExprWithParams = e.ExecInitExprWithParams, _ExecInitExprList = Module._ExecInitExprList = e.ExecInitExprList, _ExecGetResultType = Module._ExecGetResultType = e.ExecGetResultType, _ExecInitExtraTupleSlot = Module._ExecInitExtraTupleSlot = e.ExecInitExtraTupleSlot, _MakeExpandedObjectReadOnlyInternal = Module._MakeExpandedObjectReadOnlyInternal = e.MakeExpandedObjectReadOnlyInternal, _tuplesort_puttupleslot = Module._tuplesort_puttupleslot = e.tuplesort_puttupleslot, _ArrayGetNItems = Module._ArrayGetNItems = e.ArrayGetNItems, _expanded_record_fetch_field = Module._expanded_record_fetch_field = e.expanded_record_fetch_field, _json_validate = Module._json_validate = e.json_validate, _JsonbValueToJsonb = Module._JsonbValueToJsonb = e.JsonbValueToJsonb, _numeric_out = Module._numeric_out = e.numeric_out, _boolout = Module._boolout = e.boolout, _bool_int4 = Module._bool_int4 = e.bool_int4, _lookup_rowtype_tupdesc_domain = Module._lookup_rowtype_tupdesc_domain = e.lookup_rowtype_tupdesc_domain, _MemoryContextGetParent = Module._MemoryContextGetParent = e.MemoryContextGetParent, _DeleteExpandedObject = Module._DeleteExpandedObject = e.DeleteExpandedObject, _CreateStandaloneExprContext = Module._CreateStandaloneExprContext = e.CreateStandaloneExprContext, _ExecFindJunkAttributeInTlist = Module._ExecFindJunkAttributeInTlist = e.ExecFindJunkAttributeInTlist, _standard_ExecutorStart = Module._standard_ExecutorStart = e.standard_ExecutorStart, _ExecInitNode = Module._ExecInitNode = e.ExecInitNode, _standard_ExecutorRun = Module._standard_ExecutorRun = e.standard_ExecutorRun, _standard_ExecutorFinish = Module._standard_ExecutorFinish = e.standard_ExecutorFinish, _standard_ExecutorEnd = Module._standard_ExecutorEnd = e.standard_ExecutorEnd, _ExecEndNode = Module._ExecEndNode = e.ExecEndNode, _MakeTupleTableSlot = Module._MakeTupleTableSlot = e.MakeTupleTableSlot, _ExecWithCheckOptions = Module._ExecWithCheckOptions = e.ExecWithCheckOptions, _ExecInitScanTupleSlot = Module._ExecInitScanTupleSlot = e.ExecInitScanTupleSlot, _TupleDescGetAttInMetadata = Module._TupleDescGetAttInMetadata = e.TupleDescGetAttInMetadata, _BuildTupleFromCStrings = Module._BuildTupleFromCStrings = e.BuildTupleFromCStrings, _InputFunctionCall = Module._InputFunctionCall = e.InputFunctionCall, _list_delete_ptr = Module._list_delete_ptr = e.list_delete_ptr, _FreeExprContext = Module._FreeExprContext = e.FreeExprContext, _ExecAssignExprContext = Module._ExecAssignExprContext = e.ExecAssignExprContext, _ExecAssignProjectionInfo = Module._ExecAssignProjectionInfo = e.ExecAssignProjectionInfo, _ExecOpenScanRelation = Module._ExecOpenScanRelation = e.ExecOpenScanRelation, _bms_intersect = Module._bms_intersect = e.bms_intersect, _GetAttributeByName = Module._GetAttributeByName = e.GetAttributeByName, _GetAttributeByNum = Module._GetAttributeByNum = e.GetAttributeByNum, _ExecGetReturningSlot = Module._ExecGetReturningSlot = e.ExecGetReturningSlot, _ExecGetResultRelCheckAsUser = Module._ExecGetResultRelCheckAsUser = e.ExecGetResultRelCheckAsUser, _MemoryContextRegisterResetCallback = Module._MemoryContextRegisterResetCallback = e.MemoryContextRegisterResetCallback, _cached_function_compile = Module._cached_function_compile = e.cached_function_compile, _CommandIsReadOnly = Module._CommandIsReadOnly = e.CommandIsReadOnly, _InstrUpdateTupleCount = Module._InstrUpdateTupleCount = e.InstrUpdateTupleCount, _tuplesort_begin_heap = Module._tuplesort_begin_heap = e.tuplesort_begin_heap, _AggCheckCallContext = Module._AggCheckCallContext = e.AggCheckCallContext, _tuplesort_gettupleslot = Module._tuplesort_gettupleslot = e.tuplesort_gettupleslot, _bms_del_members = Module._bms_del_members = e.bms_del_members, _AddWaitEventToSet = Module._AddWaitEventToSet = e.AddWaitEventToSet, _GetNumRegisteredWaitEvents = Module._GetNumRegisteredWaitEvents = e.GetNumRegisteredWaitEvents, _tuplestore_clear = Module._tuplestore_clear = e.tuplestore_clear, _get_attstatsslot = Module._get_attstatsslot = e.get_attstatsslot, _free_attstatsslot = Module._free_attstatsslot = e.free_attstatsslot, _tuplesort_reset = Module._tuplesort_reset = e.tuplesort_reset, _bms_nonempty_difference = Module._bms_nonempty_difference = e.bms_nonempty_difference, _datum_image_hash = Module._datum_image_hash = e.datum_image_hash, _tuplesort_rescan = Module._tuplesort_rescan = e.tuplesort_rescan, _WinGetPartitionLocalMemory = Module._WinGetPartitionLocalMemory = e.WinGetPartitionLocalMemory, _WinGetCurrentPosition = Module._WinGetCurrentPosition = e.WinGetCurrentPosition, _WinGetPartitionRowCount = Module._WinGetPartitionRowCount = e.WinGetPartitionRowCount, _WinGetFuncArgInPartition = Module._WinGetFuncArgInPartition = e.WinGetFuncArgInPartition, _WinGetFuncArgCurrent = Module._WinGetFuncArgCurrent = e.WinGetFuncArgCurrent, _SPI_connect_ext = Module._SPI_connect_ext = e.SPI_connect_ext, _SPI_commit = Module._SPI_commit = e.SPI_commit, _CopyErrorData = Module._CopyErrorData = e.CopyErrorData, _FlushErrorState = Module._FlushErrorState = e.FlushErrorState, _ReThrowError = Module._ReThrowError = e.ReThrowError, _SPI_commit_and_chain = Module._SPI_commit_and_chain = e.SPI_commit_and_chain, _SPI_rollback = Module._SPI_rollback = e.SPI_rollback, _SPI_rollback_and_chain = Module._SPI_rollback_and_chain = e.SPI_rollback_and_chain, _SPI_freetuptable = Module._SPI_freetuptable = e.SPI_freetuptable, _SPI_execute_extended = Module._SPI_execute_extended = e.SPI_execute_extended, _SPI_execute_plan = Module._SPI_execute_plan = e.SPI_execute_plan, _SPI_execp = Module._SPI_execp = e.SPI_execp, _SPI_execute_plan_extended = Module._SPI_execute_plan_extended = e.SPI_execute_plan_extended, _SPI_execute_plan_with_paramlist = Module._SPI_execute_plan_with_paramlist = e.SPI_execute_plan_with_paramlist, _SPI_execute_with_args = Module._SPI_execute_with_args = e.SPI_execute_with_args, _SPI_prepare = Module._SPI_prepare = e.SPI_prepare, _SPI_prepare_extended = Module._SPI_prepare_extended = e.SPI_prepare_extended, _SPI_keepplan = Module._SPI_keepplan = e.SPI_keepplan, _SPI_saveplan = Module._SPI_saveplan = e.SPI_saveplan, _SPI_freeplan = Module._SPI_freeplan = e.SPI_freeplan, _SPI_copytuple = Module._SPI_copytuple = e.SPI_copytuple, _SPI_returntuple = Module._SPI_returntuple = e.SPI_returntuple, _SPI_modifytuple = Module._SPI_modifytuple = e.SPI_modifytuple, _SPI_fnumber = Module._SPI_fnumber = e.SPI_fnumber, _SPI_fname = Module._SPI_fname = e.SPI_fname, _SPI_getbinval = Module._SPI_getbinval = e.SPI_getbinval, _SPI_gettype = Module._SPI_gettype = e.SPI_gettype, _SPI_gettypeid = Module._SPI_gettypeid = e.SPI_gettypeid, _SPI_getrelname = Module._SPI_getrelname = e.SPI_getrelname, _SPI_palloc = Module._SPI_palloc = e.SPI_palloc, _SPI_repalloc = Module._SPI_repalloc = e.SPI_repalloc, _SPI_pfree = Module._SPI_pfree = e.SPI_pfree, _SPI_datumTransfer = Module._SPI_datumTransfer = e.SPI_datumTransfer, _datumTransfer = Module._datumTransfer = e.datumTransfer, _SPI_cursor_open_with_args = Module._SPI_cursor_open_with_args = e.SPI_cursor_open_with_args, _SPI_cursor_open_with_paramlist = Module._SPI_cursor_open_with_paramlist = e.SPI_cursor_open_with_paramlist, _SPI_cursor_parse_open = Module._SPI_cursor_parse_open = e.SPI_cursor_parse_open, _SPI_cursor_find = Module._SPI_cursor_find = e.SPI_cursor_find, _SPI_cursor_fetch = Module._SPI_cursor_fetch = e.SPI_cursor_fetch, _SPI_scroll_cursor_fetch = Module._SPI_scroll_cursor_fetch = e.SPI_scroll_cursor_fetch, _SPI_scroll_cursor_move = Module._SPI_scroll_cursor_move = e.SPI_scroll_cursor_move, _SPI_cursor_close = Module._SPI_cursor_close = e.SPI_cursor_close, _SPI_plan_is_valid = Module._SPI_plan_is_valid = e.SPI_plan_is_valid, _SPI_result_code_string = Module._SPI_result_code_string = e.SPI_result_code_string, _SPI_plan_get_plan_sources = Module._SPI_plan_get_plan_sources = e.SPI_plan_get_plan_sources, _SPI_plan_get_cached_plan = Module._SPI_plan_get_cached_plan = e.SPI_plan_get_cached_plan, _SPI_register_relation = Module._SPI_register_relation = e.SPI_register_relation, _create_queryEnv = Module._create_queryEnv = e.create_queryEnv, _register_ENR = Module._register_ENR = e.register_ENR, _SPI_register_trigger_data = Module._SPI_register_trigger_data = e.SPI_register_trigger_data, _tuplestore_tuple_count = Module._tuplestore_tuple_count = e.tuplestore_tuple_count, _GetUserMapping = Module._GetUserMapping = e.GetUserMapping, _GetForeignTable = Module._GetForeignTable = e.GetForeignTable, _GetForeignColumnOptions = Module._GetForeignColumnOptions = e.GetForeignColumnOptions, _initClosestMatch = Module._initClosestMatch = e.initClosestMatch, _updateClosestMatch = Module._updateClosestMatch = e.updateClosestMatch, _getClosestMatch = Module._getClosestMatch = e.getClosestMatch, _GetExistingLocalJoinPath = Module._GetExistingLocalJoinPath = e.GetExistingLocalJoinPath, _pathkeys_contained_in = Module._pathkeys_contained_in = e.pathkeys_contained_in, _bloom_create = Module._bloom_create = e.bloom_create, _bloom_free = Module._bloom_free = e.bloom_free, _bloom_add_element = Module._bloom_add_element = e.bloom_add_element, _bloom_lacks_element = Module._bloom_lacks_element = e.bloom_lacks_element, _bloom_prop_bits_set = Module._bloom_prop_bits_set = e.bloom_prop_bits_set, _dshash_detach = Module._dshash_detach = e.dshash_detach, _dshash_destroy = Module._dshash_destroy = e.dshash_destroy, _dshash_delete_key = Module._dshash_delete_key = e.dshash_delete_key, _dshash_memhash = Module._dshash_memhash = e.dshash_memhash, _tag_hash = Module._tag_hash = e.tag_hash, _dshash_strcmp = Module._dshash_strcmp = e.dshash_strcmp, _dshash_strhash = Module._dshash_strhash = e.dshash_strhash, _dshash_strcpy = Module._dshash_strcpy = e.dshash_strcpy, _ldexp = Module._ldexp = e.ldexp, _pg_b64_enc_len = Module._pg_b64_enc_len = e.pg_b64_enc_len, _pg_b64_encode = Module._pg_b64_encode = e.pg_b64_encode, _gai_strerror = Module._gai_strerror = e.gai_strerror, _bind = Module._bind = e.bind, _pgl_connect = Module._pgl_connect = e.pgl_connect, _pgl_send = Module._pgl_send = e.pgl_send, _pgl_recv = Module._pgl_recv = e.pgl_recv, _libpqsrv_is_valid_proxy_option = Module._libpqsrv_is_valid_proxy_option = e.libpqsrv_is_valid_proxy_option, _be_lo_unlink = Module._be_lo_unlink = e.be_lo_unlink, _text_to_cstring_buffer = Module._text_to_cstring_buffer = e.text_to_cstring_buffer, _feof = Module._feof = e.feof, _pg_mb2wchar_with_len = Module._pg_mb2wchar_with_len = e.pg_mb2wchar_with_len, _pg_regcomp = Module._pg_regcomp = e.pg_regcomp, _pg_regerror = Module._pg_regerror = e.pg_regerror, _freeaddrinfo = Module._freeaddrinfo = e.freeaddrinfo, _pgl_getsockname = Module._pgl_getsockname = e.pgl_getsockname, _pgl_setsockopt = Module._pgl_setsockopt = e.pgl_setsockopt, _pgl_fcntl = Module._pgl_fcntl = e.pgl_fcntl, _listen = Module._listen = e.listen, _accept = Module._accept = e.accept, _utime = Module._utime = e.utime, _pq_buffer_remaining_data = Module._pq_buffer_remaining_data = e.pq_buffer_remaining_data, _pgl_getsockopt = Module._pgl_getsockopt = e.pgl_getsockopt, _pq_sendtext = Module._pq_sendtext = e.pq_sendtext, _pq_sendfloat4 = Module._pq_sendfloat4 = e.pq_sendfloat4, _pq_sendfloat8 = Module._pq_sendfloat8 = e.pq_sendfloat8, _pq_begintypsend = Module._pq_begintypsend = e.pq_begintypsend, _pq_endtypsend = Module._pq_endtypsend = e.pq_endtypsend, _pq_getmsgfloat4 = Module._pq_getmsgfloat4 = e.pq_getmsgfloat4, _pq_getmsgfloat8 = Module._pq_getmsgfloat8 = e.pq_getmsgfloat8, _pq_getmsgtext = Module._pq_getmsgtext = e.pq_getmsgtext, _pg_strtoint32 = Module._pg_strtoint32 = e.pg_strtoint32, _main = Module._main = e.__main_argc_argv, _pgl_getuid = Module._pgl_getuid = e.pgl_getuid, _getenv = Module._getenv = e.getenv, _bms_subset_compare = Module._bms_subset_compare = e.bms_subset_compare, _bms_singleton_member = Module._bms_singleton_member = e.bms_singleton_member, _bms_get_singleton_member = Module._bms_get_singleton_member = e.bms_get_singleton_member, _bms_membership = Module._bms_membership = e.bms_membership, _RegisterExtensibleNodeMethods = Module._RegisterExtensibleNodeMethods = e.RegisterExtensibleNodeMethods, _list_make5_impl = Module._list_make5_impl = e.list_make5_impl, _GetMemoryChunkContext = Module._GetMemoryChunkContext = e.GetMemoryChunkContext, _list_insert_nth = Module._list_insert_nth = e.list_insert_nth, _list_member_ptr = Module._list_member_ptr = e.list_member_ptr, _list_delete_int = Module._list_delete_int = e.list_delete_int, _list_intersection = Module._list_intersection = e.list_intersection, _list_append_unique_ptr = Module._list_append_unique_ptr = e.list_append_unique_ptr, _list_append_unique_int = Module._list_append_unique_int = e.list_append_unique_int, _list_concat_unique_int = Module._list_concat_unique_int = e.list_concat_unique_int, _make_opclause = Module._make_opclause = e.make_opclause, _exprIsLengthCoercion = Module._exprIsLengthCoercion = e.exprIsLengthCoercion, _outToken = Module._outToken = e.outToken, _outBitmapset = Module._outBitmapset = e.outBitmapset, _outNode = Module._outNode = e.outNode, _appendStringInfoStringQuoted = Module._appendStringInfoStringQuoted = e.appendStringInfoStringQuoted, _EnableQueryId = Module._EnableQueryId = e.EnableQueryId, _ComputeConstantLengths = Module._ComputeConstantLengths = e.ComputeConstantLengths, _nodeRead = Module._nodeRead = e.nodeRead, _pg_strtok = Module._pg_strtok = e.pg_strtok, _debackslash = Module._debackslash = e.debackslash, _GetPlannerExtensionId = Module._GetPlannerExtensionId = e.GetPlannerExtensionId, _exp2 = Module._exp2 = e.exp2, _find_base_rel = Module._find_base_rel = e.find_base_rel, _add_path = Module._add_path = e.add_path, _create_sort_path = Module._create_sort_path = e.create_sort_path, _get_agg_clause_costs = Module._get_agg_clause_costs = e.get_agg_clause_costs, _grouping_is_sortable = Module._grouping_is_sortable = e.grouping_is_sortable, _estimate_num_groups = Module._estimate_num_groups = e.estimate_num_groups, _create_projection_path = Module._create_projection_path = e.create_projection_path, _set_baserel_size_estimates = Module._set_baserel_size_estimates = e.set_baserel_size_estimates, _get_func_support = Module._get_func_support = e.get_func_support, _clauselist_selectivity = Module._clauselist_selectivity = e.clauselist_selectivity, _get_tablespace_page_costs = Module._get_tablespace_page_costs = e.get_tablespace_page_costs, _cost_qual_eval = Module._cost_qual_eval = e.cost_qual_eval, _pull_varnos = Module._pull_varnos = e.pull_varnos, _cost_sort = Module._cost_sort = e.cost_sort, _get_sortgrouplist_exprs = Module._get_sortgrouplist_exprs = e.get_sortgrouplist_exprs, _get_attavgwidth = Module._get_attavgwidth = e.get_attavgwidth, _make_restrictinfo = Module._make_restrictinfo = e.make_restrictinfo, _setup_eclass_member_iterator = Module._setup_eclass_member_iterator = e.setup_eclass_member_iterator, _eclass_member_iterator_next = Module._eclass_member_iterator_next = e.eclass_member_iterator_next, _remove_nulling_relids = Module._remove_nulling_relids = e.remove_nulling_relids, _get_mergejoin_opfamilies = Module._get_mergejoin_opfamilies = e.get_mergejoin_opfamilies, _generate_implied_equalities_for_column = Module._generate_implied_equalities_for_column = e.generate_implied_equalities_for_column, _eclass_useful_for_merging = Module._eclass_useful_for_merging = e.eclass_useful_for_merging, _join_clause_is_movable_to = Module._join_clause_is_movable_to = e.join_clause_is_movable_to, _get_plan_rowmark = Module._get_plan_rowmark = e.get_plan_rowmark, _is_pseudo_constant_for_index = Module._is_pseudo_constant_for_index = e.is_pseudo_constant_for_index, _update_mergeclause_eclasses = Module._update_mergeclause_eclasses = e.update_mergeclause_eclasses, _pull_vars_of_level = Module._pull_vars_of_level = e.pull_vars_of_level, _find_join_rel = Module._find_join_rel = e.find_join_rel, _make_canonical_pathkey = Module._make_canonical_pathkey = e.make_canonical_pathkey, _get_sortgroupref_clause_noerr = Module._get_sortgroupref_clause_noerr = e.get_sortgroupref_clause_noerr, _get_relids_in_jointree = Module._get_relids_in_jointree = e.get_relids_in_jointree, _op_mergejoinable = Module._op_mergejoinable = e.op_mergejoinable, _extract_actual_clauses = Module._extract_actual_clauses = e.extract_actual_clauses, _tlist_member = Module._tlist_member = e.tlist_member, _change_plan_targetlist = Module._change_plan_targetlist = e.change_plan_targetlist, _make_foreignscan = Module._make_foreignscan = e.make_foreignscan, _find_nonnullable_rels = Module._find_nonnullable_rels = e.find_nonnullable_rels, _setup_simple_rel_arrays = Module._setup_simple_rel_arrays = e.setup_simple_rel_arrays, _standard_planner = Module._standard_planner = e.standard_planner, _flatten_join_alias_vars = Module._flatten_join_alias_vars = e.flatten_join_alias_vars, _SS_process_sublinks = Module._SS_process_sublinks = e.SS_process_sublinks, _add_new_columns_to_pathtarget = Module._add_new_columns_to_pathtarget = e.add_new_columns_to_pathtarget, _copy_pathtarget = Module._copy_pathtarget = e.copy_pathtarget, _contain_nonstrict_functions = Module._contain_nonstrict_functions = e.contain_nonstrict_functions, _get_translated_update_targetlist = Module._get_translated_update_targetlist = e.get_translated_update_targetlist, _add_row_identity_var = Module._add_row_identity_var = e.add_row_identity_var, _SetPlannerGlobalExtensionState = Module._SetPlannerGlobalExtensionState = e.SetPlannerGlobalExtensionState, _SetRelOptInfoExtensionState = Module._SetRelOptInfoExtensionState = e.SetRelOptInfoExtensionState, _get_rel_all_updated_cols = Module._get_rel_all_updated_cols = e.get_rel_all_updated_cols, _get_baserel_parampathinfo = Module._get_baserel_parampathinfo = e.get_baserel_parampathinfo, _create_foreignscan_path = Module._create_foreignscan_path = e.create_foreignscan_path, _create_foreign_join_path = Module._create_foreign_join_path = e.create_foreign_join_path, _create_foreign_upper_path = Module._create_foreign_upper_path = e.create_foreign_upper_path, _adjust_limit_rows_costs = Module._adjust_limit_rows_costs = e.adjust_limit_rows_costs, _add_to_flat_tlist = Module._add_to_flat_tlist = e.add_to_flat_tlist, _get_fn_expr_variadic = Module._get_fn_expr_variadic = e.get_fn_expr_variadic, _get_fn_expr_argtype = Module._get_fn_expr_argtype = e.get_fn_expr_argtype, _pgl_shmdt = Module._pgl_shmdt = e.pgl_shmdt, _pgl_shmctl = Module._pgl_shmctl = e.pgl_shmctl, _pgl_shmat = Module._pgl_shmat = e.pgl_shmat, _mmap = Module._mmap = e.mmap, _pgl_shmget = Module._pgl_shmget = e.pgl_shmget, _pgl_munmap = Module._pgl_munmap = e.pgl_munmap, _SignalHandlerForConfigReload = Module._SignalHandlerForConfigReload = e.SignalHandlerForConfigReload, _SignalHandlerForShutdownRequest = Module._SignalHandlerForShutdownRequest = e.SignalHandlerForShutdownRequest, _procsignal_sigusr1_handler = Module._procsignal_sigusr1_handler = e.procsignal_sigusr1_handler, _die = Module._die = e.die, _ConditionalLockDatabaseObject = Module._ConditionalLockDatabaseObject = e.ConditionalLockDatabaseObject, _pgstat_beinit = Module._pgstat_beinit = e.pgstat_beinit, _pgstat_bestart_initial = Module._pgstat_bestart_initial = e.pgstat_bestart_initial, _pgstat_bestart_final = Module._pgstat_bestart_final = e.pgstat_bestart_final, _RegisterBackgroundWorker = Module._RegisterBackgroundWorker = e.RegisterBackgroundWorker, _WaitForBackgroundWorkerStartup = Module._WaitForBackgroundWorkerStartup = e.WaitForBackgroundWorkerStartup, _open = Module._open = e.open, _GetConfigOption = Module._GetConfigOption = e.GetConfigOption, _puts = Module._puts = e.puts, _fopen = Module._fopen = e.fopen, _fclose = Module._fclose = e.fclose, _fputc = Module._fputc = e.fputc, _ftello = Module._ftello = e.ftello, _malloc = Module._malloc = e.malloc, _free = Module._free = e.free, _realloc = Module._realloc = e.realloc, _pg_reg_getinitialstate = Module._pg_reg_getinitialstate = e.pg_reg_getinitialstate, _pg_reg_getfinalstate = Module._pg_reg_getfinalstate = e.pg_reg_getfinalstate, _pg_reg_getnumoutarcs = Module._pg_reg_getnumoutarcs = e.pg_reg_getnumoutarcs, _pg_reg_getoutarcs = Module._pg_reg_getoutarcs = e.pg_reg_getoutarcs, _pg_reg_getnumcolors = Module._pg_reg_getnumcolors = e.pg_reg_getnumcolors, _pg_reg_colorisbegin = Module._pg_reg_colorisbegin = e.pg_reg_colorisbegin, _pg_reg_colorisend = Module._pg_reg_colorisend = e.pg_reg_colorisend, _pg_reg_getnumcharacters = Module._pg_reg_getnumcharacters = e.pg_reg_getnumcharacters, _pg_reg_getcharacters = Module._pg_reg_getcharacters = e.pg_reg_getcharacters, _OutputPluginPrepareWrite = Module._OutputPluginPrepareWrite = e.OutputPluginPrepareWrite, _OutputPluginWrite = Module._OutputPluginWrite = e.OutputPluginWrite, _array_contains_nulls = Module._array_contains_nulls = e.array_contains_nulls, _CacheRegisterRelcacheCallback = Module._CacheRegisterRelcacheCallback = e.CacheRegisterRelcacheCallback, _hash_seq_term = Module._hash_seq_term = e.hash_seq_term, _FreeErrorData = Module._FreeErrorData = e.FreeErrorData, _RelidByRelfilenumber = Module._RelidByRelfilenumber = e.RelidByRelfilenumber, _GetRunningTransactionData = Module._GetRunningTransactionData = e.GetRunningTransactionData, _SnapBuildRestoreSnapshot = Module._SnapBuildRestoreSnapshot = e.SnapBuildRestoreSnapshot, _destroyStringInfo = Module._destroyStringInfo = e.destroyStringInfo, _WaitLatchOrSocket = Module._WaitLatchOrSocket = e.WaitLatchOrSocket, _BufFileTell = Module._BufFileTell = e.BufFileTell, _get_row_security_policies = Module._get_row_security_policies = e.get_row_security_policies, _import_attribute_statistics = Module._import_attribute_statistics = e.import_attribute_statistics, _delete_attribute_statistics = Module._delete_attribute_statistics = e.delete_attribute_statistics, _HasRelationExtStatistics = Module._HasRelationExtStatistics = e.HasRelationExtStatistics, _int4in = Module._int4in = e.int4in, _import_relation_statistics = Module._import_relation_statistics = e.import_relation_statistics, _extract_variadic_args = Module._extract_variadic_args = e.extract_variadic_args, _errhidestmt = Module._errhidestmt = e.errhidestmt, _errhidecontext = Module._errhidecontext = e.errhidecontext, _read_stream_pause = Module._read_stream_pause = e.read_stream_pause, _read_stream_resume = Module._read_stream_resume = e.read_stream_resume, _ShmemRequestHashWithOpts = Module._ShmemRequestHashWithOpts = e.ShmemRequestHashWithOpts, _hash_search_with_hash_value = Module._hash_search_with_hash_value = e.hash_search_with_hash_value, _LockBufHdr = Module._LockBufHdr = e.LockBufHdr, _EvictUnpinnedBuffer = Module._EvictUnpinnedBuffer = e.EvictUnpinnedBuffer, _EvictAllUnpinnedBuffers = Module._EvictAllUnpinnedBuffers = e.EvictAllUnpinnedBuffers, _EvictRelUnpinnedBuffers = Module._EvictRelUnpinnedBuffers = e.EvictRelUnpinnedBuffers, _MarkDirtyUnpinnedBuffer = Module._MarkDirtyUnpinnedBuffer = e.MarkDirtyUnpinnedBuffer, _MarkDirtyRelUnpinnedBuffers = Module._MarkDirtyRelUnpinnedBuffers = e.MarkDirtyRelUnpinnedBuffers, _MarkDirtyAllUnpinnedBuffers = Module._MarkDirtyAllUnpinnedBuffers = e.MarkDirtyAllUnpinnedBuffers, _calloc = Module._calloc = e.calloc, _BufFileExportFileSet = Module._BufFileExportFileSet = e.BufFileExportFileSet, _BufFileRead = Module._BufFileRead = e.BufFileRead, _copy_file = Module._copy_file = e.copy_file, _fdatasync = Module._fdatasync = e.fdatasync, _truncate = Module._truncate = e.truncate, _dup = Module._dup = e.dup, _AcquireExternalFD = Module._AcquireExternalFD = e.AcquireExternalFD, _mkdir = Module._mkdir = e.mkdir, _pgl_popen = Module._pgl_popen = e.pgl_popen, _pgl_pclose = Module._pgl_pclose = e.pgl_pclose, _closedir = Module._closedir = e.closedir, _opendir = Module._opendir = e.opendir, _readdir = Module._readdir = e.readdir, _GetNamedDSMSegment = Module._GetNamedDSMSegment = e.GetNamedDSMSegment, _pgl_atexit = Module._pgl_atexit = e.pgl_atexit, _RequestAddinShmemSpace = Module._RequestAddinShmemSpace = e.RequestAddinShmemSpace, _RegisterShmemCallbacks = Module._RegisterShmemCallbacks = e.RegisterShmemCallbacks, _BackendXidGetPid = Module._BackendXidGetPid = e.BackendXidGetPid, _hash_estimate_size = Module._hash_estimate_size = e.hash_estimate_size, _ShmemInitStruct = Module._ShmemInitStruct = e.ShmemInitStruct, _pg_numa_init = Module._pg_numa_init = e.pg_numa_init, _sysconf = Module._sysconf = e.sysconf, _pg_numa_query_pages = Module._pg_numa_query_pages = e.pg_numa_query_pages, _pg_get_shmem_pagesize = Module._pg_get_shmem_pagesize = e.pg_get_shmem_pagesize, _ShmemInitHash = Module._ShmemInitHash = e.ShmemInitHash, _LockAcquire = Module._LockAcquire = e.LockAcquire, _LockRelease = Module._LockRelease = e.LockRelease, _pgl_poll = Module._pgl_poll = e.pgl_poll, _GetLockmodeName = Module._GetLockmodeName = e.GetLockmodeName, _GetNamedLWLockTranche = Module._GetNamedLWLockTranche = e.GetNamedLWLockTranche, _RequestNamedLWLockTranche = Module._RequestNamedLWLockTranche = e.RequestNamedLWLockTranche, _LWLockHeldByMe = Module._LWLockHeldByMe = e.LWLockHeldByMe, _LWLockHeldByMeInMode = Module._LWLockHeldByMeInMode = e.LWLockHeldByMeInMode, _ProcessStartupPacket = Module._ProcessStartupPacket = e.ProcessStartupPacket, _pg_ulltoa_n = Module._pg_ulltoa_n = e.pg_ulltoa_n, _htons = e.htons, _htonl = e.htonl, _pgl_startPGlite = Module._pgl_startPGlite = e.pgl_startPGlite, _pgl_pq_flush = Module._pgl_pq_flush = e.pgl_pq_flush, _pgl_getMyProcPort = Module._pgl_getMyProcPort = e.pgl_getMyProcPort, _pgl_sendConnData = Module._pgl_sendConnData = e.pgl_sendConnData, _PostgresMainLongJmp = Module._PostgresMainLongJmp = e.PostgresMainLongJmp, _PostgresMainLoopOnce = Module._PostgresMainLoopOnce = e.PostgresMainLoopOnce, _PostgresSendReadyForQueryIfNecessary = Module._PostgresSendReadyForQueryIfNecessary = e.PostgresSendReadyForQueryIfNecessary, _GetCommandLogLevel = Module._GetCommandLogLevel = e.GetCommandLogLevel, _standard_ProcessUtility = Module._standard_ProcessUtility = e.standard_ProcessUtility, _lookup_ts_dictionary_cache = Module._lookup_ts_dictionary_cache = e.lookup_ts_dictionary_cache, _get_tsearch_config_filename = Module._get_tsearch_config_filename = e.get_tsearch_config_filename, _str_tolower = Module._str_tolower = e.str_tolower, _readstoplist = Module._readstoplist = e.readstoplist, _searchstoplist = Module._searchstoplist = e.searchstoplist, _tsearch_readline_begin = Module._tsearch_readline_begin = e.tsearch_readline_begin, _tsearch_readline = Module._tsearch_readline = e.tsearch_readline, _tsearch_readline_end = Module._tsearch_readline_end = e.tsearch_readline_end, _stringToQualifiedNameList = Module._stringToQualifiedNameList = e.stringToQualifiedNameList, _getTSCurrentConfig = Module._getTSCurrentConfig = e.getTSCurrentConfig, _to_tsvector_byid = Module._to_tsvector_byid = e.to_tsvector_byid, _t_isalnum_with_len = Module._t_isalnum_with_len = e.t_isalnum_with_len, _pg_database_locale = Module._pg_database_locale = e.pg_database_locale, _t_isalnum_cstr = Module._t_isalnum_cstr = e.t_isalnum_cstr, _pg_mblen_unbounded = Module._pg_mblen_unbounded = e.pg_mblen_unbounded, _get_restriction_variable = Module._get_restriction_variable = e.get_restriction_variable, _pg_mblen_range = Module._pg_mblen_range = e.pg_mblen_range, _MemoryContextAllocHuge = Module._MemoryContextAllocHuge = e.MemoryContextAllocHuge, _fseek = Module._fseek = e.fseek, _WaitEventExtensionNew = Module._WaitEventExtensionNew = e.WaitEventExtensionNew, _isalnum = Module._isalnum = e.isalnum, _regprocedurein = Module._regprocedurein = e.regprocedurein, _is_member_of_role = Module._is_member_of_role = e.is_member_of_role, _expand_array = Module._expand_array = e.expand_array, _exp = Module._exp = e.exp, _arraycontsel = Module._arraycontsel = e.arraycontsel, _arraycontjoinsel = Module._arraycontjoinsel = e.arraycontjoinsel, _initArrayResult = Module._initArrayResult = e.initArrayResult, _array_create_iterator = Module._array_create_iterator = e.array_create_iterator, _array_iterate = Module._array_iterate = e.array_iterate, _array_free_iterator = Module._array_free_iterator = e.array_free_iterator, _ArrayGetIntegerTypmods = Module._ArrayGetIntegerTypmods = e.ArrayGetIntegerTypmods, _boolin = Module._boolin = e.boolin, _pg_detoast_datum_slice = Module._pg_detoast_datum_slice = e.pg_detoast_datum_slice, _byteaeq = Module._byteaeq = e.byteaeq, _bytealt = Module._bytealt = e.bytealt, _byteale = Module._byteale = e.byteale, _byteagt = Module._byteagt = e.byteagt, _byteage = Module._byteage = e.byteage, _byteacmp = Module._byteacmp = e.byteacmp, ___multi3 = Module.___multi3 = e.__multi3, _cash_cmp = Module._cash_cmp = e.cash_cmp, _int64_to_numeric = Module._int64_to_numeric = e.int64_to_numeric, _numeric_div = Module._numeric_div = e.numeric_div, _numeric_round = Module._numeric_round = e.numeric_round, _j2date = Module._j2date = e.j2date, _EncodeDateOnly = Module._EncodeDateOnly = e.EncodeDateOnly, _EncodeSpecialDate = Module._EncodeSpecialDate = e.EncodeSpecialDate, _date_eq = Module._date_eq = e.date_eq, _date_lt = Module._date_lt = e.date_lt, _date_le = Module._date_le = e.date_le, _date_gt = Module._date_gt = e.date_gt, _date_ge = Module._date_ge = e.date_ge, _date_cmp = Module._date_cmp = e.date_cmp, _date_mi = Module._date_mi = e.date_mi, _date2timestamp_safe = Module._date2timestamp_safe = e.date2timestamp_safe, _date2timestamptz_safe = Module._date2timestamptz_safe = e.date2timestamptz_safe, _date_cmp_timestamp = Module._date_cmp_timestamp = e.date_cmp_timestamp, _date_cmp_timestamptz = Module._date_cmp_timestamptz = e.date_cmp_timestamptz, _timestamp_cmp_date = Module._timestamp_cmp_date = e.timestamp_cmp_date, _timestamptz_cmp_date = Module._timestamptz_cmp_date = e.timestamptz_cmp_date, _timestamp2date_safe = Module._timestamp2date_safe = e.timestamp2date_safe, _timestamp2tm = Module._timestamp2tm = e.timestamp2tm, _timestamptz2date_safe = Module._timestamptz2date_safe = e.timestamptz2date_safe, _time2tm = Module._time2tm = e.time2tm, _EncodeTimeOnly = Module._EncodeTimeOnly = e.EncodeTimeOnly, _time_eq = Module._time_eq = e.time_eq, _time_lt = Module._time_lt = e.time_lt, _time_le = Module._time_le = e.time_le, _time_gt = Module._time_gt = e.time_gt, _time_ge = Module._time_ge = e.time_ge, _time_cmp = Module._time_cmp = e.time_cmp, _time_mi_time = Module._time_mi_time = e.time_mi_time, _timetz2tm = Module._timetz2tm = e.timetz2tm, _timetz_cmp = Module._timetz_cmp = e.timetz_cmp, _pg_tolower = Module._pg_tolower = e.pg_tolower, _pg_toupper = Module._pg_toupper = e.pg_toupper, _EncodeDateTime = Module._EncodeDateTime = e.EncodeDateTime, _TransferExpandedObject = Module._TransferExpandedObject = e.TransferExpandedObject, _forkname_to_number = Module._forkname_to_number = e.forkname_to_number, _numeric_abs = Module._numeric_abs = e.numeric_abs, _numeric_lt = Module._numeric_lt = e.numeric_lt, _numeric_ge = Module._numeric_ge = e.numeric_ge, _numeric_add = Module._numeric_add = e.numeric_add, _numeric_sub = Module._numeric_sub = e.numeric_sub, _numeric_mul = Module._numeric_mul = e.numeric_mul, _numeric_int8 = Module._numeric_int8 = e.numeric_int8, _err_generic_string = Module._err_generic_string = e.err_generic_string, _domain_check = Module._domain_check = e.domain_check, _enum_lt = Module._enum_lt = e.enum_lt, _enum_le = Module._enum_le = e.enum_le, _enum_ge = Module._enum_ge = e.enum_ge, _enum_gt = Module._enum_gt = e.enum_gt, _enum_cmp = Module._enum_cmp = e.enum_cmp, _make_expanded_record_from_typeid = Module._make_expanded_record_from_typeid = e.make_expanded_record_from_typeid, _make_expanded_record_from_tupdesc = Module._make_expanded_record_from_tupdesc = e.make_expanded_record_from_tupdesc, _make_expanded_record_from_exprecord = Module._make_expanded_record_from_exprecord = e.make_expanded_record_from_exprecord, _expanded_record_set_tuple = Module._expanded_record_set_tuple = e.expanded_record_set_tuple, _expanded_record_fetch_tupdesc = Module._expanded_record_fetch_tupdesc = e.expanded_record_fetch_tupdesc, _expanded_record_get_tuple = Module._expanded_record_get_tuple = e.expanded_record_get_tuple, _deconstruct_expanded_record = Module._deconstruct_expanded_record = e.deconstruct_expanded_record, _expanded_record_lookup_field = Module._expanded_record_lookup_field = e.expanded_record_lookup_field, _expanded_record_set_field_internal = Module._expanded_record_set_field_internal = e.expanded_record_set_field_internal, _expanded_record_set_fields = Module._expanded_record_set_fields = e.expanded_record_set_fields, _float4in_internal = Module._float4in_internal = e.float4in_internal, _strtof = Module._strtof = e.strtof, _float_to_shortest_decimal_buf = Module._float_to_shortest_decimal_buf = e.float_to_shortest_decimal_buf, _float8in = Module._float8in = e.float8in, _float8in_internal = Module._float8in_internal = e.float8in_internal, _float8out = Module._float8out = e.float8out, _float8out_internal = Module._float8out_internal = e.float8out_internal, _float8pl = Module._float8pl = e.float8pl, _float4_cmp_internal = Module._float4_cmp_internal = e.float4_cmp_internal, _btfloat4cmp = Module._btfloat4cmp = e.btfloat4cmp, _btfloat8cmp = Module._btfloat8cmp = e.btfloat8cmp, _btfloat48cmp = Module._btfloat48cmp = e.btfloat48cmp, _btfloat84cmp = Module._btfloat84cmp = e.btfloat84cmp, _dtoi4 = Module._dtoi4 = e.dtoi4, _dtoi2 = Module._dtoi2 = e.dtoi2, _cbrt = Module._cbrt = e.cbrt, _dexp = Module._dexp = e.dexp, _log10 = Module._log10 = e.log10, _dacos = Module._dacos = e.dacos, _acos = Module._acos = e.acos, _dasin = Module._dasin = e.dasin, _asin = Module._asin = e.asin, _datan = Module._datan = e.datan, _atan = Module._atan = e.atan, _datan2 = Module._datan2 = e.datan2, _atan2 = Module._atan2 = e.atan2, _dcos = Module._dcos = e.dcos, _cos = Module._cos = e.cos, _dcot = Module._dcot = e.dcot, _tan = Module._tan = e.tan, _dsin = Module._dsin = e.dsin, _sin = Module._sin = e.sin, _dtan = Module._dtan = e.dtan, _fmod = Module._fmod = e.fmod, _degrees = Module._degrees = e.degrees, _dpi = Module._dpi = e.dpi, _radians = Module._radians = e.radians, _sinh = Module._sinh = e.sinh, _cosh = Module._cosh = e.cosh, _tanh = Module._tanh = e.tanh, _asinh = Module._asinh = e.asinh, _acosh = Module._acosh = e.acosh, _atanh = Module._atanh = e.atanh, _float8_accum = Module._float8_accum = e.float8_accum, _float8_stddev_pop = Module._float8_stddev_pop = e.float8_stddev_pop, _float8_stddev_samp = Module._float8_stddev_samp = e.float8_stddev_samp, _frexp = Module._frexp = e.frexp, _strcat = Module._strcat = e.strcat, _asc_tolower = Module._asc_tolower = e.asc_tolower, _str_toupper = Module._str_toupper = e.str_toupper, _pg_strfold = Module._pg_strfold = e.pg_strfold, _numeric_power = Module._numeric_power = e.numeric_power, _dtoi8 = Module._dtoi8 = e.dtoi8, _int8out = Module._int8out = e.int8out, _fseeko = Module._fseeko = e.fseeko, _int4_bool = Module._int4_bool = e.int4_bool, _int8pl = Module._int8pl = e.int8pl, _int84 = Module._int84 = e.int84, _int82 = Module._int82 = e.int82, _json_in = Module._json_in = e.json_in, _EncodeSpecialTimestamp = Module._EncodeSpecialTimestamp = e.EncodeSpecialTimestamp, _pushJsonbValue = Module._pushJsonbValue = e.pushJsonbValue, _numeric_int2 = Module._numeric_int2 = e.numeric_int2, _numeric_int4 = Module._numeric_int4 = e.numeric_int4, _numeric_float4 = Module._numeric_float4 = e.numeric_float4, _numeric_float8 = Module._numeric_float8 = e.numeric_float8, _numeric_normalize = Module._numeric_normalize = e.numeric_normalize, _numeric_cmp = Module._numeric_cmp = e.numeric_cmp, _numeric_eq = Module._numeric_eq = e.numeric_eq, _hash_numeric = Module._hash_numeric = e.hash_numeric, _hash_numeric_extended = Module._hash_numeric_extended = e.hash_numeric_extended, _int2_numeric = Module._int2_numeric = e.int2_numeric, _int4_numeric = Module._int4_numeric = e.int4_numeric, _int8_numeric = Module._int8_numeric = e.int8_numeric, _float4_numeric = Module._float4_numeric = e.float4_numeric, _float8_numeric = Module._float8_numeric = e.float8_numeric, _numeric_uminus = Module._numeric_uminus = e.numeric_uminus, _ltrim1 = Module._ltrim1 = e.ltrim1, _rtrim1 = Module._rtrim1 = e.rtrim1, _btrim1 = Module._btrim1 = e.btrim1, _numeric_ceil = Module._numeric_ceil = e.numeric_ceil, _numeric_floor = Module._numeric_floor = e.numeric_floor, _timestamp_cmp = Module._timestamp_cmp = e.timestamp_cmp, _timestamp_cmp_timestamptz_internal = Module._timestamp_cmp_timestamptz_internal = e.timestamp_cmp_timestamptz_internal, _pg_wchar2mb_with_len = Module._pg_wchar2mb_with_len = e.pg_wchar2mb_with_len, _macaddr_cmp = Module._macaddr_cmp = e.macaddr_cmp, _macaddr_lt = Module._macaddr_lt = e.macaddr_lt, _macaddr_le = Module._macaddr_le = e.macaddr_le, _macaddr_eq = Module._macaddr_eq = e.macaddr_eq, _macaddr_ge = Module._macaddr_ge = e.macaddr_ge, _macaddr_gt = Module._macaddr_gt = e.macaddr_gt, _macaddr8_cmp = Module._macaddr8_cmp = e.macaddr8_cmp, _macaddr8_lt = Module._macaddr8_lt = e.macaddr8_lt, _macaddr8_le = Module._macaddr8_le = e.macaddr8_le, _macaddr8_eq = Module._macaddr8_eq = e.macaddr8_eq, _macaddr8_ge = Module._macaddr8_ge = e.macaddr8_ge, _macaddr8_gt = Module._macaddr8_gt = e.macaddr8_gt, _current_query = Module._current_query = e.current_query, _generate_collation_name = Module._generate_collation_name = e.generate_collation_name, _get_fn_expr_arg_stable = Module._get_fn_expr_arg_stable = e.get_fn_expr_arg_stable, _unpack_sql_state = Module._unpack_sql_state = e.unpack_sql_state, _get_fn_expr_rettype = Module._get_fn_expr_rettype = e.get_fn_expr_rettype, _btnamecmp = Module._btnamecmp = e.btnamecmp, _inet_in = Module._inet_in = e.inet_in, _network_cmp = Module._network_cmp = e.network_cmp, _convert_network_to_scalar = Module._convert_network_to_scalar = e.convert_network_to_scalar, _numeric_sign = Module._numeric_sign = e.numeric_sign, _numeric_gt = Module._numeric_gt = e.numeric_gt, _numeric_le = Module._numeric_le = e.numeric_le, _numeric_mod = Module._numeric_mod = e.numeric_mod, _numeric_sqrt = Module._numeric_sqrt = e.numeric_sqrt, ___divti3 = Module.___divti3 = e.__divti3, _numeric_exp = Module._numeric_exp = e.numeric_exp, _numeric_ln = Module._numeric_ln = e.numeric_ln, _numeric_log = Module._numeric_log = e.numeric_log, _oidout = Module._oidout = e.oidout, _tuplesort_skiptuples = Module._tuplesort_skiptuples = e.tuplesort_skiptuples, _interval_mi = Module._interval_mi = e.interval_mi, _setlocale = Module._setlocale = e.setlocale, _newlocale = Module._newlocale = e.newlocale, _strftime_l = Module._strftime_l = e.strftime_l, _freelocale = Module._freelocale = e.freelocale, _pg_utf_mblen_private = Module._pg_utf_mblen_private = e.pg_utf_mblen_private, _uselocale = Module._uselocale = e.uselocale, _strcoll_l = Module._strcoll_l = e.strcoll_l, _strxfrm_l = Module._strxfrm_l = e.strxfrm_l, _towlower_l = Module._towlower_l = e.towlower_l, _towupper_l = Module._towupper_l = e.towupper_l, _iswdigit_l = Module._iswdigit_l = e.iswdigit_l, _iswalpha_l = Module._iswalpha_l = e.iswalpha_l, _iswupper_l = Module._iswupper_l = e.iswupper_l, _iswlower_l = Module._iswlower_l = e.iswlower_l, _iswprint_l = Module._iswprint_l = e.iswprint_l, _iswpunct_l = Module._iswpunct_l = e.iswpunct_l, _iswspace_l = Module._iswspace_l = e.iswspace_l, _iswxdigit_l = Module._iswxdigit_l = e.iswxdigit_l, _isdigit_l = Module._isdigit_l = e.isdigit_l, _isxdigit_l = Module._isxdigit_l = e.isxdigit_l, _toupper_l = Module._toupper_l = e.toupper_l, _tolower_l = Module._tolower_l = e.tolower_l, _drandom = Module._drandom = e.drandom, _quote_ident = Module._quote_ident = e.quote_ident, _textregexeq = Module._textregexeq = e.textregexeq, _text_substr = Module._text_substr = e.text_substr, _regexp_split_to_array = Module._regexp_split_to_array = e.regexp_split_to_array, _regclassin = Module._regclassin = e.regclassin, _regtypeout = Module._regtypeout = e.regtypeout, _regconfigout = Module._regconfigout = e.regconfigout, _pg_get_indexdef_columns_extended = Module._pg_get_indexdef_columns_extended = e.pg_get_indexdef_columns_extended, _pg_get_querydef = Module._pg_get_querydef = e.pg_get_querydef, _strcspn = Module._strcspn = e.strcspn, _generic_restriction_selectivity = Module._generic_restriction_selectivity = e.generic_restriction_selectivity, _genericcostestimate = Module._genericcostestimate = e.genericcostestimate, _tidin = Module._tidin = e.tidin, _tidout = Module._tidout = e.tidout, _timestamp_in = Module._timestamp_in = e.timestamp_in, _timestamp2timestamptz_safe = Module._timestamp2timestamptz_safe = e.timestamp2timestamptz_safe, _timestamptz2timestamp_safe = Module._timestamptz2timestamp_safe = e.timestamptz2timestamp_safe, _timestamp_eq = Module._timestamp_eq = e.timestamp_eq, _timestamp_lt = Module._timestamp_lt = e.timestamp_lt, _timestamp_gt = Module._timestamp_gt = e.timestamp_gt, _timestamp_le = Module._timestamp_le = e.timestamp_le, _timestamp_ge = Module._timestamp_ge = e.timestamp_ge, _timestamp_cmp_timestamptz = Module._timestamp_cmp_timestamptz = e.timestamp_cmp_timestamptz, _timestamptz_cmp_timestamp = Module._timestamptz_cmp_timestamp = e.timestamptz_cmp_timestamp, _interval_eq = Module._interval_eq = e.interval_eq, _interval_lt = Module._interval_lt = e.interval_lt, _interval_gt = Module._interval_gt = e.interval_gt, _interval_le = Module._interval_le = e.interval_le, _interval_ge = Module._interval_ge = e.interval_ge, _interval_cmp = Module._interval_cmp = e.interval_cmp, _timestamp_mi = Module._timestamp_mi = e.timestamp_mi, _interval_um = Module._interval_um = e.interval_um, _tsquery_requires_match = Module._tsquery_requires_match = e.tsquery_requires_match, _TS_execute_ternary = Module._TS_execute_ternary = e.TS_execute_ternary, _has_fn_opclass_options = Module._has_fn_opclass_options = e.has_fn_opclass_options, _uuid_in = Module._uuid_in = e.uuid_in, _uuid_out = Module._uuid_out = e.uuid_out, _uuid_cmp = Module._uuid_cmp = e.uuid_cmp, _gen_random_uuid = Module._gen_random_uuid = e.gen_random_uuid, _varbit_in = Module._varbit_in = e.varbit_in, _biteq = Module._biteq = e.biteq, _bitlt = Module._bitlt = e.bitlt, _bitle = Module._bitle = e.bitle, _bitgt = Module._bitgt = e.bitgt, _bitge = Module._bitge = e.bitge, _bitcmp = Module._bitcmp = e.bitcmp, _bitlength = Module._bitlength = e.bitlength, _bpchareq = Module._bpchareq = e.bpchareq, _bpcharlt = Module._bpcharlt = e.bpcharlt, _bpcharle = Module._bpcharle = e.bpcharle, _bpchargt = Module._bpchargt = e.bpchargt, _bpcharge = Module._bpcharge = e.bpcharge, _bpcharcmp = Module._bpcharcmp = e.bpcharcmp, _text_substr_no_len = Module._text_substr_no_len = e.text_substr_no_len, _texteq = Module._texteq = e.texteq, _text_lt = Module._text_lt = e.text_lt, _text_le = Module._text_le = e.text_le, _text_gt = Module._text_gt = e.text_gt, _text_ge = Module._text_ge = e.text_ge, _bttextcmp = Module._bttextcmp = e.bttextcmp, _btnametextcmp = Module._btnametextcmp = e.btnametextcmp, _bttextnamecmp = Module._bttextnamecmp = e.bttextnamecmp, _scan_identifier = Module._scan_identifier = e.scan_identifier, _to_hex32 = Module._to_hex32 = e.to_hex32, _text_left = Module._text_left = e.text_left, _text_right = Module._text_right = e.text_right, _text_reverse = Module._text_reverse = e.text_reverse, _varstr_levenshtein = Module._varstr_levenshtein = e.varstr_levenshtein, _wcslen = Module._wcslen = e.wcslen, _pg_xml_init = Module._pg_xml_init = e.pg_xml_init, _xml_ereport = Module._xml_ereport = e.xml_ereport, _pg_xml_done = Module._pg_xml_done = e.pg_xml_done, _pg_do_encoding_conversion = Module._pg_do_encoding_conversion = e.pg_do_encoding_conversion, _pg_xml_error_occurred = Module._pg_xml_error_occurred = e.pg_xml_error_occurred, _CreateCacheMemoryContext = Module._CreateCacheMemoryContext = e.CreateCacheMemoryContext, _cfunc_resolve_polymorphic_argtypes = Module._cfunc_resolve_polymorphic_argtypes = e.cfunc_resolve_polymorphic_argtypes, _get_typsubscript = Module._get_typsubscript = e.get_typsubscript, _CachedPlanAllowsSimpleValidityCheck = Module._CachedPlanAllowsSimpleValidityCheck = e.CachedPlanAllowsSimpleValidityCheck, _CachedPlanIsSimplyValid = Module._CachedPlanIsSimplyValid = e.CachedPlanIsSimplyValid, _GetCachedExpression = Module._GetCachedExpression = e.GetCachedExpression, _FreeCachedExpression = Module._FreeCachedExpression = e.FreeCachedExpression, _ReleaseAllPlanCacheRefsInOwner = Module._ReleaseAllPlanCacheRefsInOwner = e.ReleaseAllPlanCacheRefsInOwner, _SearchSysCache = Module._SearchSysCache = e.SearchSysCache, _lookup_rowtype_tupdesc_noerror = Module._lookup_rowtype_tupdesc_noerror = e.lookup_rowtype_tupdesc_noerror, _abort = Module._abort = e.abort, _in_error_recursion_trouble = Module._in_error_recursion_trouble = e.in_error_recursion_trouble, _pg_vfprintf = Module._pg_vfprintf = e.pg_vfprintf, _pgl_longjmp = Module._pgl_longjmp = e.pgl_longjmp, _openlog = Module._openlog = e.openlog, _syslog = Module._syslog = e.syslog, _GetErrorContextStack = Module._GetErrorContextStack = e.GetErrorContextStack, _initStringInfoExt = Module._initStringInfoExt = e.initStringInfoExt, _closelog = Module._closelog = e.closelog, _dlsym = Module._dlsym = e.dlsym, _dlopen = Module._dlopen = e.dlopen, _dlerror = Module._dlerror = e.dlerror, _dlclose = Module._dlclose = e.dlclose, _find_rendezvous_variable = Module._find_rendezvous_variable = e.find_rendezvous_variable, _CallerFInfoFunctionCall1 = Module._CallerFInfoFunctionCall1 = e.CallerFInfoFunctionCall1, _CallerFInfoFunctionCall2 = Module._CallerFInfoFunctionCall2 = e.CallerFInfoFunctionCall2, _FunctionCall0Coll = Module._FunctionCall0Coll = e.FunctionCall0Coll, _RelationNameGetTupleDesc = Module._RelationNameGetTupleDesc = e.RelationNameGetTupleDesc, _memcpy = Module._memcpy = e.memcpy, _hash_freeze = Module._hash_freeze = e.hash_freeze, _chdir = Module._chdir = e.chdir, _InitializeSessionUserIdStandalone = Module._InitializeSessionUserIdStandalone = e.InitializeSessionUserIdStandalone, _pg_bindtextdomain = Module._pg_bindtextdomain = e.pg_bindtextdomain, _pg_mblen = Module._pg_mblen = e.pg_mblen, _check_encoding_conversion_args = Module._check_encoding_conversion_args = e.check_encoding_conversion_args, _DefineCustomBoolVariable = Module._DefineCustomBoolVariable = e.DefineCustomBoolVariable, _DefineCustomIntVariable = Module._DefineCustomIntVariable = e.DefineCustomIntVariable, _DefineCustomRealVariable = Module._DefineCustomRealVariable = e.DefineCustomRealVariable, _DefineCustomStringVariable = Module._DefineCustomStringVariable = e.DefineCustomStringVariable, _DefineCustomEnumVariable = Module._DefineCustomEnumVariable = e.DefineCustomEnumVariable, _MarkGUCPrefixReserved = Module._MarkGUCPrefixReserved = e.MarkGUCPrefixReserved, _sampler_random_init_state = Module._sampler_random_init_state = e.sampler_random_init_state, _dsa_trim = Module._dsa_trim = e.dsa_trim, _MemoryContextUnregisterResetCallback = Module._MemoryContextUnregisterResetCallback = e.MemoryContextUnregisterResetCallback, _pchomp = Module._pchomp = e.pchomp, _PinPortal = Module._PinPortal = e.PinPortal, _UnpinPortal = Module._UnpinPortal = e.UnpinPortal, ___lshrti3 = Module.___lshrti3 = e.__lshrti3, _realpath = Module._realpath = e.realpath, _float_to_shortest_decimal_bufn = Module._float_to_shortest_decimal_bufn = e.float_to_shortest_decimal_bufn, _IsValidJsonNumber = Module._IsValidJsonNumber = e.IsValidJsonNumber, _pg_prng_uint64 = Module._pg_prng_uint64 = e.pg_prng_uint64, _makeStringInfoExt = Module._makeStringInfoExt = e.makeStringInfoExt, _pgl_getpwuid = Module._pgl_getpwuid = e.pgl_getpwuid, _getcwd = Module._getcwd = e.getcwd, _pthread_mutex_lock = Module._pthread_mutex_lock = e.pthread_mutex_lock, _localeconv = Module._localeconv = e.localeconv, _pthread_mutex_unlock = Module._pthread_mutex_unlock = e.pthread_mutex_unlock, _nanosleep = Module._nanosleep = e.nanosleep, _sigaction = Module._sigaction = e.sigaction, _strchrnul = Module._strchrnul = e.strchrnul, _snprintf = Module._snprintf = e.snprintf, _strerror_r = Module._strerror_r = e.strerror_r, _clear_setitimer = Module._clear_setitimer = e.clear_setitimer, _pgl_setPGliteActive = Module._pgl_setPGliteActive = e.pgl_setPGliteActive, _pgl_siglongjmp = Module._pgl_siglongjmp = e.pgl_siglongjmp, _pgl_set_system_fn = Module._pgl_set_system_fn = e.pgl_set_system_fn, _pgl_set_popen_fn = Module._pgl_set_popen_fn = e.pgl_set_popen_fn, _pgl_set_pclose_fn = Module._pgl_set_pclose_fn = e.pgl_set_pclose_fn, _pgl_run_atexit_funcs = Module._pgl_run_atexit_funcs = e.pgl_run_atexit_funcs, _pgl_freopen = Module._pgl_freopen = e.pgl_freopen, _fiprintf = Module._fiprintf = e.fiprintf, _pgl_set_use_native_sockets = Module._pgl_set_use_native_sockets = e.pgl_set_use_native_sockets, _socket = Module._socket = e.socket, _pgl_set_rw_cbs = Module._pgl_set_rw_cbs = e.pgl_set_rw_cbs, _fcntl = Module._fcntl = e.fcntl, _connect = Module._connect = e.connect, _vfprintf = Module._vfprintf = e.vfprintf, _pthread_key_create = Module._pthread_key_create = e.pthread_key_create, _pthread_getspecific = Module._pthread_getspecific = e.pthread_getspecific, _pthread_key_delete = Module._pthread_key_delete = e.pthread_key_delete, _pthread_setspecific = Module._pthread_setspecific = e.pthread_setspecific, _toupper = Module._toupper = e.toupper, _iconv_open = Module._iconv_open = e.iconv_open, _iconv_close = Module._iconv_close = e.iconv_close, _iconv = Module._iconv = e.iconv, _pthread_mutex_init = Module._pthread_mutex_init = e.pthread_mutex_init, _pthread_mutex_destroy = Module._pthread_mutex_destroy = e.pthread_mutex_destroy, _pthread_cond_init = Module._pthread_cond_init = e.pthread_cond_init, _pthread_cond_destroy = Module._pthread_cond_destroy = e.pthread_cond_destroy, _pthread_self = Module._pthread_self = e.pthread_self, _pthread_cond_wait = Module._pthread_cond_wait = e.pthread_cond_wait, _pthread_cond_signal = Module._pthread_cond_signal = e.pthread_cond_signal, _pthread_once = Module._pthread_once = e.pthread_once, ___cxa_atexit = Module.___cxa_atexit = e.__cxa_atexit, _fputs = Module._fputs = e.fputs, _vsnprintf = Module._vsnprintf = e.vsnprintf, ___small_fprintf = Module.___small_fprintf = e.__small_fprintf, _zcalloc = Module._zcalloc = e.zcalloc, _zcfree = Module._zcfree = e.zcfree, ___dynamic_cast = Module.___dynamic_cast = e.__dynamic_cast, ___cxa_pure_virtual = Module.___cxa_pure_virtual = e.__cxa_pure_virtual, _modf = Module._modf = e.modf, _localtime_r = Module._localtime_r = e.localtime_r, _strncat = Module._strncat = e.strncat, _munmap = Module._munmap = e.munmap, ___ctype_get_mb_cur_max = Module.___ctype_get_mb_cur_max = e.__ctype_get_mb_cur_max, ___ctype_tolower_loc = Module.___ctype_tolower_loc = e.__ctype_tolower_loc, ___ctype_toupper_loc = Module.___ctype_toupper_loc = e.__ctype_toupper_loc, _fdopen = Module._fdopen = e.fdopen, _sqrt = Module._sqrt = e.sqrt, _acosl = Module._acosl = e.acosl, _aligned_alloc = Module._aligned_alloc = e.aligned_alloc, _atan2l = Module._atan2l = e.atan2l, ___funcs_on_exit = e.__funcs_on_exit, _atexit = Module._atexit = e.atexit, ___cxa_finalize = Module.___cxa_finalize = e.__cxa_finalize, _btowc = Module._btowc = e.btowc, _clock = Module._clock = e.clock, _scalbn = Module._scalbn = e.scalbn, _cosl = Module._cosl = e.cosl, _dladdr = Module._dladdr = e.dladdr, ___dl_seterr = e.__dl_seterr, _duplocale = Module._duplocale = e.duplocale, __emscripten_find_dylib = e._emscripten_find_dylib, _memmove = Module._memmove = e.memmove, _memset = Module._memset = e.memset, _fchmod = Module._fchmod = e.fchmod, _fchmodat = Module._fchmodat = e.fchmodat, _fchown = Module._fchown = e.fchown, _fdopendir = Module._fdopendir = e.fdopendir, _fma = Module._fma = e.fma, _fmax = Module._fmax = e.fmax, _fmin = Module._fmin = e.fmin, _fputwc = Module._fputwc = e.fputwc, _ftell = Module._ftell = e.ftell, _getentropy = Module._getentropy = e.getentropy, _geteuid = Module._geteuid = e.geteuid, _getgid = Module._getgid = e.getgid, _mbtowc = Module._mbtowc = e.mbtowc, _getuid = Module._getuid = e.getuid, _getwc = Module._getwc = e.getwc, _gmtime = Module._gmtime = e.gmtime, _mbrtowc = Module._mbrtowc = e.mbrtowc, _ioctl = Module._ioctl = e.ioctl, _isalpha = Module._isalpha = e.isalpha, _isgraph = Module._isgraph = e.isgraph, _isspace = Module._isspace = e.isspace, _iswblank_l = Module._iswblank_l = e.iswblank_l, _iswcntrl_l = Module._iswcntrl_l = e.iswcntrl_l, _pthread_cond_broadcast = Module._pthread_cond_broadcast = e.pthread_cond_broadcast, _pthread_atfork = Module._pthread_atfork = e.pthread_atfork, _pthread_mutex_trylock = Module._pthread_mutex_trylock = e.pthread_mutex_trylock, _pthread_create = Module._pthread_create = e.pthread_create, _pthread_join = Module._pthread_join = e.pthread_join, _pthread_cond_timedwait = Module._pthread_cond_timedwait = e.pthread_cond_timedwait, _pthread_detach = Module._pthread_detach = e.pthread_detach, _link = Module._link = e.link, _llround = Module._llround = e.llround, _localtime = Module._localtime = e.localtime, _log2 = Module._log2 = e.log2, _logb = Module._logb = e.logb, _lround = Module._lround = e.lround, _mbrlen = Module._mbrlen = e.mbrlen, _mbsnrtowcs = Module._mbsnrtowcs = e.mbsnrtowcs, _mbsrtowcs = Module._mbsrtowcs = e.mbsrtowcs, _memmem = Module._memmem = e.memmem, _memrchr = Module._memrchr = e.memrchr, _emscripten_builtin_memalign = e.emscripten_builtin_memalign, _nextafter = Module._nextafter = e.nextafter, _nextafterf = Module._nextafterf = e.nextafterf, _ntohs = e.ntohs, _openat = Module._openat = e.openat, _pathconf = Module._pathconf = e.pathconf, _perror = Module._perror = e.perror, _iprintf = Module._iprintf = e.iprintf, ___small_printf = Module.___small_printf = e.__small_printf, _pthread_mutexattr_getprotocol = Module._pthread_mutexattr_getprotocol = e.pthread_mutexattr_getprotocol, _pthread_mutexattr_getpshared = Module._pthread_mutexattr_getpshared = e.pthread_mutexattr_getpshared, _pthread_mutexattr_getrobust = Module._pthread_mutexattr_getrobust = e.pthread_mutexattr_getrobust, _pthread_mutexattr_gettype = Module._pthread_mutexattr_gettype = e.pthread_mutexattr_gettype, _pthread_mutexattr_destroy = Module._pthread_mutexattr_destroy = e.pthread_mutexattr_destroy, _pthread_mutexattr_init = Module._pthread_mutexattr_init = e.pthread_mutexattr_init, _pthread_mutexattr_setprotocol = Module._pthread_mutexattr_setprotocol = e.pthread_mutexattr_setprotocol, _pthread_mutexattr_setpshared = Module._pthread_mutexattr_setpshared = e.pthread_mutexattr_setpshared, _pthread_mutexattr_settype = Module._pthread_mutexattr_settype = e.pthread_mutexattr_settype, _putchar = Module._putchar = e.putchar, _qsort = Module._qsort = e.qsort, _srand = Module._srand = e.srand, _rand = Module._rand = e.rand, _remainder = Module._remainder = e.remainder, _remove = Module._remove = e.remove, _remquo = Module._remquo = e.remquo, _round = Module._round = e.round, _roundf = Module._roundf = e.roundf, _select = Module._select = e.select, __emscripten_timeout = e._emscripten_timeout, _sinl = Module._sinl = e.sinl, _siprintf = Module._siprintf = e.siprintf, _sqrtl = Module._sqrtl = e.sqrtl, _vsscanf = Module._vsscanf = e.vsscanf, _statvfs = Module._statvfs = e.statvfs, _strcasecmp = Module._strcasecmp = e.strcasecmp, _strerror = Module._strerror = e.strerror, _strftime = Module._strftime = e.strftime, _strncasecmp = Module._strncasecmp = e.strncasecmp, ___floatsitf = Module.___floatsitf = e.__floatsitf, ___multf3 = Module.___multf3 = e.__multf3, ___addtf3 = Module.___addtf3 = e.__addtf3, ___extenddftf2 = Module.___extenddftf2 = e.__extenddftf2, ___getf2 = Module.___getf2 = e.__getf2, ___subtf3 = Module.___subtf3 = e.__subtf3, ___divtf3 = Module.___divtf3 = e.__divtf3, ___eqtf2 = Module.___eqtf2 = e.__eqtf2, ___letf2 = Module.___letf2 = e.__letf2, ___trunctfdf2 = Module.___trunctfdf2 = e.__trunctfdf2, _strtold = Module._strtold = e.strtold, _strtof_l = Module._strtof_l = e.strtof_l, _strtod_l = Module._strtod_l = e.strtod_l, _strtold_l = Module._strtold_l = e.strtold_l, _strtok = Module._strtok = e.strtok, _strtoull_l = Module._strtoull_l = e.strtoull_l, _strtoll_l = Module._strtoll_l = e.strtoll_l, _swprintf = Module._swprintf = e.swprintf, _tolower = Module._tolower = e.tolower, _trunc = Module._trunc = e.trunc, _ungetc = Module._ungetc = e.ungetc, _ungetwc = Module._ungetwc = e.ungetwc, _unlinkat = Module._unlinkat = e.unlinkat, _usleep = Module._usleep = e.usleep, _utimensat = Module._utimensat = e.utimensat, _vasprintf = Module._vasprintf = e.vasprintf, _wcrtomb = Module._wcrtomb = e.wcrtomb, _wcscoll_l = Module._wcscoll_l = e.wcscoll_l, _wcsnrtombs = Module._wcsnrtombs = e.wcsnrtombs, _wcstof = Module._wcstof = e.wcstof, _wcstod = Module._wcstod = e.wcstod, _wcstold = Module._wcstold = e.wcstold, _wcstoull = Module._wcstoull = e.wcstoull, _wcstoll = Module._wcstoll = e.wcstoll, _wcstoul = Module._wcstoul = e.wcstoul, _wcstol = Module._wcstol = e.wcstol, _wcsxfrm_l = Module._wcsxfrm_l = e.wcsxfrm_l, _wctob = Module._wctob = e.wctob, _wmemchr = Module._wmemchr = e.wmemchr, _wmemcmp = Module._wmemcmp = e.wmemcmp, _emscripten_get_sbrk_ptr = e.emscripten_get_sbrk_ptr, ___ashlti3 = Module.___ashlti3 = e.__ashlti3, ___lttf2 = Module.___lttf2 = e.__lttf2, _setThrew = e.setThrew, __emscripten_tempret_set = e._emscripten_tempret_set, __emscripten_tempret_get = e._emscripten_tempret_get, ___fixtfsi = Module.___fixtfsi = e.__fixtfsi, __emscripten_stack_restore = e._emscripten_stack_restore, __emscripten_stack_alloc = e._emscripten_stack_alloc, _emscripten_stack_get_current = e.emscripten_stack_get_current, ___cxa_decrement_exception_refcount = Module.___cxa_decrement_exception_refcount = e.__cxa_decrement_exception_refcount, ___cxa_increment_exception_refcount = Module.___cxa_increment_exception_refcount = e.__cxa_increment_exception_refcount, ___cxa_bad_cast = Module.___cxa_bad_cast = e.__cxa_bad_cast, ___cxa_bad_typeid = Module.___cxa_bad_typeid = e.__cxa_bad_typeid, ___cxa_allocate_exception = Module.___cxa_allocate_exception = e.__cxa_allocate_exception, ___cxa_free_exception = Module.___cxa_free_exception = e.__cxa_free_exception, ___cxa_init_primary_exception = Module.___cxa_init_primary_exception = e.__cxa_init_primary_exception, ___cxa_get_exception_ptr = Module.___cxa_get_exception_ptr = e.__cxa_get_exception_ptr, _recvfrom = Module._recvfrom = e.recvfrom, _sendto = Module._sendto = e.sendto, ___stack_pointer = Module.___stack_pointer = e.__stack_pointer, ___memory_base = Module.___memory_base = e.__memory_base.value, _LocalBufferBlockPointers = Module._LocalBufferBlockPointers = e.LocalBufferBlockPointers.value, _BufferBlocks = Module._BufferBlocks = e.BufferBlocks.value, _wal_level = Module._wal_level = e.wal_level.value, _CurrentMemoryContext = Module._CurrentMemoryContext = e.CurrentMemoryContext.value, _SnapshotAnyData = Module._SnapshotAnyData = e.SnapshotAnyData.value, _debug_query_string = Module._debug_query_string = e.debug_query_string.value, _maintenance_work_mem = Module._maintenance_work_mem = e.maintenance_work_mem.value, ___table_base = Module.___table_base = e.__table_base.value, __indirect_function_table = wasmTable = e.__indirect_function_table, _CritSectionCount = Module._CritSectionCount = e.CritSectionCount.value, _InterruptPending = Module._InterruptPending = e.InterruptPending.value, _ParallelWorkerNumber = Module._ParallelWorkerNumber = e.ParallelWorkerNumber.value, _pg_number_of_ones = Module._pg_number_of_ones = e.pg_number_of_ones.value, _TopMemoryContext = Module._TopMemoryContext = e.TopMemoryContext.value, _MainLWLockArray = Module._MainLWLockArray = e.MainLWLockArray.value, _CurrentResourceOwner = Module._CurrentResourceOwner = e.CurrentResourceOwner.value, _MyBackendType = Module._MyBackendType = e.MyBackendType.value, _work_mem = Module._work_mem = e.work_mem.value, _pg_global_prng_state = Module._pg_global_prng_state = e.pg_global_prng_state.value, _NBuffers = Module._NBuffers = e.NBuffers.value, _XactIsoLevel = Module._XactIsoLevel = e.XactIsoLevel.value, _MyDatabaseId = Module._MyDatabaseId = e.MyDatabaseId.value, _MyDatabaseTableSpace = Module._MyDatabaseTableSpace = e.MyDatabaseTableSpace.value, _TTSOpsBufferHeapTuple = Module._TTSOpsBufferHeapTuple = e.TTSOpsBufferHeapTuple.value, _RecentXmin = Module._RecentXmin = e.RecentXmin.value, _bsysscan = Module._bsysscan = e.bsysscan.value, _CheckXidAlive = Module._CheckXidAlive = e.CheckXidAlive.value, _TTSOpsHeapTuple = Module._TTSOpsHeapTuple = e.TTSOpsHeapTuple.value, _pgWalUsage = Module._pgWalUsage = e.pgWalUsage.value, _pgBufferUsage = Module._pgBufferUsage = e.pgBufferUsage.value, _error_context_stack = Module._error_context_stack = e.error_context_stack.value, _MyLatch = Module._MyLatch = e.MyLatch.value, _SnapshotSelfData = Module._SnapshotSelfData = e.SnapshotSelfData.value, ___THREW__ = Module.___THREW__ = e.__THREW__.value, ___threwValue = Module.___threwValue = e.__threwValue.value, _PG_exception_stack = Module._PG_exception_stack = e.PG_exception_stack.value, _TTSOpsVirtual = Module._TTSOpsVirtual = e.TTSOpsVirtual.value, _GUC_check_errdetail_string = Module._GUC_check_errdetail_string = e.GUC_check_errdetail_string.value, _MyProc = Module._MyProc = e.MyProc.value, _TransamVariables = Module._TransamVariables = e.TransamVariables.value, _TopTransactionContext = Module._TopTransactionContext = e.TopTransactionContext.value, _InterruptHoldoffCount = Module._InterruptHoldoffCount = e.InterruptHoldoffCount.value, _MyProcPid = Module._MyProcPid = e.MyProcPid.value, _RmgrTable = Module._RmgrTable = e.RmgrTable.value, _process_shared_preload_libraries_in_progress = Module._process_shared_preload_libraries_in_progress = e.process_shared_preload_libraries_in_progress.value, _wal_segment_size = Module._wal_segment_size = e.wal_segment_size.value, _XactReadOnly = Module._XactReadOnly = e.XactReadOnly.value, _XactDeferrable = Module._XactDeferrable = e.XactDeferrable.value, _TopTransactionResourceOwner = Module._TopTransactionResourceOwner = e.TopTransactionResourceOwner.value, _IsBinaryUpgrade = Module._IsBinaryUpgrade = e.IsBinaryUpgrade.value, _arch_module_check_errdetail_string = Module._arch_module_check_errdetail_string = e.arch_module_check_errdetail_string.value, _stdout = Module._stdout = e.stdout.value, _stdin = Module._stdin = e.stdin.value, _creating_extension = Module._creating_extension = e.creating_extension.value, _object_access_hook = Module._object_access_hook = e.object_access_hook.value, _InvalidObjectAddress = Module._InvalidObjectAddress = e.InvalidObjectAddress.value, _check_function_bodies = Module._check_function_bodies = e.check_function_bodies.value, _post_parse_analyze_hook = Module._post_parse_analyze_hook = e.post_parse_analyze_hook.value, _ScanKeywords = Module._ScanKeywords = e.ScanKeywords.value, _None_Receiver = Module._None_Receiver = e.None_Receiver.value, _explain_per_plan_hook = Module._explain_per_plan_hook = e.explain_per_plan_hook.value, _explain_get_index_name_hook = Module._explain_get_index_name_hook = e.explain_get_index_name_hook.value, _explain_per_node_hook = Module._explain_per_node_hook = e.explain_per_node_hook.value, _CacheMemoryContext = Module._CacheMemoryContext = e.CacheMemoryContext.value, _SPI_processed = Module._SPI_processed = e.SPI_processed.value, _SPI_tuptable = Module._SPI_tuptable = e.SPI_tuptable.value, _TTSOpsMinimalTuple = Module._TTSOpsMinimalTuple = e.TTSOpsMinimalTuple.value, _check_password_hook = Module._check_password_hook = e.check_password_hook.value, _ConfigReloadPending = Module._ConfigReloadPending = e.ConfigReloadPending.value, _max_parallel_maintenance_workers = Module._max_parallel_maintenance_workers = e.max_parallel_maintenance_workers.value, _DateStyle = Module._DateStyle = e.DateStyle.value, _ExecutorStart_hook = Module._ExecutorStart_hook = e.ExecutorStart_hook.value, _ExecutorRun_hook = Module._ExecutorRun_hook = e.ExecutorRun_hook.value, _ExecutorFinish_hook = Module._ExecutorFinish_hook = e.ExecutorFinish_hook.value, _ExecutorEnd_hook = Module._ExecutorEnd_hook = e.ExecutorEnd_hook.value, _ExecutorCheckPerms_hook = Module._ExecutorCheckPerms_hook = e.ExecutorCheckPerms_hook.value, _SPI_result = Module._SPI_result = e.SPI_result.value, _stderr = Module._stderr = e.stderr.value, _MyProcPort = Module._MyProcPort = e.MyProcPort.value, _ClientAuthentication_hook = Module._ClientAuthentication_hook = e.ClientAuthentication_hook.value, _set_rel_pathlist_hook = Module._set_rel_pathlist_hook = e.set_rel_pathlist_hook.value, _cpu_tuple_cost = Module._cpu_tuple_cost = e.cpu_tuple_cost.value, _cpu_operator_cost = Module._cpu_operator_cost = e.cpu_operator_cost.value, _seq_page_cost = Module._seq_page_cost = e.seq_page_cost.value, _enable_seqscan = Module._enable_seqscan = e.enable_seqscan.value, _join_path_setup_hook = Module._join_path_setup_hook = e.join_path_setup_hook.value, _planner_hook = Module._planner_hook = e.planner_hook.value, _planner_setup_hook = Module._planner_setup_hook = e.planner_setup_hook.value, _planner_shutdown_hook = Module._planner_shutdown_hook = e.planner_shutdown_hook.value, _build_simple_rel_hook = Module._build_simple_rel_hook = e.build_simple_rel_hook.value, _joinrel_setup_hook = Module._joinrel_setup_hook = e.joinrel_setup_hook.value, _QueryCancelPending = Module._QueryCancelPending = e.QueryCancelPending.value, _ShutdownRequestPending = Module._ShutdownRequestPending = e.ShutdownRequestPending.value, _MyStartTime = Module._MyStartTime = e.MyStartTime.value, _cluster_name = Module._cluster_name = e.cluster_name.value, _ProcDiePending = Module._ProcDiePending = e.ProcDiePending.value, _application_name = Module._application_name = e.application_name.value, _row_security_policy_hook_restrictive = Module._row_security_policy_hook_restrictive = e.row_security_policy_hook_restrictive.value, _row_security_policy_hook_permissive = Module._row_security_policy_hook_permissive = e.row_security_policy_hook_permissive.value, _BufferDescriptors = Module._BufferDescriptors = e.BufferDescriptors.value, _shmem_startup_hook = Module._shmem_startup_hook = e.shmem_startup_hook.value, _ProcessUtility_hook = Module._ProcessUtility_hook = e.ProcessUtility_hook.value, _IntervalStyle = Module._IntervalStyle = e.IntervalStyle.value, _extra_float_digits = Module._extra_float_digits = e.extra_float_digits.value, _ScanKeywordCategories = Module._ScanKeywordCategories = e.ScanKeywordCategories.value, _pg_crc32_table = Module._pg_crc32_table = e.pg_crc32_table.value, _shmem_request_hook = Module._shmem_request_hook = e.shmem_request_hook.value, _z_errmsg = Module._z_errmsg = e.z_errmsg.value, __length_code = Module.__length_code = e._length_code.value, __dist_code = Module.__dist_code = e._dist_code.value, ___heap_base = e.__heap_base.value;
  }
  var wasmImports = { __assert_fail: ___assert_fail, __call_sighandler: ___call_sighandler, __cxa_begin_catch: ___cxa_begin_catch, __cxa_current_primary_exception: ___cxa_current_primary_exception, __cxa_end_catch: ___cxa_end_catch, __cxa_find_matching_catch_2: ___cxa_find_matching_catch_2, __cxa_find_matching_catch_3: ___cxa_find_matching_catch_3, __cxa_rethrow: ___cxa_rethrow, __cxa_rethrow_primary_exception: ___cxa_rethrow_primary_exception, __cxa_throw: ___cxa_throw, __cxa_uncaught_exceptions: ___cxa_uncaught_exceptions, __resumeException: ___resumeException, __syscall_accept4: ___syscall_accept4, __syscall_bind: ___syscall_bind, __syscall_chdir: ___syscall_chdir, __syscall_chmod: ___syscall_chmod, __syscall_connect: ___syscall_connect, __syscall_dup: ___syscall_dup, __syscall_dup3: ___syscall_dup3, __syscall_faccessat: ___syscall_faccessat, __syscall_fadvise64: ___syscall_fadvise64, __syscall_fallocate: ___syscall_fallocate, __syscall_fchmod: ___syscall_fchmod, __syscall_fchmodat2: ___syscall_fchmodat2, __syscall_fchown32: ___syscall_fchown32, __syscall_fchownat: ___syscall_fchownat, __syscall_fcntl64: ___syscall_fcntl64, __syscall_fdatasync: ___syscall_fdatasync, __syscall_fstat64: ___syscall_fstat64, __syscall_ftruncate64: ___syscall_ftruncate64, __syscall_getcwd: ___syscall_getcwd, __syscall_getdents64: ___syscall_getdents64, __syscall_getegid32: ___syscall_getegid32, __syscall_geteuid32: ___syscall_geteuid32, __syscall_getgid32: ___syscall_getgid32, __syscall_getsockname: ___syscall_getsockname, __syscall_getsockopt: ___syscall_getsockopt, __syscall_getuid32: ___syscall_getuid32, __syscall_ioctl: ___syscall_ioctl, __syscall_linkat: ___syscall_linkat, __syscall_listen: ___syscall_listen, __syscall_lstat64: ___syscall_lstat64, __syscall_mkdirat: ___syscall_mkdirat, __syscall_newfstatat: ___syscall_newfstatat, __syscall_openat: ___syscall_openat, __syscall_pipe2: ___syscall_pipe2, __syscall_poll: ___syscall_poll, __syscall_poll_nonblocking: ___syscall_poll_nonblocking, __syscall_readlinkat: ___syscall_readlinkat, __syscall_recvfrom: ___syscall_recvfrom, __syscall_renameat: ___syscall_renameat, __syscall_rmdir: ___syscall_rmdir, __syscall_sendto: ___syscall_sendto, __syscall_setsockopt: ___syscall_setsockopt, __syscall_socket: ___syscall_socket, __syscall_stat64: ___syscall_stat64, __syscall_statfs64: ___syscall_statfs64, __syscall_symlinkat: ___syscall_symlinkat, __syscall_truncate64: ___syscall_truncate64, __syscall_umask: ___syscall_umask, __syscall_unlinkat: ___syscall_unlinkat, __syscall_utimensat: ___syscall_utimensat, _abort_js: __abort_js, _dlopen_js: __dlopen_js, _dlsym_js: __dlsym_js, _emscripten_runtime_keepalive_clear: __emscripten_runtime_keepalive_clear, _emscripten_throw_longjmp: __emscripten_throw_longjmp, _gmtime_js: __gmtime_js, _localtime_js: __localtime_js, _mmap_js: __mmap_js, _munmap_js: __munmap_js, _setitimer_js: __setitimer_js, _tzset_js: __tzset_js, clock_time_get: _clock_time_get, emscripten_date_now: _emscripten_date_now, emscripten_force_exit: _emscripten_force_exit, emscripten_get_heap_max: _emscripten_get_heap_max, emscripten_get_now: _emscripten_get_now, emscripten_resize_heap: _emscripten_resize_heap, environ_get: _environ_get, environ_sizes_get: _environ_sizes_get, exit: _exit, fd_close: _fd_close, fd_fdstat_get: _fd_fdstat_get, fd_pread: _fd_pread, fd_pwrite: _fd_pwrite, fd_read: _fd_read, fd_seek: _fd_seek, fd_sync: _fd_sync, fd_write: _fd_write, getTempRet0: _getTempRet0, getaddrinfo: _getaddrinfo, getnameinfo: _getnameinfo, invoke_di, invoke_i, invoke_id, invoke_ii, invoke_iii, invoke_iiii, invoke_iiiii, invoke_iiiiii, invoke_iiiiiii, invoke_iiiiiiii, invoke_iiiiiiiii, invoke_iiiiiiiiii, invoke_iiiiiiiiiii, invoke_iiiiiiiiiiiiii, invoke_iiiiiiiiiiiiiiiiii, invoke_iiiiiji, invoke_iiiij, invoke_iiij, invoke_iiijjjj, invoke_iij, invoke_iiji, invoke_iijii, invoke_iijj, invoke_iijjjj, invoke_ij, invoke_ijii, invoke_ijiiiii, invoke_ijiiiiii, invoke_ijj, invoke_ijji, invoke_j, invoke_ji, invoke_jii, invoke_jiii, invoke_jiiii, invoke_jiiiii, invoke_jiiiiii, invoke_jiiiiiiiii, invoke_jiij, invoke_jiijj, invoke_jiijjj, invoke_jiijjjj, invoke_jiji, invoke_jjii, invoke_jjiiiii, invoke_v, invoke_vi, invoke_vii, invoke_viii, invoke_viiii, invoke_viiiii, invoke_viiiiii, invoke_viiiiiii, invoke_viiiiiiii, invoke_viiiiiiiii, invoke_viiiiiiiiii, invoke_viiiiiiiiiiii, invoke_viiiiiiiiiiiii, invoke_viiiij, invoke_viiiji, invoke_viij, invoke_viiji, invoke_viijii, invoke_viijiiii, invoke_vij, invoke_viji, invoke_vijiji, invoke_vijjii, invoke_vj, invoke_vji, invoke_vjii, invoke_vjjii, memory: wasmMemory, proc_exit: _proc_exit, random_get: _random_get, sched_yield: _sched_yield, setTempRet0: _setTempRet0 };
  function invoke_ii(e, t2) {
    var _2 = stackSave();
    try {
      return getWasmTableEntry(e)(t2);
    } catch (r) {
      if (stackRestore(_2), !(r instanceof EmscriptenEH)) throw r;
      _setThrew(1, 0);
    }
  }
  function invoke_vij(e, t2, _2) {
    var r = stackSave();
    try {
      getWasmTableEntry(e)(t2, _2);
    } catch (n) {
      if (stackRestore(r), !(n instanceof EmscriptenEH)) throw n;
      _setThrew(1, 0);
    }
  }
  function invoke_viiiii(e, t2, _2, r, n, a) {
    var i = stackSave();
    try {
      getWasmTableEntry(e)(t2, _2, r, n, a);
    } catch (l) {
      if (stackRestore(i), !(l instanceof EmscriptenEH)) throw l;
      _setThrew(1, 0);
    }
  }
  function invoke_vi(e, t2) {
    var _2 = stackSave();
    try {
      getWasmTableEntry(e)(t2);
    } catch (r) {
      if (stackRestore(_2), !(r instanceof EmscriptenEH)) throw r;
      _setThrew(1, 0);
    }
  }
  function invoke_v(e) {
    var t2 = stackSave();
    try {
      getWasmTableEntry(e)();
    } catch (_2) {
      if (stackRestore(t2), !(_2 instanceof EmscriptenEH)) throw _2;
      _setThrew(1, 0);
    }
  }
  function invoke_iii(e, t2, _2) {
    var r = stackSave();
    try {
      return getWasmTableEntry(e)(t2, _2);
    } catch (n) {
      if (stackRestore(r), !(n instanceof EmscriptenEH)) throw n;
      _setThrew(1, 0);
    }
  }
  function invoke_viii(e, t2, _2, r) {
    var n = stackSave();
    try {
      getWasmTableEntry(e)(t2, _2, r);
    } catch (a) {
      if (stackRestore(n), !(a instanceof EmscriptenEH)) throw a;
      _setThrew(1, 0);
    }
  }
  function invoke_iiii(e, t2, _2, r) {
    var n = stackSave();
    try {
      return getWasmTableEntry(e)(t2, _2, r);
    } catch (a) {
      if (stackRestore(n), !(a instanceof EmscriptenEH)) throw a;
      _setThrew(1, 0);
    }
  }
  function invoke_jii(e, t2, _2) {
    var r = stackSave();
    try {
      return getWasmTableEntry(e)(t2, _2);
    } catch (n) {
      if (stackRestore(r), !(n instanceof EmscriptenEH)) throw n;
      return _setThrew(1, 0), 0n;
    }
  }
  function invoke_iiiii(e, t2, _2, r, n) {
    var a = stackSave();
    try {
      return getWasmTableEntry(e)(t2, _2, r, n);
    } catch (i) {
      if (stackRestore(a), !(i instanceof EmscriptenEH)) throw i;
      _setThrew(1, 0);
    }
  }
  function invoke_i(e) {
    var t2 = stackSave();
    try {
      return getWasmTableEntry(e)();
    } catch (_2) {
      if (stackRestore(t2), !(_2 instanceof EmscriptenEH)) throw _2;
      _setThrew(1, 0);
    }
  }
  function invoke_vii(e, t2, _2) {
    var r = stackSave();
    try {
      getWasmTableEntry(e)(t2, _2);
    } catch (n) {
      if (stackRestore(r), !(n instanceof EmscriptenEH)) throw n;
      _setThrew(1, 0);
    }
  }
  function invoke_ji(e, t2) {
    var _2 = stackSave();
    try {
      return getWasmTableEntry(e)(t2);
    } catch (r) {
      if (stackRestore(_2), !(r instanceof EmscriptenEH)) throw r;
      return _setThrew(1, 0), 0n;
    }
  }
  function invoke_jiiiiiiiii(e, t2, _2, r, n, a, i, l, o3, s2) {
    var c2 = stackSave();
    try {
      return getWasmTableEntry(e)(t2, _2, r, n, a, i, l, o3, s2);
    } catch (p2) {
      if (stackRestore(c2), !(p2 instanceof EmscriptenEH)) throw p2;
      return _setThrew(1, 0), 0n;
    }
  }
  function invoke_jiiiiii(e, t2, _2, r, n, a, i) {
    var l = stackSave();
    try {
      return getWasmTableEntry(e)(t2, _2, r, n, a, i);
    } catch (o3) {
      if (stackRestore(l), !(o3 instanceof EmscriptenEH)) throw o3;
      return _setThrew(1, 0), 0n;
    }
  }
  function invoke_vji(e, t2, _2) {
    var r = stackSave();
    try {
      getWasmTableEntry(e)(t2, _2);
    } catch (n) {
      if (stackRestore(r), !(n instanceof EmscriptenEH)) throw n;
      _setThrew(1, 0);
    }
  }
  function invoke_viiji(e, t2, _2, r, n) {
    var a = stackSave();
    try {
      getWasmTableEntry(e)(t2, _2, r, n);
    } catch (i) {
      if (stackRestore(a), !(i instanceof EmscriptenEH)) throw i;
      _setThrew(1, 0);
    }
  }
  function invoke_iiiij(e, t2, _2, r, n) {
    var a = stackSave();
    try {
      return getWasmTableEntry(e)(t2, _2, r, n);
    } catch (i) {
      if (stackRestore(a), !(i instanceof EmscriptenEH)) throw i;
      _setThrew(1, 0);
    }
  }
  function invoke_iiiiiiiiiiiiii(e, t2, _2, r, n, a, i, l, o3, s2, c2, p2, d, u3) {
    var f = stackSave();
    try {
      return getWasmTableEntry(e)(t2, _2, r, n, a, i, l, o3, s2, c2, p2, d, u3);
    } catch (m3) {
      if (stackRestore(f), !(m3 instanceof EmscriptenEH)) throw m3;
      _setThrew(1, 0);
    }
  }
  function invoke_vijiji(e, t2, _2, r, n, a) {
    var i = stackSave();
    try {
      getWasmTableEntry(e)(t2, _2, r, n, a);
    } catch (l) {
      if (stackRestore(i), !(l instanceof EmscriptenEH)) throw l;
      _setThrew(1, 0);
    }
  }
  function invoke_viji(e, t2, _2, r) {
    var n = stackSave();
    try {
      getWasmTableEntry(e)(t2, _2, r);
    } catch (a) {
      if (stackRestore(n), !(a instanceof EmscriptenEH)) throw a;
      _setThrew(1, 0);
    }
  }
  function invoke_iiiiii(e, t2, _2, r, n, a) {
    var i = stackSave();
    try {
      return getWasmTableEntry(e)(t2, _2, r, n, a);
    } catch (l) {
      if (stackRestore(i), !(l instanceof EmscriptenEH)) throw l;
      _setThrew(1, 0);
    }
  }
  function invoke_viiii(e, t2, _2, r, n) {
    var a = stackSave();
    try {
      getWasmTableEntry(e)(t2, _2, r, n);
    } catch (i) {
      if (stackRestore(a), !(i instanceof EmscriptenEH)) throw i;
      _setThrew(1, 0);
    }
  }
  function invoke_iiiiiiiii(e, t2, _2, r, n, a, i, l, o3) {
    var s2 = stackSave();
    try {
      return getWasmTableEntry(e)(t2, _2, r, n, a, i, l, o3);
    } catch (c2) {
      if (stackRestore(s2), !(c2 instanceof EmscriptenEH)) throw c2;
      _setThrew(1, 0);
    }
  }
  function invoke_viiiiii(e, t2, _2, r, n, a, i) {
    var l = stackSave();
    try {
      getWasmTableEntry(e)(t2, _2, r, n, a, i);
    } catch (o3) {
      if (stackRestore(l), !(o3 instanceof EmscriptenEH)) throw o3;
      _setThrew(1, 0);
    }
  }
  function invoke_iij(e, t2, _2) {
    var r = stackSave();
    try {
      return getWasmTableEntry(e)(t2, _2);
    } catch (n) {
      if (stackRestore(r), !(n instanceof EmscriptenEH)) throw n;
      _setThrew(1, 0);
    }
  }
  function invoke_iiiiiiiiiiiiiiiiii(e, t2, _2, r, n, a, i, l, o3, s2, c2, p2, d, u3, f, m3, S2, b2) {
    var k2 = stackSave();
    try {
      return getWasmTableEntry(e)(t2, _2, r, n, a, i, l, o3, s2, c2, p2, d, u3, f, m3, S2, b2);
    } catch (P4) {
      if (stackRestore(k2), !(P4 instanceof EmscriptenEH)) throw P4;
      _setThrew(1, 0);
    }
  }
  function invoke_jiij(e, t2, _2, r) {
    var n = stackSave();
    try {
      return getWasmTableEntry(e)(t2, _2, r);
    } catch (a) {
      if (stackRestore(n), !(a instanceof EmscriptenEH)) throw a;
      return _setThrew(1, 0), 0n;
    }
  }
  function invoke_iiiiiii(e, t2, _2, r, n, a, i) {
    var l = stackSave();
    try {
      return getWasmTableEntry(e)(t2, _2, r, n, a, i);
    } catch (o3) {
      if (stackRestore(l), !(o3 instanceof EmscriptenEH)) throw o3;
      _setThrew(1, 0);
    }
  }
  function invoke_vj(e, t2) {
    var _2 = stackSave();
    try {
      getWasmTableEntry(e)(t2);
    } catch (r) {
      if (stackRestore(_2), !(r instanceof EmscriptenEH)) throw r;
      _setThrew(1, 0);
    }
  }
  function invoke_viiiij(e, t2, _2, r, n, a) {
    var i = stackSave();
    try {
      getWasmTableEntry(e)(t2, _2, r, n, a);
    } catch (l) {
      if (stackRestore(i), !(l instanceof EmscriptenEH)) throw l;
      _setThrew(1, 0);
    }
  }
  function invoke_iiiiiiiiii(e, t2, _2, r, n, a, i, l, o3, s2) {
    var c2 = stackSave();
    try {
      return getWasmTableEntry(e)(t2, _2, r, n, a, i, l, o3, s2);
    } catch (p2) {
      if (stackRestore(c2), !(p2 instanceof EmscriptenEH)) throw p2;
      _setThrew(1, 0);
    }
  }
  function invoke_jiijjjj(e, t2, _2, r, n, a, i) {
    var l = stackSave();
    try {
      return getWasmTableEntry(e)(t2, _2, r, n, a, i);
    } catch (o3) {
      if (stackRestore(l), !(o3 instanceof EmscriptenEH)) throw o3;
      return _setThrew(1, 0), 0n;
    }
  }
  function invoke_jiijjj(e, t2, _2, r, n, a) {
    var i = stackSave();
    try {
      return getWasmTableEntry(e)(t2, _2, r, n, a);
    } catch (l) {
      if (stackRestore(i), !(l instanceof EmscriptenEH)) throw l;
      return _setThrew(1, 0), 0n;
    }
  }
  function invoke_viij(e, t2, _2, r) {
    var n = stackSave();
    try {
      getWasmTableEntry(e)(t2, _2, r);
    } catch (a) {
      if (stackRestore(n), !(a instanceof EmscriptenEH)) throw a;
      _setThrew(1, 0);
    }
  }
  function invoke_viiiiiiii(e, t2, _2, r, n, a, i, l, o3) {
    var s2 = stackSave();
    try {
      getWasmTableEntry(e)(t2, _2, r, n, a, i, l, o3);
    } catch (c2) {
      if (stackRestore(s2), !(c2 instanceof EmscriptenEH)) throw c2;
      _setThrew(1, 0);
    }
  }
  function invoke_viiiiiiiiii(e, t2, _2, r, n, a, i, l, o3, s2, c2) {
    var p2 = stackSave();
    try {
      getWasmTableEntry(e)(t2, _2, r, n, a, i, l, o3, s2, c2);
    } catch (d) {
      if (stackRestore(p2), !(d instanceof EmscriptenEH)) throw d;
      _setThrew(1, 0);
    }
  }
  function invoke_jiii(e, t2, _2, r) {
    var n = stackSave();
    try {
      return getWasmTableEntry(e)(t2, _2, r);
    } catch (a) {
      if (stackRestore(n), !(a instanceof EmscriptenEH)) throw a;
      return _setThrew(1, 0), 0n;
    }
  }
  function invoke_iiji(e, t2, _2, r) {
    var n = stackSave();
    try {
      return getWasmTableEntry(e)(t2, _2, r);
    } catch (a) {
      if (stackRestore(n), !(a instanceof EmscriptenEH)) throw a;
      _setThrew(1, 0);
    }
  }
  function invoke_iijjjj(e, t2, _2, r, n, a) {
    var i = stackSave();
    try {
      return getWasmTableEntry(e)(t2, _2, r, n, a);
    } catch (l) {
      if (stackRestore(i), !(l instanceof EmscriptenEH)) throw l;
      _setThrew(1, 0);
    }
  }
  function invoke_iiijjjj(e, t2, _2, r, n, a, i) {
    var l = stackSave();
    try {
      return getWasmTableEntry(e)(t2, _2, r, n, a, i);
    } catch (o3) {
      if (stackRestore(l), !(o3 instanceof EmscriptenEH)) throw o3;
      _setThrew(1, 0);
    }
  }
  function invoke_viiiiiii(e, t2, _2, r, n, a, i, l) {
    var o3 = stackSave();
    try {
      getWasmTableEntry(e)(t2, _2, r, n, a, i, l);
    } catch (s2) {
      if (stackRestore(o3), !(s2 instanceof EmscriptenEH)) throw s2;
      _setThrew(1, 0);
    }
  }
  function invoke_viiiji(e, t2, _2, r, n, a) {
    var i = stackSave();
    try {
      getWasmTableEntry(e)(t2, _2, r, n, a);
    } catch (l) {
      if (stackRestore(i), !(l instanceof EmscriptenEH)) throw l;
      _setThrew(1, 0);
    }
  }
  function invoke_iiiiiiii(e, t2, _2, r, n, a, i, l) {
    var o3 = stackSave();
    try {
      return getWasmTableEntry(e)(t2, _2, r, n, a, i, l);
    } catch (s2) {
      if (stackRestore(o3), !(s2 instanceof EmscriptenEH)) throw s2;
      _setThrew(1, 0);
    }
  }
  function invoke_iijj(e, t2, _2, r) {
    var n = stackSave();
    try {
      return getWasmTableEntry(e)(t2, _2, r);
    } catch (a) {
      if (stackRestore(n), !(a instanceof EmscriptenEH)) throw a;
      _setThrew(1, 0);
    }
  }
  function invoke_jiiii(e, t2, _2, r, n) {
    var a = stackSave();
    try {
      return getWasmTableEntry(e)(t2, _2, r, n);
    } catch (i) {
      if (stackRestore(a), !(i instanceof EmscriptenEH)) throw i;
      return _setThrew(1, 0), 0n;
    }
  }
  function invoke_iiij(e, t2, _2, r) {
    var n = stackSave();
    try {
      return getWasmTableEntry(e)(t2, _2, r);
    } catch (a) {
      if (stackRestore(n), !(a instanceof EmscriptenEH)) throw a;
      _setThrew(1, 0);
    }
  }
  function invoke_iijii(e, t2, _2, r, n) {
    var a = stackSave();
    try {
      return getWasmTableEntry(e)(t2, _2, r, n);
    } catch (i) {
      if (stackRestore(a), !(i instanceof EmscriptenEH)) throw i;
      _setThrew(1, 0);
    }
  }
  function invoke_jiiiii(e, t2, _2, r, n, a) {
    var i = stackSave();
    try {
      return getWasmTableEntry(e)(t2, _2, r, n, a);
    } catch (l) {
      if (stackRestore(i), !(l instanceof EmscriptenEH)) throw l;
      return _setThrew(1, 0), 0n;
    }
  }
  function invoke_j(e) {
    var t2 = stackSave();
    try {
      return getWasmTableEntry(e)();
    } catch (_2) {
      if (stackRestore(t2), !(_2 instanceof EmscriptenEH)) throw _2;
      return _setThrew(1, 0), 0n;
    }
  }
  function invoke_vjjii(e, t2, _2, r, n) {
    var a = stackSave();
    try {
      getWasmTableEntry(e)(t2, _2, r, n);
    } catch (i) {
      if (stackRestore(a), !(i instanceof EmscriptenEH)) throw i;
      _setThrew(1, 0);
    }
  }
  function invoke_ijji(e, t2, _2, r) {
    var n = stackSave();
    try {
      return getWasmTableEntry(e)(t2, _2, r);
    } catch (a) {
      if (stackRestore(n), !(a instanceof EmscriptenEH)) throw a;
      _setThrew(1, 0);
    }
  }
  function invoke_viiiiiiiii(e, t2, _2, r, n, a, i, l, o3, s2) {
    var c2 = stackSave();
    try {
      getWasmTableEntry(e)(t2, _2, r, n, a, i, l, o3, s2);
    } catch (p2) {
      if (stackRestore(c2), !(p2 instanceof EmscriptenEH)) throw p2;
      _setThrew(1, 0);
    }
  }
  function invoke_jiijj(e, t2, _2, r, n) {
    var a = stackSave();
    try {
      return getWasmTableEntry(e)(t2, _2, r, n);
    } catch (i) {
      if (stackRestore(a), !(i instanceof EmscriptenEH)) throw i;
      return _setThrew(1, 0), 0n;
    }
  }
  function invoke_jiji(e, t2, _2, r) {
    var n = stackSave();
    try {
      return getWasmTableEntry(e)(t2, _2, r);
    } catch (a) {
      if (stackRestore(n), !(a instanceof EmscriptenEH)) throw a;
      return _setThrew(1, 0), 0n;
    }
  }
  function invoke_ijiiiiii(e, t2, _2, r, n, a, i, l) {
    var o3 = stackSave();
    try {
      return getWasmTableEntry(e)(t2, _2, r, n, a, i, l);
    } catch (s2) {
      if (stackRestore(o3), !(s2 instanceof EmscriptenEH)) throw s2;
      _setThrew(1, 0);
    }
  }
  function invoke_viijii(e, t2, _2, r, n, a) {
    var i = stackSave();
    try {
      getWasmTableEntry(e)(t2, _2, r, n, a);
    } catch (l) {
      if (stackRestore(i), !(l instanceof EmscriptenEH)) throw l;
      _setThrew(1, 0);
    }
  }
  function invoke_iiiiiji(e, t2, _2, r, n, a, i) {
    var l = stackSave();
    try {
      return getWasmTableEntry(e)(t2, _2, r, n, a, i);
    } catch (o3) {
      if (stackRestore(l), !(o3 instanceof EmscriptenEH)) throw o3;
      _setThrew(1, 0);
    }
  }
  function invoke_viijiiii(e, t2, _2, r, n, a, i, l) {
    var o3 = stackSave();
    try {
      getWasmTableEntry(e)(t2, _2, r, n, a, i, l);
    } catch (s2) {
      if (stackRestore(o3), !(s2 instanceof EmscriptenEH)) throw s2;
      _setThrew(1, 0);
    }
  }
  function invoke_vijjii(e, t2, _2, r, n, a) {
    var i = stackSave();
    try {
      getWasmTableEntry(e)(t2, _2, r, n, a);
    } catch (l) {
      if (stackRestore(i), !(l instanceof EmscriptenEH)) throw l;
      _setThrew(1, 0);
    }
  }
  function invoke_vjii(e, t2, _2, r) {
    var n = stackSave();
    try {
      getWasmTableEntry(e)(t2, _2, r);
    } catch (a) {
      if (stackRestore(n), !(a instanceof EmscriptenEH)) throw a;
      _setThrew(1, 0);
    }
  }
  function invoke_ijj(e, t2, _2) {
    var r = stackSave();
    try {
      return getWasmTableEntry(e)(t2, _2);
    } catch (n) {
      if (stackRestore(r), !(n instanceof EmscriptenEH)) throw n;
      _setThrew(1, 0);
    }
  }
  function invoke_jjiiiii(e, t2, _2, r, n, a, i) {
    var l = stackSave();
    try {
      return getWasmTableEntry(e)(t2, _2, r, n, a, i);
    } catch (o3) {
      if (stackRestore(l), !(o3 instanceof EmscriptenEH)) throw o3;
      return _setThrew(1, 0), 0n;
    }
  }
  function invoke_viiiiiiiiiiii(e, t2, _2, r, n, a, i, l, o3, s2, c2, p2, d) {
    var u3 = stackSave();
    try {
      getWasmTableEntry(e)(t2, _2, r, n, a, i, l, o3, s2, c2, p2, d);
    } catch (f) {
      if (stackRestore(u3), !(f instanceof EmscriptenEH)) throw f;
      _setThrew(1, 0);
    }
  }
  function invoke_viiiiiiiiiiiii(e, t2, _2, r, n, a, i, l, o3, s2, c2, p2, d, u3) {
    var f = stackSave();
    try {
      getWasmTableEntry(e)(t2, _2, r, n, a, i, l, o3, s2, c2, p2, d, u3);
    } catch (m3) {
      if (stackRestore(f), !(m3 instanceof EmscriptenEH)) throw m3;
      _setThrew(1, 0);
    }
  }
  function invoke_di(e, t2) {
    var _2 = stackSave();
    try {
      return getWasmTableEntry(e)(t2);
    } catch (r) {
      if (stackRestore(_2), !(r instanceof EmscriptenEH)) throw r;
      _setThrew(1, 0);
    }
  }
  function invoke_id(e, t2) {
    var _2 = stackSave();
    try {
      return getWasmTableEntry(e)(t2);
    } catch (r) {
      if (stackRestore(_2), !(r instanceof EmscriptenEH)) throw r;
      _setThrew(1, 0);
    }
  }
  function invoke_ijii(e, t2, _2, r) {
    var n = stackSave();
    try {
      return getWasmTableEntry(e)(t2, _2, r);
    } catch (a) {
      if (stackRestore(n), !(a instanceof EmscriptenEH)) throw a;
      _setThrew(1, 0);
    }
  }
  function invoke_ijiiiii(e, t2, _2, r, n, a, i) {
    var l = stackSave();
    try {
      return getWasmTableEntry(e)(t2, _2, r, n, a, i);
    } catch (o3) {
      if (stackRestore(l), !(o3 instanceof EmscriptenEH)) throw o3;
      _setThrew(1, 0);
    }
  }
  function invoke_ij(e, t2) {
    var _2 = stackSave();
    try {
      return getWasmTableEntry(e)(t2);
    } catch (r) {
      if (stackRestore(_2), !(r instanceof EmscriptenEH)) throw r;
      _setThrew(1, 0);
    }
  }
  function invoke_jjii(e, t2, _2, r) {
    var n = stackSave();
    try {
      return getWasmTableEntry(e)(t2, _2, r);
    } catch (a) {
      if (stackRestore(n), !(a instanceof EmscriptenEH)) throw a;
      return _setThrew(1, 0), 0n;
    }
  }
  function invoke_iiiiiiiiiii(e, t2, _2, r, n, a, i, l, o3, s2, c2) {
    var p2 = stackSave();
    try {
      return getWasmTableEntry(e)(t2, _2, r, n, a, i, l, o3, s2, c2);
    } catch (d) {
      if (stackRestore(p2), !(d instanceof EmscriptenEH)) throw d;
      _setThrew(1, 0);
    }
  }
  function callMain(e = []) {
    var t2 = resolveGlobalSymbol("main").sym;
    if (t2) {
      e.unshift(thisProgram);
      var _2 = e.length, r = stackAlloc((_2 + 1) * 4), n = r;
      for (var a of e) HEAPU32[n >> 2] = stringToUTF8OnStack(a), n += 4;
      HEAPU32[n >> 2] = 0;
      try {
        var i = t2(_2, r);
        return exitJS(i, true), i;
      } catch (l) {
        return handleException(l);
      }
    }
  }
  async function run(e = programArgs) {
    if (preRun(), runDependencies && await resolveRunDependencies(), !ABORT) {
      initRuntime(), Module.onRuntimeInitialized?.();
      var t2 = Module.noInitialRun || true;
      t2 || callMain(e), postRun();
    }
  }
  var wasmExports;
  return wasmExports = await createWasm(), await run(), quit_ = (e, t2) => {
    throw t2;
  }, Module;
}
var je2 = ot2;
var We2 = je2;
var K2 = class {
  constructor(t2 = { results: [], throwOnError: false, onNotice: void 0, databaseError: null }) {
    this.results = [];
    this.throwOnError = false;
    this.databaseError = null;
    this.results = t2.results || [], this.throwOnError = t2.throwOnError || false, this.onNotice = t2.onNotice, this.databaseError = t2.databaseError === void 0 ? null : t2.databaseError;
  }
};
var G2;
var Q2;
var $2;
var J2;
var Z2;
var x3;
var ne2;
var be2;
var ve2;
var ae2;
var ie2;
var le2;
var ue2;
var oe2;
var w3;
var W2;
var D3;
var ee2;
var se;
var I;
var de2;
var j2;
var U3;
var O2;
var N2;
var pe2;
var ge2;
var fe;
var te2;
var h2;
var Ce2;
var Ae3;
var Ve2;
var Xe2;
var Ye2;
var Ke2;
var Qe2;
var Ie2;
var $e2;
var L4;
var Je2;
var Ze2;
var Re2;
var xe2;
var we2;
var et2;
var z3 = class z4 extends z2 {
  constructor(_2 = {}, r = {}) {
    super();
    R(this, h2);
    this.POSTGRES_MAIN_LONGJMP = 100;
    this.PGLITE_EXIT_ALIVE = 99;
    R(this, G2);
    R(this, Q2, false);
    R(this, $2, false);
    R(this, J2, false);
    R(this, Z2, false);
    R(this, x3, new V2());
    R(this, ne2, new V2());
    R(this, be2, new V2());
    R(this, ve2, new V2());
    R(this, ae2, false);
    R(this, ie2);
    this.debug = 0;
    R(this, le2);
    R(this, ue2, []);
    R(this, oe2, new de());
    R(this, w3);
    R(this, W2);
    R(this, D3, /* @__PURE__ */ new Map());
    R(this, ee2, /* @__PURE__ */ new Set());
    R(this, se, -1);
    R(this, I, new K2());
    R(this, de2, -1);
    R(this, j2, []);
    R(this, U3, 0);
    R(this, O2, new Uint8Array(0));
    R(this, N2, 0);
    R(this, pe2, -1);
    R(this, ge2, -1);
    R(this, fe, -1);
    this.externalCommandStreamFd = null;
    R(this, te2, false);
    typeof _2 == "string" ? r = { dataDir: _2, ...r } : r = _2, this.dataDir = r.dataDir, r.parsers !== void 0 && (this.parsers = { ...this.parsers, ...r.parsers }), r.serializers !== void 0 && (this.serializers = { ...this.serializers, ...r.serializers }), r?.debug !== void 0 && (this.debug = r.debug), r?.relaxedDurability !== void 0 && x(this, Z2, r.relaxedDurability), x(this, le2, r.extensions ?? {}), this.waitReady = T(this, h2, Ve2).call(this, r ?? {});
  }
  get ENV() {
    return this.mod?.ENV;
  }
  static async create(_2, r) {
    let n = typeof _2 == "string" ? { dataDir: _2, ...r ?? {} } : _2 ?? r ?? {}, a = new z4(n);
    return await a.waitReady, a;
  }
  handleExternalCmd(_2, r) {
    if (_2.startsWith("locale -a") && r === "r") {
      let n = this.mod.stringToUTF8OnStack("/pglite/locale-a"), a = this.mod.stringToUTF8OnStack(r);
      return this.mod._fopen(n, a);
    }
    throw new Error("Unhandled cmd");
  }
  get Module() {
    return this.mod;
  }
  get ready() {
    return h(this, Q2) && !h(this, $2) && !h(this, J2);
  }
  get closed() {
    return h(this, J2);
  }
  async close() {
    await this._checkReady(), await h(this, ne2).runExclusive(async () => {
      await h(this, x3).runExclusive(async () => {
        await this._checkReady(), x(this, $2, true);
      });
    });
    for (let _2 of h(this, ue2)) await _2();
    try {
      this.mod._pgl_setPGliteActive(0), await this.execProtocol(Je.end()), this.mod._pgl_run_atexit_funcs();
    } catch (_2) {
      let r = _2;
      r.name === "ExitStatus" && r.status === 0 || T(this, h2, L4).call(this, "An error occured while closing the db", _2.toString());
    } finally {
      this.mod.removeFunction(h(this, de2)), this.mod.removeFunction(h(this, se));
    }
    await this.fs.closeFs(), x(this, J2, true), x(this, $2, false), x(this, Q2, false), x(this, te2, false);
    try {
      this.mod._emscripten_force_exit(0);
    } catch (_2) {
      T(this, h2, L4).call(this, _2), _2.status !== 0 && T(this, h2, L4).call(this, "Error when exiting", _2.toString());
    } finally {
      this.mod = void 0;
    }
  }
  async [Symbol.asyncDispose]() {
    await this.close();
  }
  async _handleBlob(_2) {
    x(this, w3, _2 ? await _2.arrayBuffer() : void 0);
  }
  async _cleanupBlob() {
    x(this, w3, void 0);
  }
  async _getWrittenBlob() {
    if (!h(this, W2)) return;
    let _2 = new Blob(h(this, W2));
    return x(this, W2, void 0), _2;
  }
  async _checkReady() {
    if (h(this, $2)) throw new Error("PGlite is closing");
    if (h(this, J2)) throw new Error("PGlite is closed");
    h(this, Q2) || await this.waitReady;
  }
  execProtocolRawSync(_2) {
    let r = this.mod;
    if (x(this, U3, 0), x(this, N2, 0), x(this, j2, _2), h(this, G2) || x(this, G2, T(this, h2, Qe2)), h(this, O2).length !== z4.DEFAULT_RECV_BUF_SIZE && x(this, O2, new Uint8Array(z4.DEFAULT_RECV_BUF_SIZE)), _2[0] === 88) return new Uint8Array(0);
    if (_2[0] === 0) return T(this, h2, et2).call(this, _2);
    try {
      for (; h(this, U3) < _2.length || r._pq_buffer_remaining_data() > 0; ) {
        let n;
        try {
          n = r.stackSave(), r._PostgresMainLoopOnce();
        } catch (a) {
          r.stackRestore(n), a.status === this.POSTGRES_MAIN_LONGJMP && r._PostgresMainLongJmp();
        }
      }
    } finally {
      r._PostgresSendReadyForQueryIfNecessary(), r._pgl_pq_flush();
    }
    return x(this, j2, []), h(this, N2) ? new Uint8Array(h(this, O2).subarray(0, h(this, N2))) : new Uint8Array(0);
  }
  async execProtocolRaw(_2, { syncToFs: r = true } = {}) {
    let n = this.execProtocolRawSync(_2);
    return r && await this.syncToFs(), n;
  }
  async execProtocolRawStream(_2, { syncToFs: r = true, onRawData: n }) {
    x(this, G2, (a) => (n(a), a.length));
    try {
      this.execProtocolRawSync(_2);
    } finally {
      x(this, G2, void 0);
    }
    r && await this.syncToFs();
  }
  async execProtocol(_2, { syncToFs: r = true, throwOnError: n = true, onNotice: a } = {}) {
    x(this, I, new K2({ throwOnError: n, onNotice: a }));
    let i = await this.execProtocolRaw(_2, { syncToFs: r }), l = h(this, I).databaseError, o3 = { messages: h(this, I).results, data: i };
    if (x(this, I, new K2()), x(this, G2, void 0), n && l) throw x(this, oe2, new de()), l;
    return o3;
  }
  async execProtocolStream(_2, { syncToFs: r, throwOnError: n = true, onNotice: a } = {}) {
    x(this, I, new K2({ throwOnError: n, onNotice: a })), x(this, G2, T(this, h2, Ie2)), await this.execProtocolRaw(_2, { syncToFs: r });
    let i = h(this, I).databaseError, l = h(this, I).results;
    if (x(this, I, new K2()), x(this, G2, void 0), n && i) throw x(this, oe2, new de()), i;
    return l;
  }
  isInTransaction() {
    return this.mod._IsTransactionBlock() !== 0;
  }
  async syncToFs() {
    if (h(this, ae2)) {
      h(this, Z2) || await h(this, ie2);
      return;
    }
    x(this, ae2, true), x(this, ie2, (async () => {
      await h(this, ve2).runExclusive(async () => {
        x(this, ae2, false), await this.fs.syncToFs(h(this, Z2));
      });
    })()), h(this, Z2) || await h(this, ie2);
  }
  async listen(_2, r, n) {
    return this._runExclusiveListen(() => T(this, h2, Je2).call(this, _2, r, n));
  }
  async unlisten(_2, r, n) {
    return this._runExclusiveListen(() => T(this, h2, Ze2).call(this, _2, r, n));
  }
  onNotification(_2) {
    return h(this, ee2).add(_2), () => {
      h(this, ee2).delete(_2);
    };
  }
  offNotification(_2) {
    h(this, ee2).delete(_2);
  }
  async dumpDataDir(_2, r = true) {
    return await h(this, x3).runExclusive(async () => {
      await this._checkReady(), r && await T(this, h2, Re2).call(this);
      let a = this.dataDir?.split("/").pop() ?? "pgdata";
      return this.fs.dumpTar(a, _2);
    });
  }
  _runExclusiveQuery(_2) {
    return h(this, x3).runExclusive(_2);
  }
  _runExclusiveTransaction(_2) {
    return h(this, ne2).runExclusive(_2);
  }
  async clone(_2 = true) {
    return await h(this, x3).runExclusive(async () => (await this._checkReady(), _2 && await T(this, h2, Re2).call(this), z4.create({ pgDataProxyFs: { fs: this.Module.FS, readOnly: true, pgDataPath: L2 }, extensions: h(this, le2) })));
  }
  _runExclusiveListen(_2) {
    return h(this, be2).runExclusive(_2);
  }
  callMain(_2) {
    return this.mod.callMain(_2);
  }
  copyToFS(_2, r, n) {
    ce2(this.mod.FS, _2, r, n);
  }
};
G2 = /* @__PURE__ */ new WeakMap(), Q2 = /* @__PURE__ */ new WeakMap(), $2 = /* @__PURE__ */ new WeakMap(), J2 = /* @__PURE__ */ new WeakMap(), Z2 = /* @__PURE__ */ new WeakMap(), x3 = /* @__PURE__ */ new WeakMap(), ne2 = /* @__PURE__ */ new WeakMap(), be2 = /* @__PURE__ */ new WeakMap(), ve2 = /* @__PURE__ */ new WeakMap(), ae2 = /* @__PURE__ */ new WeakMap(), ie2 = /* @__PURE__ */ new WeakMap(), le2 = /* @__PURE__ */ new WeakMap(), ue2 = /* @__PURE__ */ new WeakMap(), oe2 = /* @__PURE__ */ new WeakMap(), w3 = /* @__PURE__ */ new WeakMap(), W2 = /* @__PURE__ */ new WeakMap(), D3 = /* @__PURE__ */ new WeakMap(), ee2 = /* @__PURE__ */ new WeakMap(), se = /* @__PURE__ */ new WeakMap(), I = /* @__PURE__ */ new WeakMap(), de2 = /* @__PURE__ */ new WeakMap(), j2 = /* @__PURE__ */ new WeakMap(), U3 = /* @__PURE__ */ new WeakMap(), O2 = /* @__PURE__ */ new WeakMap(), N2 = /* @__PURE__ */ new WeakMap(), pe2 = /* @__PURE__ */ new WeakMap(), ge2 = /* @__PURE__ */ new WeakMap(), fe = /* @__PURE__ */ new WeakMap(), te2 = /* @__PURE__ */ new WeakMap(), h2 = /* @__PURE__ */ new WeakSet(), Ce2 = function(_2) {
  this.debug && console.debug(_2);
}, Ae3 = function(_2) {
  this.debug && console.error(_2);
}, Ve2 = async function(_2) {
  if (_2.fs) this.fs = _2.fs;
  else {
    let { dataDir: d, fsType: u3 } = Ue3(_2.dataDir);
    this.fs = await He2(d, u3);
  }
  let r = {}, n = [], a = [...this.debug ? ["-d", this.debug.toString()] : []];
  _2.pgliteWasmModule || w.startArtifactDownload(new URL("./pglite.wasm", import.meta.url)), _2.initdbWasmModule || w.startArtifactDownload(new URL("./initdb.wasm", import.meta.url));
  let i = _2.fsBundle ? _2.fsBundle.arrayBuffer() : w.getFsBundle(new URL("./pglite.data", import.meta.url)), l;
  i.then((d) => {
    l = d;
  });
  let o3 = new WebAssembly.Memory({ initial: _2.initialMemory ? _2.initialMemory / (64 * 1024) : 2048, maximum: 32768 }), s2 = { thisProgram: mt, PGLITE_ENV: {}, WASM_PREFIX: w.WASM_PREFIX, arguments: a, noExitRuntime: true, wasmMemory: o3, stdin: () => null, print: (d) => {
    if (_2.onStdout && _2.onStdout(d)) return T(this, h2, Ce2).call(this, d);
    T(this, h2, Ce2).call(this, d);
  }, printErr: (d) => {
    if (_2.onStderr && _2.onStderr(d)) return T(this, h2, Ae3).call(this, d);
    T(this, h2, Ae3).call(this, d);
  }, instantiateWasm: (d, u3) => (w.instantiateWasm(d, _2.pgliteWasmModule ?? (() => new URL("./pglite.wasm", import.meta.url))).then(({ instance: f, module: m3 }) => {
    u3(f, m3);
  }), {}), getPreloadedPackage: (d, u3) => {
    if (d === "pglite.data") {
      if (l.byteLength !== u3) throw new Error(`Invalid FS bundle size: ${l.byteLength} !== ${u3}`);
      return l;
    }
    throw new Error(`Unknown package: ${d}`);
  }, preRun: [(d) => {
    d.onRuntimeInitialized = () => {
      T(this, h2, Ke2).call(this, d);
    };
  }, (d) => {
    let u3 = d.FS.makedev(64, 0), f = { open: (m3) => {
    }, close: (m3) => {
    }, read: (m3, S2, b2, k2, P4) => {
      let M2 = h(this, w3);
      if (!M2) throw new Error("No /dev/blob File or Blob provided to read from");
      let C = new Uint8Array(M2);
      if (P4 >= C.length) return 0;
      let v3 = Math.min(C.length - P4, k2);
      for (let H2 = 0; H2 < v3; H2++) S2[b2 + H2] = C[P4 + H2];
      return v3;
    }, write: (m3, S2, b2, k2, P4) => (h(this, W2) ?? x(this, W2, []), h(this, W2).push(S2.slice(b2, b2 + k2)), k2), llseek: (m3, S2, b2) => {
      let k2 = h(this, w3);
      if (!k2) throw new Error("No /dev/blob File or Blob provided to llseek");
      let P4 = S2;
      if (b2 === 1 ? P4 += m3.position : b2 === 2 && (P4 = new Uint8Array(k2).length), P4 < 0) throw new d.FS.ErrnoError(28);
      return P4;
    } };
    d.FS.registerDevice(u3, f), d.FS.mkdev("/dev/blob", u3);
  }, (d) => {
    d.ENV.HOME = "/home/postgres", d.ENV.USER = "postgres", d.ENV.LOGNAME = "postgres", d.ENV.PGDATA = L2, d.ENV.PGUSER = _2.username ?? "postgres", d.ENV.PGDATABASE = _2.database ?? "postgres", d.ENV.LANG = d.ENV.LC_COLLATE = d.ENV.LC_CTYPE = "en_US.UTF-8", d.ENV.TZ = "UTC", d.ENV.PGTZ = "UTC", d.ENV.PGCLIENTENCODING = "UTF8", d.ENV.ICU_DATA = Cr, d.PGLITE_ENV && Object.assign(d.ENV, d.PGLITE_ENV);
  }, (d) => {
    if (_2.pgDataProxyFs) if (_2.pgDataProxyFs.readOnly) {
      let u3 = `/tmp/_pgDataProxyFs_${Date.now()}`;
      try {
        d.FS.mkdir(u3), d.FS.mount(d.PROXYFS, { root: _2.pgDataProxyFs.pgDataPath ?? L2, fs: _2.pgDataProxyFs.fs }, u3), w.copyDir(d.FS, u3, L2, true), d.FS.unmount(u3);
      } finally {
        d.FS.rmdir(u3);
      }
    } else d.FS.mkdirTree(L2), d.FS.mount(d.PROXYFS, { root: _2.pgDataProxyFs.pgDataPath ?? L2, fs: _2.pgDataProxyFs.fs }, L2);
  }] }, { emscriptenOpts: c2 } = await this.fs.init(this, s2);
  s2 = c2;
  let p2 = [];
  for (let [d, u3] of Object.entries(h(this, le2))) if (u3 instanceof URL) r[d] = Pe2(u3);
  else {
    let f = await u3.setup(this, s2);
    if (f.emscriptenOpts && (s2 = f.emscriptenOpts), f.namespaceObj) {
      let m3 = this;
      m3[d] = f.namespaceObj;
    }
    f.bundlePath && (r[d] = Pe2(f.bundlePath)), f.init && n.push(f.init), f.close && h(this, ue2).push(f.close), p2.push(...f.sharedPreloadLibraries ?? []);
  }
  if (s2.pg_extensions = r, await i, this.mod = await We2(s2), this.mod.FS.chmod("/home/postgres/.pgpass", 384), this.mod.FS.chmod(Hr, 365), this.mod.FS.chmod(mt, 365), await this.fs.initialSyncFs(), _2.icuDataDir && await T(this, h2, Ye2).call(this, _2.icuDataDir), _2.noInitDb !== true) {
    if (_2.loadDataDir) {
      if (w.pathExists(this.mod.FS, L2 + "/PG_VERSION")) throw new Error("Database already exists, cannot load from tarball");
      T(this, h2, L4).call(this, "pglite: loading data from tarball"), await $r(this.mod.FS, _2.loadDataDir, L2);
    } else if (w.pathExists(this.mod.FS, L2 + "/PG_VERSION")) T(this, h2, L4).call(this, "pglite: found DB, resuming");
    else {
      T(this, h2, L4).call(this, "pglite: no db in filesystem, running initdb");
      let d = { ..._2 };
      d.noInitDb = true, d.dataDir = void 0, d.extensions = void 0, d.loadDataDir = void 0, d.fs = void 0;
      let u3 = this.fs instanceof re;
      u3 && (this.mod.FS.mkdirTree(L2, 448), d.pgDataProxyFs = { fs: this.mod.FS, readOnly: false, pgDataPath: L2 });
      let f = await z3.create(d);
      try {
        let m3 = await pt({ pg: f, debug: _2.debug, wasmModule: _2.initdbWasmModule, args: _2.initDbStartParams });
        if (m3.exitCode !== 0 && !m3.stderr.includes("exists but is not empty")) throw new Error("INITDB failed to initialize: " + m3.stderr);
        if (!u3) {
          let S2 = await f.dumpDataDir("none");
          await $r(this.mod.FS, S2, L2);
        }
      } finally {
        await f.close();
      }
      await this.syncToFs();
    }
    await Ge2(this.mod, (...d) => T(this, h2, L4).call(this, ...d)), T(this, h2, Xe2).call(this, p2, _2), this.mod._pgl_setPGliteActive(1), T(this, h2, we2).call(this, { pgDataFolder: L2, startParams: [..._2.startParams || z3.defaultStartParams, ...this.debug ? ["-d", this.debug.toString()] : []] }), T(this, h2, xe2).call(this), x(this, Q2, true), _2.username && await this.exec(`SET ROLE ${_2.username};`), await this._initArrayTypes();
    for (let d of n) await d();
  }
}, Xe2 = function(_2, r) {
  if (_2.length && !r.postgresqlconf && (r.postgresqlconf = new Array()), r.postgresqlconf) {
    let n = typeof r.postgresqlconf == "string" ? r.postgresqlconf : r.postgresqlconf.join(`
`);
    if (_2.length) {
      let a = n.match(/^(shared_preload_libraries\s*=\s*)(.*)$/m);
      if (a) {
        let i = a[2].match(/^'((?:[^']|'')*)'/), l = (i ? i[1].replace(/''/g, "'") : a[2].split("#")[0]).split(",").map((s2) => s2.trim()).filter((s2) => s2.length > 0), o3 = [.../* @__PURE__ */ new Set([...l, ..._2])];
        n = n.replace(a[0], () => `${a[1]}'${o3.join(",").replace(/'/g, "''")}'`);
      } else n += `
shared_preload_libraries='${_2.join(",")}'`;
    }
    ce2(this.mod.FS, `${L2}/postgresql.conf`, new TextEncoder().encode(n));
  }
}, Ye2 = async function(_2) {
  T(this, h2, L4).call(this, `pglite: icuDataDir specified, removing default icu data dir at ${Cr}`), w.rmdirRecursive(this.mod.FS, Cr), T(this, h2, L4).call(this, `pglite: loading icu data from tarball ${_2}`), this.mod.FS.mkdirTree(Cr), await $r(this.mod.FS, _2, Cr);
}, Ke2 = function(_2) {
  x(this, pe2, _2.addFunction((r) => (T(this, h2, L4).call(this, `Postgres tried to execute ${_2.UTF8ToString(r)}, returning 1.`), 1), "pi")), _2._pgl_set_system_fn(h(this, pe2)), x(this, ge2, _2.addFunction((r, n) => {
    let a = _2.UTF8ToString(n), i = _2.UTF8ToString(r);
    return this.externalCommandStreamFd = this.handleExternalCmd(i, a), this.externalCommandStreamFd;
  }, "ppp")), _2._pgl_set_popen_fn(h(this, ge2)), x(this, fe, _2.addFunction((r) => {
    if (r === this.externalCommandStreamFd) this.mod._fclose(this.externalCommandStreamFd), this.externalCommandStreamFd = null;
    else throw `Unhandled pclose ${r}`;
    T(this, h2, L4).call(this, "pclose_fn", r);
  }, "pi")), _2._pgl_set_pclose_fn(h(this, fe)), x(this, se, _2.addFunction((r, n) => {
    let a;
    try {
      a = this.mod.HEAPU8.subarray(r, r + n);
    } catch (i) {
      throw console.error("error", i), i;
    }
    return h(this, G2).call(this, a);
  }, "ipi")), x(this, de2, _2.addFunction((r, n) => {
    let a = h(this, j2).length - h(this, U3);
    return a > n && (a = n), this.mod.HEAPU8.set(h(this, j2).subarray(h(this, U3), h(this, U3) + a), r), x(this, U3, h(this, U3) + a), a;
  }, "ipi")), _2._pgl_set_rw_cbs(h(this, de2), h(this, se));
}, Qe2 = function(_2) {
  let r = _2.slice(), n = h(this, N2) + r.length;
  if (n > h(this, O2).length) {
    let a = h(this, O2).length + (h(this, O2).length >> 1) + n;
    n > z3.MAX_BUFFER_SIZE && (n = z3.MAX_BUFFER_SIZE);
    let i = new Uint8Array(a);
    i.set(h(this, O2).subarray(0, h(this, N2))), x(this, O2, i);
  }
  return h(this, O2).set(r, h(this, N2)), x(this, N2, h(this, N2) + r.length), T(this, h2, Ie2).call(this, r);
}, Ie2 = function(_2) {
  return h(this, oe2).parse(_2, (r) => {
    let n = T(this, h2, $e2).call(this, r);
    n && h(this, I).results.push(n);
  }), _2.length;
}, $e2 = function(_2) {
  if (!h(this, I).databaseError) {
    if (_2 instanceof V) h(this, I).throwOnError && (h(this, I).databaseError = _2);
    else if (_2 instanceof ne) this.debug > 0 && console.warn(_2), h(this, I).onNotice && h(this, I).onNotice(_2);
    else if (_2 instanceof X) {
      let r = h(this, D3).get(_2.channel);
      r && r.forEach((n) => {
        queueMicrotask(() => n(_2.payload));
      }), h(this, ee2).forEach((n) => {
        queueMicrotask(() => n(_2.channel, _2.payload));
      });
    }
    return _2;
  }
  return null;
}, L4 = function(..._2) {
  this.debug > 0 && console.log(..._2);
}, Je2 = async function(_2, r, n) {
  let a = w.toPostgresName(_2), i = n ?? this;
  h(this, D3).has(a) || h(this, D3).set(a, /* @__PURE__ */ new Set()), h(this, D3).get(a).add(r);
  try {
    await i.exec(`LISTEN ${_2}`);
  } catch (l) {
    throw h(this, D3).get(a).delete(r), h(this, D3).get(a)?.size === 0 && h(this, D3).delete(a), l;
  }
  return async (l) => {
    await this.unlisten(a, r, l);
  };
}, Ze2 = async function(_2, r, n) {
  let a = w.toPostgresName(_2), i = n ?? this, l = async () => {
    await i.exec(`UNLISTEN ${_2}`), h(this, D3).get(a)?.size === 0 && h(this, D3).delete(a);
  };
  r ? (h(this, D3).get(a)?.delete(r), h(this, D3).get(a)?.size === 0 && await l()) : await l();
}, Re2 = async function() {
  if (!(!h(this, te2) || h(this, ne2).isLocked())) try {
    await this.execProtocol(Je.query("CHECKPOINT"), { syncToFs: false, throwOnError: false });
  } catch {
  }
}, xe2 = function() {
  if (h(this, te2)) throw new Error("PGlite single mode already running");
  this.mod._pgl_startPGlite(), x(this, te2, true);
}, we2 = function(_2) {
  let r = [..._2.startParams, "-D", _2.pgDataFolder, this.mod.ENV.PGDATABASE], n = -1;
  if (n = this.mod.callMain(r), n !== this.PGLITE_EXIT_ALIVE) throw new Error("PGlite failed to initialize properly");
}, et2 = function(_2) {
  x(this, U3, 0), x(this, N2, 0), x(this, j2, _2);
  let r = this.mod._pgl_getMyProcPort();
  if (this.mod._ProcessStartupPacket(r, true, true) !== 0) throw new Error(`Cannot process startup packet + ${_2.toString()}`);
  return this.mod._pgl_sendConnData(), this.mod._pgl_pq_flush(), x(this, j2, []), h(this, N2) ? h(this, O2).subarray(0, h(this, N2)) : new Uint8Array(0);
}, z3.paths = { PG_ROOT: R2, PGDATA: L2, ICU_DATA_PATH: Cr, INITDB_EXE_PATH: Hr, POSTGRES_EXE_PATH: mt }, z3.DEFAULT_RECV_BUF_SIZE = 1 * 1024 * 1024, z3.MAX_BUFFER_SIZE = Math.pow(2, 30), z3.defaultStartParams = ["--single", "-F", "-O", "-j", "-c", "search_path=public", "-c", "exit_on_error=false", "-c", "log_checkpoints=false", "-c", "max_worker_processes=0", "-c", "max_parallel_workers=0", "-c", "max_parallel_workers_per_gather=0", "-c", "io_method=sync", "-c", "max_parallel_maintenance_workers=0"];
var Ee2 = z3;

// node_modules/@electric-sql/pglite/dist/index.js
u();
u();
export {
  Me2 as IdbFs,
  re as MemoryFS,
  V2 as Mutex,
  Ee2 as PGlite,
  x2 as TransactionAbortedError,
  v2 as formatQuery,
  Te as messages,
  gn as parse,
  zn as protocol,
  yn as types
};
//# sourceMappingURL=@electric-sql_pglite.js.map
