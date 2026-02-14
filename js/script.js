(function() {
    const a = document.createElement("link").relList;
    if (a && a.supports && a.supports("modulepreload"))
        return;
    for (const c of document.querySelectorAll('link[rel="modulepreload"]'))
        o(c);
    new MutationObserver(c => {
        for (const f of c)
            if (f.type === "childList")
                for (const d of f.addedNodes)
                    d.tagName === "LINK" && d.rel === "modulepreload" && o(d)
    }
    ).observe(document, {
        childList: !0,
        subtree: !0
    });
    function r(c) {
        const f = {};
        return c.integrity && (f.integrity = c.integrity),
        c.referrerPolicy && (f.referrerPolicy = c.referrerPolicy),
        c.crossOrigin === "use-credentials" ? f.credentials = "include" : c.crossOrigin === "anonymous" ? f.credentials = "omit" : f.credentials = "same-origin",
        f
    }
    function o(c) {
        if (c.ep)
            return;
        c.ep = !0;
        const f = r(c);
        fetch(c.href, f)
    }
}
)();
const Ru = [];
let ng = !0;
const lg = console.error;
function Zh(u) {
    Ru.length > 5 || !ng || Ru.push(u)
}
function ag(u) {
    Ru.push({
        type: "runtime",
        args: u
    })
}
function ig(u) {
    u.preventDefault()
}
function g0(u) {
    try {
        const a = u.find(r => r instanceof Error);
        if (a && a.stack)
            Zh({
                type: "console.error",
                args: a
            });
        else if (u.length > 0) {
            const r = u.map(c => typeof c == "object" ? JSON.stringify(c) : String(c)).join(" ")
              , o = new Error(r);
            Zh({
                type: "console.error",
                args: o
            })
        }
    } catch (a) {
        console.warn(a)
    }
}
window.addEventListener("error", ag);
window.addEventListener("unhandledrejection", ig);
console.error = function(...a) {
    g0(a),
    lg.apply(this, a)
}
;
function p0() {
    return window.removeEventListener("error", ag),
    window.removeEventListener("unhandledrejection", ig),
    console.error = lg,
    ng = !1,
    Ru
}
const y0 = 1e3
  , Kh = Symbol("postMessageResponseTimeout");
let xu = 0;
const lo = "*";
class Ia {
    client;
    baseTimeout;
    waitRes = new Map;
    removeListeners = new Set;
    clear;
    constructor(a, r) {
        this.client = a,
        this.baseTimeout = r?.timeout || y0;
        const o = this.emitResponse.bind(this);
        this.clear = () => {
            window.removeEventListener("message", o)
        }
        ,
        window.addEventListener("message", o)
    }
    destroy() {
        this.clear(),
        this.removeListeners.forEach(a => a())
    }
    isTimeout(a) {
        return a === Kh
    }
    post(a, r, o) {
        xu++;
        const {timeout: c, origin: f=lo} = o || {};
        return this.client.postMessage({
            data: r,
            id: xu,
            type: a
        }, f),
        new Promise(d => {
            this.waitRes.set(xu, m => {
                d(m)
            }
            ),
            setTimeout( () => {
                this.waitRes.delete(xu),
                d(Kh)
            }
            , c || this.baseTimeout)
        }
        )
    }
    on(a, r, o) {
        const {once: c, origin: f=lo} = o || {}
          , d = async g => {
            const {id: p, type: b, data: v} = g.data;
            let S;
            b === a && (S = await r(v),
            console.log(a, c, S, v),
            (p && f === g.origin || f === lo) && g.source?.postMessage({
                fromType: a,
                id: p,
                data: S
            }, g.origin),
            c && m())
        }
        ;
        window.addEventListener("message", d);
        const m = () => {
            window.removeEventListener("message", d),
            this.removeListeners.delete(m)
        }
        ;
        return this.removeListeners.add(m),
        m
    }
    emitResponse(a) {
        const r = a.data
          , {id: o, data: c} = r
          , f = this.waitRes.get(o);
        f && f(c)
    }
}
function v0(u) {
    return u && u.__esModule && Object.prototype.hasOwnProperty.call(u, "default") ? u.default : u
}
function b0(u) {
    if (Object.prototype.hasOwnProperty.call(u, "__esModule"))
        return u;
    var a = u.default;
    if (typeof a == "function") {
        var r = function o() {
            var c = !1;
            try {
                c = this instanceof o
            } catch {}
            return c ? Reflect.construct(a, arguments, this.constructor) : a.apply(this, arguments)
        };
        r.prototype = a.prototype
    } else
        r = {};
    return Object.defineProperty(r, "__esModule", {
        value: !0
    }),
    Object.keys(u).forEach(function(o) {
        var c = Object.getOwnPropertyDescriptor(u, o);
        Object.defineProperty(r, o, c.get ? c : {
            enumerable: !0,
            get: function() {
                return u[o]
            }
        })
    }),
    r
}
var qa = {}, ao = {}, io = {}, uo = {}, Jh;
function x0() {
    if (Jh)
        return uo;
    Jh = 1;
    const u = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/".split("");
    return uo.encode = function(a) {
        if (0 <= a && a < u.length)
            return u[a];
        throw new TypeError("Must be between 0 and 63: " + a)
    }
    ,
    uo
}
var $h;
function ug() {
    if ($h)
        return io;
    $h = 1;
    const u = x0()
      , a = 5
      , r = 1 << a
      , o = r - 1
      , c = r;
    function f(d) {
        return d < 0 ? (-d << 1) + 1 : (d << 1) + 0
    }
    return io.encode = function(m) {
        let g = "", p, b = f(m);
        do
            p = b & o,
            b >>>= a,
            b > 0 && (p |= c),
            g += u.encode(p);
        while (b > 0);
        return g
    }
    ,
    io
}
var Ut = {};
const S0 = {}
  , E0 = Object.freeze(Object.defineProperty({
    __proto__: null,
    default: S0
}, Symbol.toStringTag, {
    value: "Module"
}))
  , _0 = b0(E0);
var ro, Fh;
function w0() {
    return Fh || (Fh = 1,
    ro = typeof URL == "function" ? URL : _0.URL),
    ro
}
var Wh;
function Du() {
    if (Wh)
        return Ut;
    Wh = 1;
    const u = w0();
    function a(Q, k, K) {
        if (k in Q)
            return Q[k];
        if (arguments.length === 3)
            return K;
        throw new Error('"' + k + '" is a required argument.')
    }
    Ut.getArg = a;
    const r = (function() {
        return !("__proto__"in Object.create(null))
    }
    )();
    function o(Q) {
        return Q
    }
    function c(Q) {
        return d(Q) ? "$" + Q : Q
    }
    Ut.toSetString = r ? o : c;
    function f(Q) {
        return d(Q) ? Q.slice(1) : Q
    }
    Ut.fromSetString = r ? o : f;
    function d(Q) {
        if (!Q)
            return !1;
        const k = Q.length;
        if (k < 9 || Q.charCodeAt(k - 1) !== 95 || Q.charCodeAt(k - 2) !== 95 || Q.charCodeAt(k - 3) !== 111 || Q.charCodeAt(k - 4) !== 116 || Q.charCodeAt(k - 5) !== 111 || Q.charCodeAt(k - 6) !== 114 || Q.charCodeAt(k - 7) !== 112 || Q.charCodeAt(k - 8) !== 95 || Q.charCodeAt(k - 9) !== 95)
            return !1;
        for (let K = k - 10; K >= 0; K--)
            if (Q.charCodeAt(K) !== 36)
                return !1;
        return !0
    }
    function m(Q, k) {
        return Q === k ? 0 : Q === null ? 1 : k === null ? -1 : Q > k ? 1 : -1
    }
    function g(Q, k) {
        let K = Q.generatedLine - k.generatedLine;
        return K !== 0 || (K = Q.generatedColumn - k.generatedColumn,
        K !== 0) || (K = m(Q.source, k.source),
        K !== 0) || (K = Q.originalLine - k.originalLine,
        K !== 0) || (K = Q.originalColumn - k.originalColumn,
        K !== 0) ? K : m(Q.name, k.name)
    }
    Ut.compareByGeneratedPositionsInflated = g;
    function p(Q) {
        return JSON.parse(Q.replace(/^\)]}'[^\n]*\n/, ""))
    }
    Ut.parseSourceMapInput = p;
    const b = "http:"
      , v = `${b}//host`;
    function S(Q) {
        return k => {
            const K = L(k)
              , le = T(k)
              , ce = new u(k,le);
            Q(ce);
            const Ce = ce.toString();
            return K === "absolute" ? Ce : K === "scheme-relative" ? Ce.slice(b.length) : K === "path-absolute" ? Ce.slice(v.length) : U(le, Ce)
        }
    }
    function x(Q, k) {
        return new u(Q,k).toString()
    }
    function E(Q, k) {
        let K = 0;
        do {
            const le = Q + K++;
            if (k.indexOf(le) === -1)
                return le
        } while (!0)
    }
    function T(Q) {
        const k = Q.split("..").length - 1
          , K = E("p", Q);
        let le = `${v}/`;
        for (let ce = 0; ce < k; ce++)
            le += `${K}/`;
        return le
    }
    const w = /^[A-Za-z0-9\+\-\.]+:/;
    function L(Q) {
        return Q[0] === "/" ? Q[1] === "/" ? "scheme-relative" : "path-absolute" : w.test(Q) ? "absolute" : "path-relative"
    }
    function U(Q, k) {
        typeof Q == "string" && (Q = new u(Q)),
        typeof k == "string" && (k = new u(k));
        const K = k.pathname.split("/")
          , le = Q.pathname.split("/");
        for (le.length > 0 && !le[le.length - 1] && le.pop(); K.length > 0 && le.length > 0 && K[0] === le[0]; )
            K.shift(),
            le.shift();
        return le.map( () => "..").concat(K).join("/") + k.search + k.hash
    }
    const V = S(Q => {
        Q.pathname = Q.pathname.replace(/\/?$/, "/")
    }
    )
      , J = S(Q => {
        Q.href = new u(".",Q.toString()).toString()
    }
    )
      , W = S(Q => {}
    );
    Ut.normalize = W;
    function oe(Q, k) {
        const K = L(k)
          , le = L(Q);
        if (Q = V(Q),
        K === "absolute")
            return x(k, void 0);
        if (le === "absolute")
            return x(k, Q);
        if (K === "scheme-relative")
            return W(k);
        if (le === "scheme-relative")
            return x(k, x(Q, v)).slice(b.length);
        if (K === "path-absolute")
            return W(k);
        if (le === "path-absolute")
            return x(k, x(Q, v)).slice(v.length);
        const ce = T(k + Q)
          , Ce = x(k, x(Q, ce));
        return U(ce, Ce)
    }
    Ut.join = oe;
    function I(Q, k) {
        const K = pe(Q, k);
        return typeof K == "string" ? K : W(k)
    }
    Ut.relative = I;
    function pe(Q, k) {
        if (L(Q) !== L(k))
            return null;
        const le = T(Q + k)
          , ce = new u(Q,le)
          , Ce = new u(k,le);
        try {
            new u("",Ce.toString())
        } catch {
            return null
        }
        return Ce.protocol !== ce.protocol || Ce.user !== ce.user || Ce.password !== ce.password || Ce.hostname !== ce.hostname || Ce.port !== ce.port ? null : U(ce, Ce)
    }
    function Ee(Q, k, K) {
        Q && L(k) === "path-absolute" && (k = k.replace(/^\//, ""));
        let le = W(k || "");
        return Q && (le = oe(Q, le)),
        K && (le = oe(J(K), le)),
        le
    }
    return Ut.computeSourceURL = Ee,
    Ut
}
var so = {}, Ih;
function rg() {
    if (Ih)
        return so;
    Ih = 1;
    class u {
        constructor() {
            this._array = [],
            this._set = new Map
        }
        static fromArray(r, o) {
            const c = new u;
            for (let f = 0, d = r.length; f < d; f++)
                c.add(r[f], o);
            return c
        }
        size() {
            return this._set.size
        }
        add(r, o) {
            const c = this.has(r)
              , f = this._array.length;
            (!c || o) && this._array.push(r),
            c || this._set.set(r, f)
        }
        has(r) {
            return this._set.has(r)
        }
        indexOf(r) {
            const o = this._set.get(r);
            if (o >= 0)
                return o;
            throw new Error('"' + r + '" is not in the set.')
        }
        at(r) {
            if (r >= 0 && r < this._array.length)
                return this._array[r];
            throw new Error("No element indexed by " + r)
        }
        toArray() {
            return this._array.slice()
        }
    }
    return so.ArraySet = u,
    so
}
var oo = {}, Ph;
function C0() {
    if (Ph)
        return oo;
    Ph = 1;
    const u = Du();
    function a(o, c) {
        const f = o.generatedLine
          , d = c.generatedLine
          , m = o.generatedColumn
          , g = c.generatedColumn;
        return d > f || d == f && g >= m || u.compareByGeneratedPositionsInflated(o, c) <= 0
    }
    class r {
        constructor() {
            this._array = [],
            this._sorted = !0,
            this._last = {
                generatedLine: -1,
                generatedColumn: 0
            }
        }
        unsortedForEach(c, f) {
            this._array.forEach(c, f)
        }
        add(c) {
            a(this._last, c) ? (this._last = c,
            this._array.push(c)) : (this._sorted = !1,
            this._array.push(c))
        }
        toArray() {
            return this._sorted || (this._array.sort(u.compareByGeneratedPositionsInflated),
            this._sorted = !0),
            this._array
        }
    }
    return oo.MappingList = r,
    oo
}
var em;
function sg() {
    if (em)
        return ao;
    em = 1;
    const u = ug()
      , a = Du()
      , r = rg().ArraySet
      , o = C0().MappingList;
    class c {
        constructor(d) {
            d || (d = {}),
            this._file = a.getArg(d, "file", null),
            this._sourceRoot = a.getArg(d, "sourceRoot", null),
            this._skipValidation = a.getArg(d, "skipValidation", !1),
            this._sources = new r,
            this._names = new r,
            this._mappings = new o,
            this._sourcesContents = null
        }
        static fromSourceMap(d) {
            const m = d.sourceRoot
              , g = new c({
                file: d.file,
                sourceRoot: m
            });
            return d.eachMapping(function(p) {
                const b = {
                    generated: {
                        line: p.generatedLine,
                        column: p.generatedColumn
                    }
                };
                p.source != null && (b.source = p.source,
                m != null && (b.source = a.relative(m, b.source)),
                b.original = {
                    line: p.originalLine,
                    column: p.originalColumn
                },
                p.name != null && (b.name = p.name)),
                g.addMapping(b)
            }),
            d.sources.forEach(function(p) {
                let b = p;
                m != null && (b = a.relative(m, p)),
                g._sources.has(b) || g._sources.add(b);
                const v = d.sourceContentFor(p);
                v != null && g.setSourceContent(p, v)
            }),
            g
        }
        addMapping(d) {
            const m = a.getArg(d, "generated")
              , g = a.getArg(d, "original", null);
            let p = a.getArg(d, "source", null)
              , b = a.getArg(d, "name", null);
            this._skipValidation || this._validateMapping(m, g, p, b),
            p != null && (p = String(p),
            this._sources.has(p) || this._sources.add(p)),
            b != null && (b = String(b),
            this._names.has(b) || this._names.add(b)),
            this._mappings.add({
                generatedLine: m.line,
                generatedColumn: m.column,
                originalLine: g && g.line,
                originalColumn: g && g.column,
                source: p,
                name: b
            })
        }
        setSourceContent(d, m) {
            let g = d;
            this._sourceRoot != null && (g = a.relative(this._sourceRoot, g)),
            m != null ? (this._sourcesContents || (this._sourcesContents = Object.create(null)),
            this._sourcesContents[a.toSetString(g)] = m) : this._sourcesContents && (delete this._sourcesContents[a.toSetString(g)],
            Object.keys(this._sourcesContents).length === 0 && (this._sourcesContents = null))
        }
        applySourceMap(d, m, g) {
            let p = m;
            if (m == null) {
                if (d.file == null)
                    throw new Error(`SourceMapGenerator.prototype.applySourceMap requires either an explicit source file, or the source map's "file" property. Both were omitted.`);
                p = d.file
            }
            const b = this._sourceRoot;
            b != null && (p = a.relative(b, p));
            const v = this._mappings.toArray().length > 0 ? new r : this._sources
              , S = new r;
            this._mappings.unsortedForEach(function(x) {
                if (x.source === p && x.originalLine != null) {
                    const w = d.originalPositionFor({
                        line: x.originalLine,
                        column: x.originalColumn
                    });
                    w.source != null && (x.source = w.source,
                    g != null && (x.source = a.join(g, x.source)),
                    b != null && (x.source = a.relative(b, x.source)),
                    x.originalLine = w.line,
                    x.originalColumn = w.column,
                    w.name != null && (x.name = w.name))
                }
                const E = x.source;
                E != null && !v.has(E) && v.add(E);
                const T = x.name;
                T != null && !S.has(T) && S.add(T)
            }, this),
            this._sources = v,
            this._names = S,
            d.sources.forEach(function(x) {
                const E = d.sourceContentFor(x);
                E != null && (g != null && (x = a.join(g, x)),
                b != null && (x = a.relative(b, x)),
                this.setSourceContent(x, E))
            }, this)
        }
        _validateMapping(d, m, g, p) {
            if (m && typeof m.line != "number" && typeof m.column != "number")
                throw new Error("original.line and original.column are not numbers -- you probably meant to omit the original mapping entirely and only map the generated position. If so, pass null for the original mapping instead of an object with empty or null values.");
            if (!(d && "line"in d && "column"in d && d.line > 0 && d.column >= 0 && !m && !g && !p)) {
                if (!(d && "line"in d && "column"in d && m && "line"in m && "column"in m && d.line > 0 && d.column >= 0 && m.line > 0 && m.column >= 0 && g))
                    throw new Error("Invalid mapping: " + JSON.stringify({
                        generated: d,
                        source: g,
                        original: m,
                        name: p
                    }))
            }
        }
        _serializeMappings() {
            let d = 0, m = 1, g = 0, p = 0, b = 0, v = 0, S = "", x, E, T, w;
            const L = this._mappings.toArray();
            for (let U = 0, V = L.length; U < V; U++) {
                if (E = L[U],
                x = "",
                E.generatedLine !== m)
                    for (d = 0; E.generatedLine !== m; )
                        x += ";",
                        m++;
                else if (U > 0) {
                    if (!a.compareByGeneratedPositionsInflated(E, L[U - 1]))
                        continue;
                    x += ","
                }
                x += u.encode(E.generatedColumn - d),
                d = E.generatedColumn,
                E.source != null && (w = this._sources.indexOf(E.source),
                x += u.encode(w - v),
                v = w,
                x += u.encode(E.originalLine - 1 - p),
                p = E.originalLine - 1,
                x += u.encode(E.originalColumn - g),
                g = E.originalColumn,
                E.name != null && (T = this._names.indexOf(E.name),
                x += u.encode(T - b),
                b = T)),
                S += x
            }
            return S
        }
        _generateSourcesContent(d, m) {
            return d.map(function(g) {
                if (!this._sourcesContents)
                    return null;
                m != null && (g = a.relative(m, g));
                const p = a.toSetString(g);
                return Object.prototype.hasOwnProperty.call(this._sourcesContents, p) ? this._sourcesContents[p] : null
            }, this)
        }
        toJSON() {
            const d = {
                version: this._version,
                sources: this._sources.toArray(),
                names: this._names.toArray(),
                mappings: this._serializeMappings()
            };
            return this._file != null && (d.file = this._file),
            this._sourceRoot != null && (d.sourceRoot = this._sourceRoot),
            this._sourcesContents && (d.sourcesContent = this._generateSourcesContent(d.sources, d.sourceRoot)),
            d
        }
        toString() {
            return JSON.stringify(this.toJSON())
        }
    }
    return c.prototype._version = 3,
    ao.SourceMapGenerator = c,
    ao
}
var Ga = {}, co = {}, tm;
function O0() {
    return tm || (tm = 1,
    (function(u) {
        u.GREATEST_LOWER_BOUND = 1,
        u.LEAST_UPPER_BOUND = 2;
        function a(r, o, c, f, d, m) {
            const g = Math.floor((o - r) / 2) + r
              , p = d(c, f[g], !0);
            return p === 0 ? g : p > 0 ? o - g > 1 ? a(g, o, c, f, d, m) : m === u.LEAST_UPPER_BOUND ? o < f.length ? o : -1 : g : g - r > 1 ? a(r, g, c, f, d, m) : m == u.LEAST_UPPER_BOUND ? g : r < 0 ? -1 : r
        }
        u.search = function(o, c, f, d) {
            if (c.length === 0)
                return -1;
            let m = a(-1, c.length, o, c, f, d || u.GREATEST_LOWER_BOUND);
            if (m < 0)
                return -1;
            for (; m - 1 >= 0 && f(c[m], c[m - 1], !0) === 0; )
                --m;
            return m
        }
    }
    )(co)),
    co
}
var Su = {
    exports: {}
}, nm;
function og() {
    if (nm)
        return Su.exports;
    nm = 1;
    let u = null;
    return Su.exports = function() {
        if (typeof u == "string")
            return fetch(u).then(r => r.arrayBuffer());
        if (u instanceof ArrayBuffer)
            return Promise.resolve(u);
        throw new Error("You must provide the string URL or ArrayBuffer contents of lib/mappings.wasm by calling SourceMapConsumer.initialize({ 'lib/mappings.wasm': ... }) before using SourceMapConsumer")
    }
    ,
    Su.exports.initialize = a => {
        u = a
    }
    ,
    Su.exports
}
var fo, lm;
function T0() {
    if (lm)
        return fo;
    lm = 1;
    const u = og();
    function a() {
        this.generatedLine = 0,
        this.generatedColumn = 0,
        this.lastGeneratedColumn = null,
        this.source = null,
        this.originalLine = null,
        this.originalColumn = null,
        this.name = null
    }
    let r = null;
    return fo = function() {
        if (r)
            return r;
        const c = [];
        return r = u().then(f => WebAssembly.instantiate(f, {
            env: {
                mapping_callback(d, m, g, p, b, v, S, x, E, T) {
                    const w = new a;
                    w.generatedLine = d + 1,
                    w.generatedColumn = m,
                    g && (w.lastGeneratedColumn = p - 1),
                    b && (w.source = v,
                    w.originalLine = S + 1,
                    w.originalColumn = x,
                    E && (w.name = T)),
                    c[c.length - 1](w)
                },
                start_all_generated_locations_for() {
                    console.time("all_generated_locations_for")
                },
                end_all_generated_locations_for() {
                    console.timeEnd("all_generated_locations_for")
                },
                start_compute_column_spans() {
                    console.time("compute_column_spans")
                },
                end_compute_column_spans() {
                    console.timeEnd("compute_column_spans")
                },
                start_generated_location_for() {
                    console.time("generated_location_for")
                },
                end_generated_location_for() {
                    console.timeEnd("generated_location_for")
                },
                start_original_location_for() {
                    console.time("original_location_for")
                },
                end_original_location_for() {
                    console.timeEnd("original_location_for")
                },
                start_parse_mappings() {
                    console.time("parse_mappings")
                },
                end_parse_mappings() {
                    console.timeEnd("parse_mappings")
                },
                start_sort_by_generated_location() {
                    console.time("sort_by_generated_location")
                },
                end_sort_by_generated_location() {
                    console.timeEnd("sort_by_generated_location")
                },
                start_sort_by_original_location() {
                    console.time("sort_by_original_location")
                },
                end_sort_by_original_location() {
                    console.timeEnd("sort_by_original_location")
                }
            }
        })).then(f => ({
            exports: f.instance.exports,
            withMappingCallback: (d, m) => {
                c.push(d);
                try {
                    m()
                } finally {
                    c.pop()
                }
            }
        })).then(null, f => {
            throw r = null,
            f
        }
        ),
        r
    }
    ,
    fo
}
var am;
function A0() {
    if (am)
        return Ga;
    am = 1;
    const u = Du()
      , a = O0()
      , r = rg().ArraySet;
    ug();
    const o = og()
      , c = T0()
      , f = Symbol("smcInternal");
    class d {
        constructor(S, x) {
            return S == f ? Promise.resolve(this) : p(S, x)
        }
        static initialize(S) {
            o.initialize(S["lib/mappings.wasm"])
        }
        static fromSourceMap(S, x) {
            return b(S, x)
        }
        static async with(S, x, E) {
            const T = await new d(S,x);
            try {
                return await E(T)
            } finally {
                T.destroy()
            }
        }
        eachMapping(S, x, E) {
            throw new Error("Subclasses must implement eachMapping")
        }
        allGeneratedPositionsFor(S) {
            throw new Error("Subclasses must implement allGeneratedPositionsFor")
        }
        destroy() {
            throw new Error("Subclasses must implement destroy")
        }
    }
    d.prototype._version = 3,
    d.GENERATED_ORDER = 1,
    d.ORIGINAL_ORDER = 2,
    d.GREATEST_LOWER_BOUND = 1,
    d.LEAST_UPPER_BOUND = 2,
    Ga.SourceMapConsumer = d;
    class m extends d {
        constructor(S, x) {
            return super(f).then(E => {
                let T = S;
                typeof S == "string" && (T = u.parseSourceMapInput(S));
                const w = u.getArg(T, "version")
                  , L = u.getArg(T, "sources").map(String)
                  , U = u.getArg(T, "names", [])
                  , V = u.getArg(T, "sourceRoot", null)
                  , J = u.getArg(T, "sourcesContent", null)
                  , W = u.getArg(T, "mappings")
                  , oe = u.getArg(T, "file", null)
                  , I = u.getArg(T, "x_google_ignoreList", null);
                if (w != E._version)
                    throw new Error("Unsupported version: " + w);
                return E._sourceLookupCache = new Map,
                E._names = r.fromArray(U.map(String), !0),
                E._sources = r.fromArray(L, !0),
                E._absoluteSources = r.fromArray(E._sources.toArray().map(function(pe) {
                    return u.computeSourceURL(V, pe, x)
                }), !0),
                E.sourceRoot = V,
                E.sourcesContent = J,
                E._mappings = W,
                E._sourceMapURL = x,
                E.file = oe,
                E.x_google_ignoreList = I,
                E._computedColumnSpans = !1,
                E._mappingsPtr = 0,
                E._wasm = null,
                c().then(pe => (E._wasm = pe,
                E))
            }
            )
        }
        _findSourceIndex(S) {
            const x = this._sourceLookupCache.get(S);
            if (typeof x == "number")
                return x;
            const E = u.computeSourceURL(null, S, this._sourceMapURL);
            if (this._absoluteSources.has(E)) {
                const w = this._absoluteSources.indexOf(E);
                return this._sourceLookupCache.set(S, w),
                w
            }
            const T = u.computeSourceURL(this.sourceRoot, S, this._sourceMapURL);
            if (this._absoluteSources.has(T)) {
                const w = this._absoluteSources.indexOf(T);
                return this._sourceLookupCache.set(S, w),
                w
            }
            return -1
        }
        static fromSourceMap(S, x) {
            return new m(S.toString())
        }
        get sources() {
            return this._absoluteSources.toArray()
        }
        _getMappingsPtr() {
            return this._mappingsPtr === 0 && this._parseMappings(),
            this._mappingsPtr
        }
        _parseMappings() {
            const S = this._mappings
              , x = S.length
              , E = this._wasm.exports.allocate_mappings(x) >>> 0
              , T = new Uint8Array(this._wasm.exports.memory.buffer,E,x);
            for (let L = 0; L < x; L++)
                T[L] = S.charCodeAt(L);
            const w = this._wasm.exports.parse_mappings(E);
            if (!w) {
                const L = this._wasm.exports.get_last_error();
                let U = `Error parsing mappings (code ${L}): `;
                switch (L) {
                case 1:
                    U += "the mappings contained a negative line, column, source index, or name index";
                    break;
                case 2:
                    U += "the mappings contained a number larger than 2**32";
                    break;
                case 3:
                    U += "reached EOF while in the middle of parsing a VLQ";
                    break;
                case 4:
                    U += "invalid base 64 character while parsing a VLQ";
                    break;
                default:
                    U += "unknown error code";
                    break
                }
                throw new Error(U)
            }
            this._mappingsPtr = w
        }
        eachMapping(S, x, E) {
            const T = x || null
              , w = E || d.GENERATED_ORDER;
            this._wasm.withMappingCallback(L => {
                L.source !== null && (L.source = this._absoluteSources.at(L.source),
                L.name !== null && (L.name = this._names.at(L.name))),
                this._computedColumnSpans && L.lastGeneratedColumn === null && (L.lastGeneratedColumn = 1 / 0),
                S.call(T, L)
            }
            , () => {
                switch (w) {
                case d.GENERATED_ORDER:
                    this._wasm.exports.by_generated_location(this._getMappingsPtr());
                    break;
                case d.ORIGINAL_ORDER:
                    this._wasm.exports.by_original_location(this._getMappingsPtr());
                    break;
                default:
                    throw new Error("Unknown order of iteration.")
                }
            }
            )
        }
        allGeneratedPositionsFor(S) {
            let x = u.getArg(S, "source");
            const E = u.getArg(S, "line")
              , T = S.column || 0;
            if (x = this._findSourceIndex(x),
            x < 0)
                return [];
            if (E < 1)
                throw new Error("Line numbers must be >= 1");
            if (T < 0)
                throw new Error("Column numbers must be >= 0");
            const w = [];
            return this._wasm.withMappingCallback(L => {
                let U = L.lastGeneratedColumn;
                this._computedColumnSpans && U === null && (U = 1 / 0),
                w.push({
                    line: L.generatedLine,
                    column: L.generatedColumn,
                    lastColumn: U
                })
            }
            , () => {
                this._wasm.exports.all_generated_locations_for(this._getMappingsPtr(), x, E - 1, "column"in S, T)
            }
            ),
            w
        }
        destroy() {
            this._mappingsPtr !== 0 && (this._wasm.exports.free_mappings(this._mappingsPtr),
            this._mappingsPtr = 0)
        }
        computeColumnSpans() {
            this._computedColumnSpans || (this._wasm.exports.compute_column_spans(this._getMappingsPtr()),
            this._computedColumnSpans = !0)
        }
        originalPositionFor(S) {
            const x = {
                generatedLine: u.getArg(S, "line"),
                generatedColumn: u.getArg(S, "column")
            };
            if (x.generatedLine < 1)
                throw new Error("Line numbers must be >= 1");
            if (x.generatedColumn < 0)
                throw new Error("Column numbers must be >= 0");
            let E = u.getArg(S, "bias", d.GREATEST_LOWER_BOUND);
            E == null && (E = d.GREATEST_LOWER_BOUND);
            let T;
            if (this._wasm.withMappingCallback(w => T = w, () => {
                this._wasm.exports.original_location_for(this._getMappingsPtr(), x.generatedLine - 1, x.generatedColumn, E)
            }
            ),
            T && T.generatedLine === x.generatedLine) {
                let w = u.getArg(T, "source", null);
                w !== null && (w = this._absoluteSources.at(w));
                let L = u.getArg(T, "name", null);
                return L !== null && (L = this._names.at(L)),
                {
                    source: w,
                    line: u.getArg(T, "originalLine", null),
                    column: u.getArg(T, "originalColumn", null),
                    name: L
                }
            }
            return {
                source: null,
                line: null,
                column: null,
                name: null
            }
        }
        hasContentsOfAllSources() {
            return this.sourcesContent ? this.sourcesContent.length >= this._sources.size() && !this.sourcesContent.some(function(S) {
                return S == null
            }) : !1
        }
        sourceContentFor(S, x) {
            if (!this.sourcesContent)
                return null;
            const E = this._findSourceIndex(S);
            if (E >= 0)
                return this.sourcesContent[E];
            if (x)
                return null;
            throw new Error('"' + S + '" is not in the SourceMap.')
        }
        generatedPositionFor(S) {
            let x = u.getArg(S, "source");
            if (x = this._findSourceIndex(x),
            x < 0)
                return {
                    line: null,
                    column: null,
                    lastColumn: null
                };
            const E = {
                source: x,
                originalLine: u.getArg(S, "line"),
                originalColumn: u.getArg(S, "column")
            };
            if (E.originalLine < 1)
                throw new Error("Line numbers must be >= 1");
            if (E.originalColumn < 0)
                throw new Error("Column numbers must be >= 0");
            let T = u.getArg(S, "bias", d.GREATEST_LOWER_BOUND);
            T == null && (T = d.GREATEST_LOWER_BOUND);
            let w;
            if (this._wasm.withMappingCallback(L => w = L, () => {
                this._wasm.exports.generated_location_for(this._getMappingsPtr(), E.source, E.originalLine - 1, E.originalColumn, T)
            }
            ),
            w && w.source === E.source) {
                let L = w.lastGeneratedColumn;
                return this._computedColumnSpans && L === null && (L = 1 / 0),
                {
                    line: u.getArg(w, "generatedLine", null),
                    column: u.getArg(w, "generatedColumn", null),
                    lastColumn: L
                }
            }
            return {
                line: null,
                column: null,
                lastColumn: null
            }
        }
    }
    m.prototype.consumer = d,
    Ga.BasicSourceMapConsumer = m;
    class g extends d {
        constructor(S, x) {
            return super(f).then(E => {
                let T = S;
                typeof S == "string" && (T = u.parseSourceMapInput(S));
                const w = u.getArg(T, "version")
                  , L = u.getArg(T, "sections");
                if (w != E._version)
                    throw new Error("Unsupported version: " + w);
                let U = {
                    line: -1,
                    column: 0
                };
                return Promise.all(L.map(V => {
                    if (V.url)
                        throw new Error("Support for url field in sections not implemented.");
                    const J = u.getArg(V, "offset")
                      , W = u.getArg(J, "line")
                      , oe = u.getArg(J, "column");
                    if (W < U.line || W === U.line && oe < U.column)
                        throw new Error("Section offsets must be ordered and non-overlapping.");
                    return U = J,
                    new d(u.getArg(V, "map"),x).then(pe => ({
                        generatedOffset: {
                            generatedLine: W + 1,
                            generatedColumn: oe + 1
                        },
                        consumer: pe
                    }))
                }
                )).then(V => (E._sections = V,
                E))
            }
            )
        }
        get sources() {
            const S = [];
            for (let x = 0; x < this._sections.length; x++)
                for (let E = 0; E < this._sections[x].consumer.sources.length; E++)
                    S.push(this._sections[x].consumer.sources[E]);
            return S
        }
        originalPositionFor(S) {
            const x = {
                generatedLine: u.getArg(S, "line"),
                generatedColumn: u.getArg(S, "column")
            }
              , E = a.search(x, this._sections, function(w, L) {
                const U = w.generatedLine - L.generatedOffset.generatedLine;
                return U || w.generatedColumn - (L.generatedOffset.generatedColumn - 1)
            })
              , T = this._sections[E];
            return T ? T.consumer.originalPositionFor({
                line: x.generatedLine - (T.generatedOffset.generatedLine - 1),
                column: x.generatedColumn - (T.generatedOffset.generatedLine === x.generatedLine ? T.generatedOffset.generatedColumn - 1 : 0),
                bias: S.bias
            }) : {
                source: null,
                line: null,
                column: null,
                name: null
            }
        }
        hasContentsOfAllSources() {
            return this._sections.every(function(S) {
                return S.consumer.hasContentsOfAllSources()
            })
        }
        sourceContentFor(S, x) {
            for (let E = 0; E < this._sections.length; E++) {
                const w = this._sections[E].consumer.sourceContentFor(S, !0);
                if (w)
                    return w
            }
            if (x)
                return null;
            throw new Error('"' + S + '" is not in the SourceMap.')
        }
        _findSectionIndex(S) {
            for (let x = 0; x < this._sections.length; x++) {
                const {consumer: E} = this._sections[x];
                if (E._findSourceIndex(S) !== -1)
                    return x
            }
            return -1
        }
        generatedPositionFor(S) {
            const x = this._findSectionIndex(u.getArg(S, "source"))
              , E = x >= 0 ? this._sections[x] : null
              , T = x >= 0 && x + 1 < this._sections.length ? this._sections[x + 1] : null
              , w = E && E.consumer.generatedPositionFor(S);
            if (w && w.line !== null) {
                const L = E.generatedOffset.generatedLine - 1
                  , U = E.generatedOffset.generatedColumn - 1;
                return w.line === 1 && (w.column += U,
                typeof w.lastColumn == "number" && (w.lastColumn += U)),
                w.lastColumn === 1 / 0 && T && w.line === T.generatedOffset.generatedLine && (w.lastColumn = T.generatedOffset.generatedColumn - 2),
                w.line += L,
                w
            }
            return {
                line: null,
                column: null,
                lastColumn: null
            }
        }
        allGeneratedPositionsFor(S) {
            const x = this._findSectionIndex(u.getArg(S, "source"))
              , E = x >= 0 ? this._sections[x] : null
              , T = x >= 0 && x + 1 < this._sections.length ? this._sections[x + 1] : null;
            return E ? E.consumer.allGeneratedPositionsFor(S).map(w => {
                const L = E.generatedOffset.generatedLine - 1
                  , U = E.generatedOffset.generatedColumn - 1;
                return w.line === 1 && (w.column += U,
                typeof w.lastColumn == "number" && (w.lastColumn += U)),
                w.lastColumn === 1 / 0 && T && w.line === T.generatedOffset.generatedLine && (w.lastColumn = T.generatedOffset.generatedColumn - 2),
                w.line += L,
                w
            }
            ) : []
        }
        eachMapping(S, x, E) {
            this._sections.forEach( (T, w) => {
                const L = w + 1 < this._sections.length ? this._sections[w + 1] : null
                  , {generatedOffset: U} = T
                  , V = U.generatedLine - 1
                  , J = U.generatedColumn - 1;
                T.consumer.eachMapping(function(W) {
                    W.generatedLine === 1 && (W.generatedColumn += J,
                    typeof W.lastGeneratedColumn == "number" && (W.lastGeneratedColumn += J)),
                    W.lastGeneratedColumn === 1 / 0 && L && W.generatedLine === L.generatedOffset.generatedLine && (W.lastGeneratedColumn = L.generatedOffset.generatedColumn - 2),
                    W.generatedLine += V,
                    S.call(this, W)
                }, x, E)
            }
            )
        }
        computeColumnSpans() {
            for (let S = 0; S < this._sections.length; S++)
                this._sections[S].consumer.computeColumnSpans()
        }
        destroy() {
            for (let S = 0; S < this._sections.length; S++)
                this._sections[S].consumer.destroy()
        }
    }
    Ga.IndexedSourceMapConsumer = g;
    function p(v, S) {
        let x = v;
        typeof v == "string" && (x = u.parseSourceMapInput(v));
        const E = x.sections != null ? new g(x,S) : new m(x,S);
        return Promise.resolve(E)
    }
    function b(v, S) {
        return m.fromSourceMap(v, S)
    }
    return Ga
}
var ho = {}, im;
function R0() {
    if (im)
        return ho;
    im = 1;
    const u = sg().SourceMapGenerator
      , a = Du()
      , r = /(\r?\n)/
      , o = 10
      , c = "$$$isSourceNode$$$";
    class f {
        constructor(m, g, p, b, v) {
            this.children = [],
            this.sourceContents = {},
            this.line = m ?? null,
            this.column = g ?? null,
            this.source = p ?? null,
            this.name = v ?? null,
            this[c] = !0,
            b != null && this.add(b)
        }
        static fromStringWithSourceMap(m, g, p) {
            const b = new f
              , v = m.split(r);
            let S = 0;
            const x = function() {
                const V = W()
                  , J = W() || "";
                return V + J;
                function W() {
                    return S < v.length ? v[S++] : void 0
                }
            };
            let E = 1, T = 0, w = null, L;
            return g.eachMapping(function(V) {
                if (w !== null)
                    if (E < V.generatedLine)
                        U(w, x()),
                        E++,
                        T = 0;
                    else {
                        L = v[S] || "";
                        const J = L.substr(0, V.generatedColumn - T);
                        v[S] = L.substr(V.generatedColumn - T),
                        T = V.generatedColumn,
                        U(w, J),
                        w = V;
                        return
                    }
                for (; E < V.generatedLine; )
                    b.add(x()),
                    E++;
                T < V.generatedColumn && (L = v[S] || "",
                b.add(L.substr(0, V.generatedColumn)),
                v[S] = L.substr(V.generatedColumn),
                T = V.generatedColumn),
                w = V
            }, this),
            S < v.length && (w && U(w, x()),
            b.add(v.splice(S).join(""))),
            g.sources.forEach(function(V) {
                const J = g.sourceContentFor(V);
                J != null && (p != null && (V = a.join(p, V)),
                b.setSourceContent(V, J))
            }),
            b;
            function U(V, J) {
                if (V === null || V.source === void 0)
                    b.add(J);
                else {
                    const W = p ? a.join(p, V.source) : V.source;
                    b.add(new f(V.originalLine,V.originalColumn,W,J,V.name))
                }
            }
        }
        add(m) {
            if (Array.isArray(m))
                m.forEach(function(g) {
                    this.add(g)
                }, this);
            else if (m[c] || typeof m == "string")
                m && this.children.push(m);
            else
                throw new TypeError("Expected a SourceNode, string, or an array of SourceNodes and strings. Got " + m);
            return this
        }
        prepend(m) {
            if (Array.isArray(m))
                for (let g = m.length - 1; g >= 0; g--)
                    this.prepend(m[g]);
            else if (m[c] || typeof m == "string")
                this.children.unshift(m);
            else
                throw new TypeError("Expected a SourceNode, string, or an array of SourceNodes and strings. Got " + m);
            return this
        }
        walk(m) {
            let g;
            for (let p = 0, b = this.children.length; p < b; p++)
                g = this.children[p],
                g[c] ? g.walk(m) : g !== "" && m(g, {
                    source: this.source,
                    line: this.line,
                    column: this.column,
                    name: this.name
                })
        }
        join(m) {
            let g, p;
            const b = this.children.length;
            if (b > 0) {
                for (g = [],
                p = 0; p < b - 1; p++)
                    g.push(this.children[p]),
                    g.push(m);
                g.push(this.children[p]),
                this.children = g
            }
            return this
        }
        replaceRight(m, g) {
            const p = this.children[this.children.length - 1];
            return p[c] ? p.replaceRight(m, g) : typeof p == "string" ? this.children[this.children.length - 1] = p.replace(m, g) : this.children.push("".replace(m, g)),
            this
        }
        setSourceContent(m, g) {
            this.sourceContents[a.toSetString(m)] = g
        }
        walkSourceContents(m) {
            for (let p = 0, b = this.children.length; p < b; p++)
                this.children[p][c] && this.children[p].walkSourceContents(m);
            const g = Object.keys(this.sourceContents);
            for (let p = 0, b = g.length; p < b; p++)
                m(a.fromSetString(g[p]), this.sourceContents[g[p]])
        }
        toString() {
            let m = "";
            return this.walk(function(g) {
                m += g
            }),
            m
        }
        toStringWithSourceMap(m) {
            const g = {
                code: "",
                line: 1,
                column: 0
            }
              , p = new u(m);
            let b = !1
              , v = null
              , S = null
              , x = null
              , E = null;
            return this.walk(function(T, w) {
                g.code += T,
                w.source !== null && w.line !== null && w.column !== null ? ((v !== w.source || S !== w.line || x !== w.column || E !== w.name) && p.addMapping({
                    source: w.source,
                    original: {
                        line: w.line,
                        column: w.column
                    },
                    generated: {
                        line: g.line,
                        column: g.column
                    },
                    name: w.name
                }),
                v = w.source,
                S = w.line,
                x = w.column,
                E = w.name,
                b = !0) : b && (p.addMapping({
                    generated: {
                        line: g.line,
                        column: g.column
                    }
                }),
                v = null,
                b = !1);
                for (let L = 0, U = T.length; L < U; L++)
                    T.charCodeAt(L) === o ? (g.line++,
                    g.column = 0,
                    L + 1 === U ? (v = null,
                    b = !1) : b && p.addMapping({
                        source: w.source,
                        original: {
                            line: w.line,
                            column: w.column
                        },
                        generated: {
                            line: g.line,
                            column: g.column
                        },
                        name: w.name
                    })) : g.column++
            }),
            this.walkSourceContents(function(T, w) {
                p.setSourceContent(T, w)
            }),
            {
                code: g.code,
                map: p
            }
        }
    }
    return ho.SourceNode = f,
    ho
}
var um;
function N0() {
    return um || (um = 1,
    qa.SourceMapGenerator = sg().SourceMapGenerator,
    qa.SourceMapConsumer = A0().SourceMapConsumer,
    qa.SourceNode = R0().SourceNode),
    qa
}
var No = N0();
function M0(u, a, r) {
    const o = u[a];
    if (!o)
        return {
            lineIndex: a,
            column: r
        };
    const c = o.trim()
      , f = /^<\/[A-Za-z][A-Za-z0-9\-_.]*\s*>$/.test(c)
      , d = /<\/[A-Za-z][A-Za-z0-9\-_.]*\s*>$/.test(c);
    let m = !1;
    if (r != null) {
        const g = o.substring(0, r);
        m = /<\/[A-Za-z][A-Za-z0-9\-_.]*\s*>$/.test(g)
    }
    if (f || d || m) {
        if (r != null) {
            const g = o.substring(r)
              , p = g.match(/<([A-Za-z][A-Za-z0-9\-_.]*)/);
            if (p && g[p.index + 1] !== "/")
                return {
                    lineIndex: a,
                    column: r + p.index + 1
                }
        }
        for (let g = a + 1; g < u.length && g < a + 50; g++) {
            const p = u[g]
              , b = p.match(/<([A-Za-z][A-Za-z0-9\-_.]*)/);
            if (b && p[b.index + 1] !== "/")
                return {
                    lineIndex: g,
                    column: b.index + 1
                }
        }
    }
    return {
        lineIndex: a,
        column: r
    }
}
function jo(u, a, r) {
    let o = 0;
    for (let c = a; c < u.length; c++) {
        const f = u[c]
          , d = c === a ? r : 0;
        for (let m = d; m < f.length; m++) {
            const g = f[m];
            if (g === "{")
                o++;
            else if (g === "}")
                o--;
            else if (o === 0) {
                if (g === "/" && f[m + 1] === ">")
                    return {
                        lineIndex: c,
                        columnEnd: m + 2,
                        isSelfClosing: !0
                    };
                if (g === ">")
                    return {
                        lineIndex: c,
                        columnEnd: m + 1,
                        isSelfClosing: !1
                    }
            }
        }
    }
}
function cg(u, a, r, o) {
    let c = 1;
    const f = new RegExp(`<${a}(?=\\s|>|/>)`,"g")
      , d = new RegExp(`</${a}\\s*>`,"g");
    for (let m = r; m < u.length; m++) {
        const g = m === r ? o : 0
          , p = u[m].substring(g)
          , b = [];
        let v;
        for (f.lastIndex = 0; (v = f.exec(p)) !== null; ) {
            const S = jo([p], 0, v.index + v[0].length);
            S && !S.isSelfClosing && b.push({
                type: "open",
                index: v.index,
                length: v[0].length
            })
        }
        for (d.lastIndex = 0; (v = d.exec(p)) !== null; )
            b.push({
                type: "close",
                index: v.index,
                length: v[0].length
            });
        b.sort( (S, x) => S.index - x.index);
        for (const S of b)
            if (S.type === "open")
                c++;
            else if (S.type === "close" && (c--,
            c === 0))
                return {
                    lineIndex: m,
                    columnEnd: g + S.index + S.length
                }
    }
}
function rm(u, a, r) {
    let o;
    for (let c = a; c >= 0; c--) {
        const f = u[c]
          , d = /<([A-Za-z][A-Za-z0-9\-_.]*)/g;
        let m;
        for (; (m = d.exec(f)) !== null; ) {
            const g = m.index
              , p = m[1];
            if (f[g + 1] === "/" || !(c < a || c === a && g <= (r ?? f.length)))
                continue;
            const v = g + m[0].length
              , S = jo(u, c, v);
            if (!S)
                continue;
            let x = c
              , E = S.columnEnd;
            if (!S.isSelfClosing) {
                const w = cg(u, p, c, S.columnEnd);
                if (!w)
                    continue;
                x = w.lineIndex,
                E = w.columnEnd
            }
            (c < a || c === a && g <= (r ?? f.length)) && (x > a || x === a && E >= (r ?? 0)) && (!o || x - c < o.closeLineIndex - o.lineIndex || x - c === o.closeLineIndex - o.lineIndex && E - g < o.closeColumnEnd - o.columnStart) && (o = {
                tagName: p,
                lineIndex: c,
                columnStart: g,
                columnEnd: S.columnEnd,
                isSelfClosing: S.isSelfClosing,
                closeLineIndex: x,
                closeColumnEnd: E
            })
        }
    }
    return o
}
function z0(u, a, r) {
    const o = new RegExp(`<(${r})(?=\\s|>|/>)`,"i");
    for (let c = a + 1; c < u.length && c < a + 50; c++) {
        const f = u[c]
          , d = o.exec(f);
        if (d) {
            const m = d.index
              , g = d[1]
              , p = m + d[0].length
              , b = jo(u, c, p);
            if (!b)
                continue;
            let v = c
              , S = b.columnEnd;
            if (!b.isSelfClosing) {
                const x = cg(u, g, c, b.columnEnd);
                if (!x)
                    continue;
                v = x.lineIndex,
                S = x.columnEnd
            }
            return {
                tagName: g,
                lineIndex: c,
                columnStart: m,
                columnEnd: b.columnEnd,
                isSelfClosing: b.isSelfClosing,
                closeLineIndex: v,
                closeColumnEnd: S
            }
        }
    }
}
function L0(u, a, r, o, c) {
    if (a === o)
        return u[a].substring(r, c);
    let f = u[a].substring(r);
    for (let d = a + 1; d < o; d++)
        f += `
` + u[d];
    return f += `
` + u[o].substring(0, c),
    f
}
function D0(u, a, r=10) {
    const o = u.split(`
`)
      , c = Math.max(0, a - r - 1)
      , f = Math.min(o.length - 1, a + r - 1)
      , d = [];
    for (let m = c; m <= f; m++) {
        const g = m + 1
          , v = `${g === a ? ">>>" : "   "} ${g.toString().padStart(4, " ")} | ${o[m] || ""}`;
        d.push(v)
    }
    return d.join(`
`)
}
async function j0(u) {
    try {
        const a = await fetch(u);
        if (!a.ok)
            throw new Error(`Failed to load source map: ${a.status}`);
        return await a.json()
    } catch (a) {
        const r = a instanceof Error ? a.message : String(a);
        console.warn("Error loading source map from", u, r)
    }
}
let mo = !1;
const Xl = new Map
  , U0 = 300 * 1e3
  , H0 = 1e3;
setInterval( () => {
    const u = Date.now();
    for (const [a,r] of Xl.entries())
        u - r.timestamp > U0 && Xl.delete(a)
}
, 6e4);
async function B0() {
    if (!mo)
        try {
            await No.SourceMapConsumer.initialize({
                "lib/mappings.wasm": "https://unpkg.com/source-map@0.7.6/lib/mappings.wasm"
            }),
            mo = !0
        } catch (u) {
            console.warn("Failed to initialize SourceMapConsumer:", u);
            try {
                await No.SourceMapConsumer.initialize({}),
                mo = !0
            } catch (a) {
                throw console.error("SourceMapConsumer initialization failed completely:", a),
                a
            }
        }
}
function q0(u) {
    if (!u || !u.stack)
        return `no-stack-${u?.message || "unknown"}`;
    const o = u.stack.split(`
`).slice(0, 6).map(c => c.replace(/\?t=\d+/g, "").replace(/\?v=[\w\d]+/g, "").replace(/\d{13,}/g, "TIMESTAMP"));
    return `${u.name || "Error"}-${u.message}-${o.join("|")}`
}
const G0 = "preview-inject/";
async function ka(u, a=10, r) {
    if (!u || !u.stack)
        return {
            errorMessage: u?.message || "",
            mappedStack: u?.stack || "",
            sourceContext: []
        };
    const o = q0(u);
    if (Xl.has(o)) {
        const v = Xl.get(o);
        return console.log("Using cached error mapping for:", o),
        v
    }
    if (Xl.size >= H0)
        return null;
    await B0();
    const c = u.stack.split(`
`)
      , f = []
      , d = []
      , m = new Map
      , g = new Map;
    let p = 0;
    for (const v of c) {
        const S = v.match(/at\s+(.+?)\s+\((.+?):(\d+):(\d+)\)|at\s+(.+?):(\d+):(\d+)|([^@]*)@(.+?):(\d+):(\d+)/);
        if (!S) {
            f.push(v);
            continue
        }
        let x, E, T, w;
        S[1] ? (x = S[1],
        E = S[2],
        T = parseInt(S[3]),
        w = parseInt(S[4])) : S[5] ? (x = "<anonymous>",
        E = S[5],
        T = parseInt(S[6]),
        w = parseInt(S[7])) : (x = S[8],
        E = S[9],
        T = parseInt(S[10]),
        w = parseInt(S[11]));
        try {
            const L = `${E}.map`;
            let U = m.get(L);
            if (!U) {
                const J = await j0(L);
                U = await new No.SourceMapConsumer(J),
                m.set(L, U)
            }
            const V = U.originalPositionFor({
                line: T,
                column: w
            });
            if (V.source) {
                if (V.source.includes(G0))
                    continue;
                const J = V.source.split("/").filter(I => I !== "..").join("/")
                  , oe = `    at ${V.name || x} (${J}:${V.line}:${V.column})`;
                if (f.push(oe),
                V.line && V.column && p < a) {
                    p++;
                    try {
                        const I = await Y0(U, V.source, g);
                        if (I) {
                            const pe = J.includes("node_modules")
                              , Ee = /\.(tsx|jsx)$/.test(J);
                            let Q;
                            if (!pe && Ee) {
                                const K = V0(I, V.line, V.column, r);
                                K && (Q = {
                                    tagName: K.tagName,
                                    code: K.code,
                                    context: K.context,
                                    startLine: K.startLine,
                                    endLine: K.endLine
                                })
                            }
                            const k = D0(I, V.line, pe ? 1 : 10);
                            d.push({
                                file: J,
                                line: V.line,
                                column: V.column,
                                context: k,
                                closedBlock: Q
                            })
                        }
                    } catch (I) {
                        console.warn("Failed to extract source context:", I)
                    }
                }
            } else
                f.push(v)
        } catch (L) {
            console.warn("Failed to map stack line:", v, L),
            f.push(v)
        }
    }
    for (const v of m.values())
        v.destroy();
    const b = {
        errorMessage: u?.message || "",
        mappedStack: f.join(`
`),
        sourceContext: d
    };
    return b.timestamp = Date.now(),
    Xl.set(o, b),
    b
}
async function Y0(u, a, r) {
    if (r.has(a))
        return r.get(a) || null;
    const o = u.sourceContentFor(a);
    return o ? (r.set(a, o),
    o) : null
}
function V0(u, a, r, o) {
    const c = u.split(`
`);
    let f = a - 1;
    if (f < 0 || f >= c.length)
        return;
    let d = rm(c, f, r);
    if (o && d) {
        const x = o.toLowerCase()
          , E = d.tagName.toLowerCase();
        if (x !== E) {
            const T = z0(c, f, x);
            T && (d = T)
        }
    } else if (!d) {
        const x = M0(c, f, r);
        d = rm(c, x.lineIndex, x.column)
    }
    if (!d)
        return;
    const {tagName: m, lineIndex: g, columnStart: p, closeLineIndex: b, closeColumnEnd: v, isSelfClosing: S} = d;
    return {
        tagName: m,
        code: L0(c, g, p, b, v),
        context: c.slice(g, b + 1).join(`
`),
        startLine: g + 1,
        endLine: b + 1,
        isSelfClosing: S
    }
}
class Q0 {
    client;
    originalConsoleError;
    constructor() {
        const a = p0();
        a.length > 0 && a.forEach(r => {
            r.type === "console.error" ? this.handleConsoleError(r.args) : r.type === "runtime" && this.handleError(r.args)
        }
        ),
        this.client = new Ia(window.parent),
        this.originalConsoleError = console.error,
        this.initErrorHandlers()
    }
    initErrorHandlers() {
        window.addEventListener("error", this.handleError.bind(this)),
        window.addEventListener("unhandledrejection", this.handlePromiseRejection.bind(this)),
        this.interceptConsoleError()
    }
    async handleError(a) {
        const r = a.target;
        if (!(r && r instanceof HTMLElement && r.tagName && ["IMG", "SCRIPT", "LINK", "VIDEO", "AUDIO", "SOURCE", "IFRAME"].includes(r.tagName)) && a.error && a.error.stack)
            try {
                const o = await ka(a.error);
                this.sendError(o)
            } catch (o) {
                console.warn("Failed to map error stack:", o)
            }
    }
    async handlePromiseRejection(a) {
        const r = a.reason instanceof Error ? a.reason : new Error(String(a.reason));
        if (r.stack)
            try {
                const o = await ka(r);
                this.sendError(o)
            } catch (o) {
                console.warn("Failed to map promise rejection stack:", o)
            }
    }
    interceptConsoleError() {
        console.error = (...a) => {
            this.originalConsoleError.apply(console, a);
            const r = a.find(o => o instanceof Error);
            if (r && r.stack)
                this.handleConsoleError(r);
            else if (a.length > 0) {
                const o = a.map(f => typeof f == "object" ? JSON.stringify(f) : String(f)).join(" ")
                  , c = new Error(o);
                this.handleConsoleError(c)
            }
        }
    }
    async handleConsoleError(a) {
        try {
            const r = await ka(a);
            this.sendError(r)
        } catch (r) {
            console.warn("Failed to map console error stack:", r)
        }
    }
    reportError(a) {
        this.handleReactError(a)
    }
    async handleReactError(a) {
        try {
            const r = await ka(a);
            this.sendError(r)
        } catch (r) {
            console.warn("Failed to map React error stack:", r)
        }
    }
    async sendError(a) {
        if (!a) {
            console.warn("error is too many");
            return
        }
        if (a.sourceContext.length !== 0)
            try {
                await this.client.post("runtime-error", a)
            } catch (r) {
                console.warn("Failed to send error to parent:", r)
            }
    }
    destroy() {
        console.error = this.originalConsoleError,
        this.client.destroy()
    }
}
function X0() {
    const u = new Q0;
    return window.runtimeErrorCollector = u,
    u
}
class k0 {
    _client;
    constructor() {
        this._client = new Ia(window.parent),
        this._domContentLoadedListener()
    }
    _domContentLoadedListener() {
        const a = () => {
            console.log("DOMContentLoaded"),
            this._client.post("DOMContentLoaded"),
            document.removeEventListener("DOMContentLoaded", a)
        }
        ;
        document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", a) : (console.log("DOMContentLoaded"),
        this._client.post("DOMContentLoaded"))
    }
}
function Z0() {
    return new k0
}
const Uo = u => {
    const a = "/preview/6899e9af-b54a-4abd-8ed3-965551a7ab4a/6358648";
    return u.startsWith(a) ? u.replaceAll(a, "") || "/" : u || "/"
}
  , K0 = "modulepreload"
  , J0 = function(u) {
    return "/preview/6899e9af-b54a-4abd-8ed3-965551a7ab4a/6358648/" + u
}
  , sm = {}
  , fg = function(a, r, o) {
    let c = Promise.resolve();
    if (r && r.length > 0) {
        let p = function(b) {
            return Promise.all(b.map(v => Promise.resolve(v).then(S => ({
                status: "fulfilled",
                value: S
            }), S => ({
                status: "rejected",
                reason: S
            }))))
        };
        var d = p;
        document.getElementsByTagName("link");
        const m = document.querySelector("meta[property=csp-nonce]")
          , g = m?.nonce || m?.getAttribute("nonce");
        c = p(r.map(b => {
            if (b = J0(b),
            b in sm)
                return;
            sm[b] = !0;
            const v = b.endsWith(".css")
              , S = v ? '[rel="stylesheet"]' : "";
            if (document.querySelector(`link[href="${b}"]${S}`))
                return;
            const x = document.createElement("link");
            if (x.rel = v ? "stylesheet" : K0,
            v || (x.as = "script"),
            x.crossOrigin = "",
            x.href = b,
            g && x.setAttribute("nonce", g),
            document.head.appendChild(x),
            v)
                return new Promise( (E, T) => {
                    x.addEventListener("load", E),
                    x.addEventListener("error", () => T(new Error(`Unable to preload CSS for ${b}`)))
                }
                )
        }
        ))
    }
    function f(m) {
        const g = new Event("vite:preloadError",{
            cancelable: !0
        });
        if (g.payload = m,
        window.dispatchEvent(g),
        !g.defaultPrevented)
            throw m
    }
    return c.then(m => {
        for (const g of m || [])
            g.status === "rejected" && f(g.reason);
        return a().catch(f)
    }
    )
};
async function $0() {
    await await fg( () => Promise.resolve().then( () => lx), []).then(a => a.navigatePromise).catch(a => (console.error(a),
    Promise.resolve( () => {}
    ))),
    window.REACT_APP_ROUTER = {
        push: (a, r) => {
            window.REACT_APP_NAVIGATE(a, r)
        }
        ,
        replace: (a, r, o) => {
            window.REACT_APP_NAVIGATE(a, {
                replace: !0,
                ...o
            })
        }
        ,
        forward: () => {
            window.REACT_APP_NAVIGATE(1)
        }
        ,
        back: () => {
            window.REACT_APP_NAVIGATE(-1)
        }
        ,
        refresh: () => {
            window.REACT_APP_NAVIGATE(0)
        }
        ,
        prefetch: (a, r) => {
            window.REACT_APP_NAVIGATE(a, r)
        }
    }
}
const dg = new Promise(u => {
    $0().then( () => {
        u(window.REACT_APP_ROUTER)
    }
    )
}
)
  , Ho = () => window.REACT_APP_ROUTER
  , hg = new Ia(window.parent)
  , Mo = async (u, a) => {
    await hg.post("routeWillChange", {
        next: Uo(u)
    }, a)
}
;
function F0(u) {
    const a = document.querySelector(u);
    a && a.scrollIntoView({
        behavior: "smooth"
    })
}
function W0() {
    const u = window.open;
    return window.open = function(a, r, o) {
        return a && typeof a == "string" && a.startsWith("#") ? (F0(a),
        null) : (u(a, "_blank", o),
        null)
    }
    ,
    () => {
        window.open = u
    }
}
function I0() {
    const u = async a => {
        const o = a.target.closest("a");
        if (!o || o.tagName !== "A")
            return;
        const c = o.getAttribute("href");
        if (c && !["#", "javascript:void(0)", ""].includes(c) && !c.startsWith("#")) {
            if (a.preventDefault(),
            c.startsWith("/")) {
                const f = Ho();
                await Mo(c, {
                    timeout: 500
                });
                const d = Uo(c);
                f.push(d);
                return
            }
            window.open(o.href, "_blank")
        }
    }
    ;
    return window.addEventListener("click", u, !0),
    () => {
        window.removeEventListener("click", u, !0)
    }
}
const om = u => u.startsWith("http://") || u.startsWith("https://");
function P0() {
    const u = () => {
        const a = Ho()
          , r = a.push;
        a.push = async function(c, f, d) {
            return om(c) ? (window.open(c, "_blank"),
            Promise.resolve(!1)) : (await Mo(c, {
                timeout: 500
            }),
            r.call(this, c, f, d))
        }
        ;
        const o = a.replace;
        a.replace = async function(c, f, d) {
            return om(c) ? (window.open(c, "_blank"),
            Promise.resolve(!1)) : (await Mo(c, {
                timeout: 500
            }),
            o.call(this, c, f, d))
        }
    }
    ;
    return window.addEventListener("load", u),
    () => {
        window.removeEventListener("load", u)
    }
}
async function ev() {
    await dg;
    const u = W0()
      , a = I0()
      , r = P0();
    return () => {
        hg.destroy(),
        u(),
        a(),
        r()
    }
}
async function tv() {
    const u = await fg( () => Promise.resolve().then( () => tx), void 0).then(f => f.default).catch(f => []);
    let a = []
      , r = 0;
    function o(f, d) {
        const {path: m="", children: g, index: p} = f;
        r++;
        const b = p === !0 || m === ""
          , v = m && m[0] === "/"
          , S = b ? d.path : `${d.path}/${m}`
          , x = v && !b ? m : S
          , E = {
            id: r,
            parentId: d.id,
            path: "/" + x.split("/").filter(Boolean).join("/")
        };
        /\*/.test(E.path) || a.push(E),
        g && g.forEach(T => o(T, E))
    }
    u.forEach(f => o(f, {
        id: 0,
        path: ""
    }));
    const c = new Set;
    return a = a.filter(f => c.has(f.path) ? !1 : (c.add(f.path),
    !0)),
    a
}
async function nv() {
    const u = new Ia(window.parent)
      , a = await tv();
    window.REACT_APP_ROUTES = a,
    u.post("routes", {
        routes: a
    }),
    u.on("getRouteInfo", async v => a),
    await dg,
    u.on("routeAction", async v => {
        const S = Ho()
          , {action: x, route: E} = v;
        switch (x) {
        case "goForward":
            S.forward();
            break;
        case "goBack":
            S.back();
            break;
        case "refresh":
            S.refresh();
            break;
        case "goTo":
            E && S.push(E);
            break;
        default:
            console.warn("Unknown action:", x)
        }
    }
    );
    function r() {
        const v = window.history.state?.index ?? 0
          , S = window.history.length > v + 1
          , x = v > 0
          , E = window.location.pathname;
        u.post("updateNavigationState", {
            canGoForward: S,
            canGoBack: x,
            currentRoute: Uo(E)
        })
    }
    function o() {
        const v = new MutationObserver(x => {
            x.forEach(E => {
                (E.type === "childList" || E.type === "characterData") && u.post("titleChanged", {
                    title: document.title
                })
            }
            )
        }
        )
          , S = document.querySelector("title");
        return u.post("titleChanged", {
            title: document.title
        }),
        S && v.observe(S, {
            childList: !0,
            characterData: !0,
            subtree: !0
        }),
        v
    }
    let c = o();
    function f() {
        c.disconnect(),
        setTimeout( () => {
            c = o()
        }
        , 100)
    }
    const d = window.history.pushState
      , m = window.history.replaceState
      , g = window.history.go
      , p = window.history.back
      , b = window.history.forward;
    return window.history.pushState = function(v, S, x) {
        d.apply(this, arguments),
        r(),
        f()
    }
    ,
    window.history.replaceState = function(v, S, x) {
        m.apply(this, arguments),
        r(),
        f()
    }
    ,
    window.history.go = function(v) {
        g.apply(this, arguments),
        setTimeout( () => {
            r(),
            f()
        }
        , 100)
    }
    ,
    window.history.back = function() {
        p.apply(this, arguments),
        setTimeout( () => {
            r(),
            f()
        }
        , 100)
    }
    ,
    window.history.forward = function() {
        b.apply(this, arguments),
        setTimeout( () => {
            r(),
            f()
        }
        , 100)
    }
    ,
    {
        destroy: () => {
            u.destroy(),
            c.disconnect()
        }
    }
}
var go = {
    exports: {}
}
  , ie = {};
var cm;
function lv() {
    if (cm)
        return ie;
    cm = 1;
    var u = Symbol.for("react.transitional.element")
      , a = Symbol.for("react.portal")
      , r = Symbol.for("react.fragment")
      , o = Symbol.for("react.strict_mode")
      , c = Symbol.for("react.profiler")
      , f = Symbol.for("react.consumer")
      , d = Symbol.for("react.context")
      , m = Symbol.for("react.forward_ref")
      , g = Symbol.for("react.suspense")
      , p = Symbol.for("react.memo")
      , b = Symbol.for("react.lazy")
      , v = Symbol.for("react.activity")
      , S = Symbol.iterator;
    function x(C) {
        return C === null || typeof C != "object" ? null : (C = S && C[S] || C["@@iterator"],
        typeof C == "function" ? C : null)
    }
    var E = {
        isMounted: function() {
            return !1
        },
        enqueueForceUpdate: function() {},
        enqueueReplaceState: function() {},
        enqueueSetState: function() {}
    }
      , T = Object.assign
      , w = {};
    function L(C, q, Z) {
        this.props = C,
        this.context = q,
        this.refs = w,
        this.updater = Z || E
    }
    L.prototype.isReactComponent = {},
    L.prototype.setState = function(C, q) {
        if (typeof C != "object" && typeof C != "function" && C != null)
            throw Error("takes an object of state variables to update or a function which returns an object of state variables.");
        this.updater.enqueueSetState(this, C, q, "setState")
    }
    ,
    L.prototype.forceUpdate = function(C) {
        this.updater.enqueueForceUpdate(this, C, "forceUpdate")
    }
    ;
    function U() {}
    U.prototype = L.prototype;
    function V(C, q, Z) {
        this.props = C,
        this.context = q,
        this.refs = w,
        this.updater = Z || E
    }
    var J = V.prototype = new U;
    J.constructor = V,
    T(J, L.prototype),
    J.isPureReactComponent = !0;
    var W = Array.isArray;
    function oe() {}
    var I = {
        H: null,
        A: null,
        T: null,
        S: null
    }
      , pe = Object.prototype.hasOwnProperty;
    function Ee(C, q, Z) {
        var $ = Z.ref;
        return {
            $$typeof: u,
            type: C,
            key: q,
            ref: $ !== void 0 ? $ : null,
            props: Z
        }
    }
    function Q(C, q) {
        return Ee(C.type, q, C.props)
    }
    function k(C) {
        return typeof C == "object" && C !== null && C.$$typeof === u
    }
    function K(C) {
        var q = {
            "=": "=0",
            ":": "=2"
        };
        return "$" + C.replace(/[=:]/g, function(Z) {
            return q[Z]
        })
    }
    var le = /\/+/g;
    function ce(C, q) {
        return typeof C == "object" && C !== null && C.key != null ? K("" + C.key) : q.toString(36)
    }
    function Ce(C) {
        switch (C.status) {
        case "fulfilled":
            return C.value;
        case "rejected":
            throw C.reason;
        default:
            switch (typeof C.status == "string" ? C.then(oe, oe) : (C.status = "pending",
            C.then(function(q) {
                C.status === "pending" && (C.status = "fulfilled",
                C.value = q)
            }, function(q) {
                C.status === "pending" && (C.status = "rejected",
                C.reason = q)
            })),
            C.status) {
            case "fulfilled":
                return C.value;
            case "rejected":
                throw C.reason
            }
        }
        throw C
    }
    function j(C, q, Z, $, ue) {
        var fe = typeof C;
        (fe === "undefined" || fe === "boolean") && (C = null);
        var we = !1;
        if (C === null)
            we = !0;
        else
            switch (fe) {
            case "bigint":
            case "string":
            case "number":
                we = !0;
                break;
            case "object":
                switch (C.$$typeof) {
                case u:
                case a:
                    we = !0;
                    break;
                case b:
                    return we = C._init,
                    j(we(C._payload), q, Z, $, ue)
                }
            }
        if (we)
            return ue = ue(C),
            we = $ === "" ? "." + ce(C, 0) : $,
            W(ue) ? (Z = "",
            we != null && (Z = we.replace(le, "$&/") + "/"),
            j(ue, q, Z, "", function(Zl) {
                return Zl
            })) : ue != null && (k(ue) && (ue = Q(ue, Z + (ue.key == null || C && C.key === ue.key ? "" : ("" + ue.key).replace(le, "$&/") + "/") + we)),
            q.push(ue)),
            1;
        we = 0;
        var nt = $ === "" ? "." : $ + ":";
        if (W(C))
            for (var He = 0; He < C.length; He++)
                $ = C[He],
                fe = nt + ce($, He),
                we += j($, q, Z, fe, ue);
        else if (He = x(C),
        typeof He == "function")
            for (C = He.call(C),
            He = 0; !($ = C.next()).done; )
                $ = $.value,
                fe = nt + ce($, He++),
                we += j($, q, Z, fe, ue);
        else if (fe === "object") {
            if (typeof C.then == "function")
                return j(Ce(C), q, Z, $, ue);
            throw q = String(C),
            Error("Objects are not valid as a React child (found: " + (q === "[object Object]" ? "object with keys {" + Object.keys(C).join(", ") + "}" : q) + "). If you meant to render a collection of children, use an array instead.")
        }
        return we
    }
    function X(C, q, Z) {
        if (C == null)
            return C;
        var $ = []
          , ue = 0;
        return j(C, $, "", "", function(fe) {
            return q.call(Z, fe, ue++)
        }),
        $
    }
    function te(C) {
        if (C._status === -1) {
            var q = C._result;
            q = q(),
            q.then(function(Z) {
                (C._status === 0 || C._status === -1) && (C._status = 1,
                C._result = Z)
            }, function(Z) {
                (C._status === 0 || C._status === -1) && (C._status = 2,
                C._result = Z)
            }),
            C._status === -1 && (C._status = 0,
            C._result = q)
        }
        if (C._status === 1)
            return C._result.default;
        throw C._result
    }
    var ve = typeof reportError == "function" ? reportError : function(C) {
        if (typeof window == "object" && typeof window.ErrorEvent == "function") {
            var q = new window.ErrorEvent("error",{
                bubbles: !0,
                cancelable: !0,
                message: typeof C == "object" && C !== null && typeof C.message == "string" ? String(C.message) : String(C),
                error: C
            });
            if (!window.dispatchEvent(q))
                return
        } else if (typeof process == "object" && typeof process.emit == "function") {
            process.emit("uncaughtException", C);
            return
        }
        console.error(C)
    }
      , _e = {
        map: X,
        forEach: function(C, q, Z) {
            X(C, function() {
                q.apply(this, arguments)
            }, Z)
        },
        count: function(C) {
            var q = 0;
            return X(C, function() {
                q++
            }),
            q
        },
        toArray: function(C) {
            return X(C, function(q) {
                return q
            }) || []
        },
        only: function(C) {
            if (!k(C))
                throw Error("React.Children.only expected to receive a single React element child.");
            return C
        }
    };
    return ie.Activity = v,
    ie.Children = _e,
    ie.Component = L,
    ie.Fragment = r,
    ie.Profiler = c,
    ie.PureComponent = V,
    ie.StrictMode = o,
    ie.Suspense = g,
    ie.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = I,
    ie.__COMPILER_RUNTIME = {
        __proto__: null,
        c: function(C) {
            return I.H.useMemoCache(C)
        }
    },
    ie.cache = function(C) {
        return function() {
            return C.apply(null, arguments)
        }
    }
    ,
    ie.cacheSignal = function() {
        return null
    }
    ,
    ie.cloneElement = function(C, q, Z) {
        if (C == null)
            throw Error("The argument must be a React element, but you passed " + C + ".");
        var $ = T({}, C.props)
          , ue = C.key;
        if (q != null)
            for (fe in q.key !== void 0 && (ue = "" + q.key),
            q)
                !pe.call(q, fe) || fe === "key" || fe === "__self" || fe === "__source" || fe === "ref" && q.ref === void 0 || ($[fe] = q[fe]);
        var fe = arguments.length - 2;
        if (fe === 1)
            $.children = Z;
        else if (1 < fe) {
            for (var we = Array(fe), nt = 0; nt < fe; nt++)
                we[nt] = arguments[nt + 2];
            $.children = we
        }
        return Ee(C.type, ue, $)
    }
    ,
    ie.createContext = function(C) {
        return C = {
            $$typeof: d,
            _currentValue: C,
            _currentValue2: C,
            _threadCount: 0,
            Provider: null,
            Consumer: null
        },
        C.Provider = C,
        C.Consumer = {
            $$typeof: f,
            _context: C
        },
        C
    }
    ,
    ie.createElement = function(C, q, Z) {
        var $, ue = {}, fe = null;
        if (q != null)
            for ($ in q.key !== void 0 && (fe = "" + q.key),
            q)
                pe.call(q, $) && $ !== "key" && $ !== "__self" && $ !== "__source" && (ue[$] = q[$]);
        var we = arguments.length - 2;
        if (we === 1)
            ue.children = Z;
        else if (1 < we) {
            for (var nt = Array(we), He = 0; He < we; He++)
                nt[He] = arguments[He + 2];
            ue.children = nt
        }
        if (C && C.defaultProps)
            for ($ in we = C.defaultProps,
            we)
                ue[$] === void 0 && (ue[$] = we[$]);
        return Ee(C, fe, ue)
    }
    ,
    ie.createRef = function() {
        return {
            current: null
        }
    }
    ,
    ie.forwardRef = function(C) {
        return {
            $$typeof: m,
            render: C
        }
    }
    ,
    ie.isValidElement = k,
    ie.lazy = function(C) {
        return {
            $$typeof: b,
            _payload: {
                _status: -1,
                _result: C
            },
            _init: te
        }
    }
    ,
    ie.memo = function(C, q) {
        return {
            $$typeof: p,
            type: C,
            compare: q === void 0 ? null : q
        }
    }
    ,
    ie.startTransition = function(C) {
        var q = I.T
          , Z = {};
        I.T = Z;
        try {
            var $ = C()
              , ue = I.S;
            ue !== null && ue(Z, $),
            typeof $ == "object" && $ !== null && typeof $.then == "function" && $.then(oe, ve)
        } catch (fe) {
            ve(fe)
        } finally {
            q !== null && Z.types !== null && (q.types = Z.types),
            I.T = q
        }
    }
    ,
    ie.unstable_useCacheRefresh = function() {
        return I.H.useCacheRefresh()
    }
    ,
    ie.use = function(C) {
        return I.H.use(C)
    }
    ,
    ie.useActionState = function(C, q, Z) {
        return I.H.useActionState(C, q, Z)
    }
    ,
    ie.useCallback = function(C, q) {
        return I.H.useCallback(C, q)
    }
    ,
    ie.useContext = function(C) {
        return I.H.useContext(C)
    }
    ,
    ie.useDebugValue = function() {}
    ,
    ie.useDeferredValue = function(C, q) {
        return I.H.useDeferredValue(C, q)
    }
    ,
    ie.useEffect = function(C, q) {
        return I.H.useEffect(C, q)
    }
    ,
    ie.useEffectEvent = function(C) {
        return I.H.useEffectEvent(C)
    }
    ,
    ie.useId = function() {
        return I.H.useId()
    }
    ,
    ie.useImperativeHandle = function(C, q, Z) {
        return I.H.useImperativeHandle(C, q, Z)
    }
    ,
    ie.useInsertionEffect = function(C, q) {
        return I.H.useInsertionEffect(C, q)
    }
    ,
    ie.useLayoutEffect = function(C, q) {
        return I.H.useLayoutEffect(C, q)
    }
    ,
    ie.useMemo = function(C, q) {
        return I.H.useMemo(C, q)
    }
    ,
    ie.useOptimistic = function(C, q) {
        return I.H.useOptimistic(C, q)
    }
    ,
    ie.useReducer = function(C, q, Z) {
        return I.H.useReducer(C, q, Z)
    }
    ,
    ie.useRef = function(C) {
        return I.H.useRef(C)
    }
    ,
    ie.useState = function(C) {
        return I.H.useState(C)
    }
    ,
    ie.useSyncExternalStore = function(C, q, Z) {
        return I.H.useSyncExternalStore(C, q, Z)
    }
    ,
    ie.useTransition = function() {
        return I.H.useTransition()
    }
    ,
    ie.version = "19.2.4",
    ie
}
var fm;
function Bo() {
    return fm || (fm = 1,
    go.exports = lv()),
    go.exports
}
var B = Bo();
const dm = v0(B);
var po = {
    exports: {}
}
  , Ya = {};
var hm;
function av() {
    if (hm)
        return Ya;
    hm = 1;
    var u = Symbol.for("react.transitional.element")
      , a = Symbol.for("react.fragment");
    function r(o, c, f) {
        var d = null;
        if (f !== void 0 && (d = "" + f),
        c.key !== void 0 && (d = "" + c.key),
        "key"in c) {
            f = {};
            for (var m in c)
                m !== "key" && (f[m] = c[m])
        } else
            f = c;
        return c = f.ref,
        {
            $$typeof: u,
            type: o,
            key: d,
            ref: c !== void 0 ? c : null,
            props: f
        }
    }
    return Ya.Fragment = a,
    Ya.jsx = r,
    Ya.jsxs = r,
    Ya
}
var mm;
function iv() {
    return mm || (mm = 1,
    po.exports = av()),
    po.exports
}
var A = iv()
  , yo = {
    exports: {}
}
  , Eu = {};
var gm;
function uv() {
    if (gm)
        return Eu;
    gm = 1;
    var u = Symbol.for("react.fragment");
    return Eu.Fragment = u,
    Eu.jsxDEV = void 0,
    Eu
}
var pm;
function rv() {
    return pm || (pm = 1,
    yo.exports = uv()),
    yo.exports
}
var ym = rv();
class mg {
    static getFiberFromDOMNode(a) {
        if (!a)
            return null;
        const r = Object.keys(a).find(o => o.startsWith("__reactFiber$") || o.startsWith("__reactInternalInstance$"));
        return r ? a[r] : null
    }
}
const gg = new WeakMap
  , pg = new WeakMap
  , vm = new WeakMap
  , vo = new WeakMap
  , bm = new WeakMap
  , xm = new WeakMap
  , bo = (u, a) => {
    try {
        pg.set(u, a);
        const r = mg.getFiberFromDOMNode(u);
        r && gg.set(r, a)
    } catch {}
}
  , _u = (u, a) => {
    if (!u)
        return r => {
            r instanceof HTMLElement && bo(r, a)
        }
        ;
    if (typeof u == "function") {
        let r = vo.get(u);
        r || (r = [],
        vo.set(u, r)),
        r.push(a);
        let o = vm.get(u);
        return o || (o = c => {
            if (c instanceof HTMLElement) {
                const f = vo.get(u);
                if (f && f.length > 0) {
                    const d = f.shift();
                    bo(c, d)
                }
            }
            u(c)
        }
        ,
        vm.set(u, o)),
        o
    }
    if (u && typeof u == "object" && "current"in u) {
        xm.set(u, a);
        let r = bm.get(u);
        return r || (r = o => {
            if (o instanceof HTMLElement) {
                const c = xm.get(u);
                c && bo(o, c)
            }
            u.current = o
        }
        ,
        bm.set(u, r)),
        r
    }
}
;
function sv() {
    const u = dm.createElement
      , a = A.jsx
      , r = A.jsxs
      , o = ym.jsxDEV
      , c = () => {
        const d = new Error;
        return () => d
    }
      , f = d => typeof d == "string";
    dm.createElement = function(d, m, ...g) {
        if (!f(d) && typeof d != "function")
            return u(d, m, ...g);
        const p = c()
          , b = m ? {
            ...m
        } : {}
          , v = _u(b.ref, p);
        return v && (b.ref = v),
        u(d, b, ...g)
    }
    ,
    A.jsx = function(d, m, g) {
        if (!f(d) && typeof d != "function")
            return a(d, m, g);
        const p = c()
          , b = m ? {
            ...m
        } : {}
          , v = _u(b.ref, p);
        return v && (b.ref = v),
        a(d, b, g)
    }
    ,
    A.jsxs = function(d, m, g) {
        if (!f(d) && typeof d != "function")
            return r(d, m, g);
        const p = c()
          , b = m ? {
            ...m
        } : {}
          , v = _u(b.ref, p);
        return v && (b.ref = v),
        r(d, b, g)
    }
    ,
    o && (ym.jsxDEV = function(d, m, g, p, b, v) {
        if (!f(d) && typeof d != "function")
            return o(d, m, g, p, b, v);
        const S = c()
          , x = m ? {
            ...m
        } : {}
          , E = _u(x.ref, S);
        return E && (x.ref = E),
        o(d, x, g, p, b, v)
    }
    )
}
function ov(u) {
    const a = document.querySelector(u);
    if (!a)
        return null;
    const r = a.tagName.toLowerCase()
      , o = pg.get(a);
    if (o)
        return {
            element: a,
            tagName: r,
            debugError: o()
        };
    const c = mg.getFiberFromDOMNode(a);
    if (c) {
        const f = gg.get(c);
        if (f)
            return {
                element: a,
                tagName: r,
                debugError: f()
            }
    }
    return null
}
sv();
function cv() {
    const u = new WeakMap
      , a = new Ia(window.parent);
    return a.on("get-element-source", async ({selector: r}) => {
        const o = ov(r);
        if (!o)
            return null;
        const {element: c, tagName: f, debugError: d} = o;
        if (u.has(c))
            return u.get(c);
        const m = await ka(d, 10, f);
        if (!m)
            return null;
        const p = {
            ...m.sourceContext.filter(b => !b.file.includes("node_modules"))[0],
            domInfo: {
                tagName: c.tagName,
                textContent: c.textContent.slice(0, 300)
            }
        };
        return u.set(c, p),
        p
    }
    ),
    () => {
        a.destroy()
    }
}
const fv = !0;
console.log("Is preview build:", fv);
async function dv() {
    X0(),
    ev(),
    Z0(),
    nv(),
    cv()
}
dv();
const hv = "phc_V7JMHB0fVJGRu8UHyrsj6pSL1BS76P5zD8qCi7lrTTV"
  , Je = {
    colors: {
        text: "#5D5D5D",
        white: "#FFFFFF",
        border: "rgba(0, 10, 36, 0.08)"
    },
    font: {
        family: '"Geist"',
        weight: "600",
        size: {
            normal: "14px",
            button: "18px"
        },
        lineHeight: "20px"
    },
    button: {
        gradient: "linear-gradient(180deg, #A797FF 0%, #7057FF 100%)"
    },
    shadow: "0px 8px 12px 0px rgba(9, 10, 20, 0.06)",
    zIndex: `${Number.MAX_SAFE_INTEGER}`
}
  , Sm = {
    close: `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#2D303D" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>')}`,
    generate: `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" fill="none" width="16" height="16" viewBox="0 0 16 16"><path fill-rule="evenodd" d="M4.87 4.94c.227-.71 1.21-.723 1.456-.02l1.177 3.378 3.101 1.013c.708.231.714 1.216.01 1.455l-3.183 1.082-1.105 3.17c-.245.704-1.23.69-1.455-.02l-.989-3.107-3.367-1.203c-.702-.25-.68-1.234.04-1.455l3.282-1.016 1.043-3.277Z" fill="#FFF"/><path fill-rule="evenodd" d="M12.238 1.3c.167-.667 1.1-.667 1.266 0l.388 1.551 1.55.388c.666.166.667 1.1 0 1.266l-1.55.388-.388 1.55c-.167.666-1.1.667-1.266 0l-.388-1.55-1.55-.388c-.667-.166-.667-1.1 0-1.266l1.55-.388.388-1.551Z" fill="#FFF"/></svg>')}`
}
//   , Za = {
//     readdyLogo: "https://public.readdy.ai/gen_page/readdy-logo.png",
//     watermarkLogo: "https://public.readdy.ai/gen_page/watermark.png",
//     readdyLink: "https://readdy.ai?ref=b",
//     fontStylesheet: "https://fonts.googleapis.com/css2?family=Geist:wght@600&display=swap",
//     posthogCDN: "https://cdn.jsdelivr.net/npm/posthog-js@1.96.1/dist/array.full.min.js"
// }
//   , Em = {
//     en: {
//         prefix: "This Website is Made with",
//         suffix: ". You can also get one like this in minutes",
//         button: "Get one for FREE"
//     },
//     zh: {
//         prefix: "本网站来自",
//         suffix: "你也可以在几分钟内拥有同样的页面",
//         button: "立即免费拥有"
//     }
// }
//   , mv = () => navigator.language?.toLowerCase().startsWith("zh") ?? !1
//   , xo = () => mv() ? Em.zh : Em.en
//   , gv = () => window.innerWidth > 768 && !("ontouchstart"in window)
//   , pv = () => {
//     const u = window.location.hostname;
//     return ["readdy.ai", "dev.readdy.ai", "localhost"].some(r => u === r || u.endsWith(`.${r}`))
// }
// ;
function yv() {
    if (window.posthog)
        return;
    const u = document.createElement("script");
    u.src = Za.posthogCDN,
    u.async = !0,
    u.onload = () => {
        window.posthog?.init(hv, {
            api_host: "https://us.i.posthog.com",
            autocapture: !1,
            capture_pageview: !1,
            capture_pageleave: !1,
            disable_session_recording: !0,
            disable_scroll_properties: !0,
            capture_performance: {
                web_vitals: !1
            },
            rageclick: !1,
            loaded: function(a) {
                a.sessionRecording && a.sessionRecording.stopRecording()
            }
        })
    }
    ,
    document.head.appendChild(u)
}
function _m(u, a) {
    window.posthog?.capture(u, {
        ...a,
        version: 2
    })
}
function Yt(u, a) {
    Object.assign(u.style, a)
}
function So(u, a="0") {
    Yt(u, {
        color: Je.colors.text,
        fontFamily: Je.font.family,
        fontSize: Je.font.size.normal,
        lineHeight: Je.font.lineHeight,
        fontWeight: Je.font.weight,
        whiteSpace: "nowrap",
        marginRight: a
    })
}
function wu(u, a="row") {
    Yt(u, {
        display: "flex",
        flexDirection: a,
        alignItems: "center",
        justifyContent: "center"
    })
}
// function vv() {
//     if (pv())
//         return;
//     const u = "https://readdy.ai/api/public/user/is_free"
//       , a = "6899e9af-b54a-4abd-8ed3-965551a7ab4a";
//     async function r(x) {
//         try {
//             return !(await (await fetch(`${u}?projectId=${x}`, {
//                 method: "GET",
//                 headers: {
//                     "Content-Type": "application/json"
//                 }
//             })).json()).data.is_free
//         } catch {
//             return !0
//         }
//     }
    // function o() {
    //     document.querySelector('link[rel="icon"]')?.remove();
    //     const x = document.createElement("link");
    //     x.type = "image/png",
    //     x.rel = "icon",
    //     x.href = Za.readdyLogo,
    //     document.head.appendChild(x);
    //     const E = document.createElement("link");
    //     E.rel = "stylesheet",
    //     E.href = Za.fontStylesheet,
    //     document.head.appendChild(E)
    // }
    // function c(x) {
    //     _m(x),
    //     window.open(Za.readdyLink, "_blank")
    // }
    function f() {
        const x = document.createElement("div");
        x.id = "close-button",
        Yt(x, {
            position: "absolute",
            top: "-12px",
            right: "-12px",
            width: "32px",
            height: "32px",
            backgroundColor: Je.colors.white,
            borderRadius: "50%",
            borderStyle: "solid",
            borderWidth: "1px",
            borderColor: Je.colors.border,
            cursor: "pointer",
            boxShadow: Je.shadow
        }),
        wu(x);
        const E = document.createElement("img");
        return E.src = Sm.close,
        Yt(E, {
            width: "24px",
            height: "24px"
        }),
        x.appendChild(E),
        x.addEventListener("click", T => {
            T.stopPropagation(),
            _m("watermark_close_button_click"),
            document.getElementById("watermark")?.remove()
        }
        ),
        x
    }
    function d(x) {
        const E = document.createElement("div");
        E.id = "generate-button",
        Yt(E, {
            padding: x ? "8px 16px" : "10px 20px",
            background: Je.button.gradient,
            borderRadius: "999px",
            border: "none",
            gap: "6px",
            cursor: "pointer",
            marginLeft: x ? "12px" : "0",
            whiteSpace: "nowrap",
            width: x ? "auto" : "100%"
        }),
        wu(E);
        const T = document.createElement("img");
        T.src = Sm.generate,
        Yt(T, {
            width: "16px",
            height: "16px",
            flexShrink: "0"
        });
        const w = document.createElement("span");
        return w.textContent = xo().button,
        Yt(w, {
            color: Je.colors.white,
            fontFamily: Je.font.family,
            fontSize: Je.font.size.button,
            fontWeight: Je.font.weight,
            lineHeight: Je.font.lineHeight
        }),
        E.append(T, w),
        E.addEventListener("click", L => {
            L.stopPropagation(),
            c("watermark_create_button_click")
        }
        ),
        E
    }
    function m() {
        const x = document.createElement("img");
        return x.src = Za.watermarkLogo,
        Yt(x, {
            width: "92px",
            height: "auto",
            paddingLeft: "8px",
            flexShrink: "0"
        }),
        x
    }
    function g(x) {
        const E = xo()
          , T = document.createElement("div");
        T.textContent = E.prefix,
        So(T);
        const w = m()
          , L = document.createElement("div");
        L.textContent = E.suffix,
        So(L, "12px"),
        x.append(T, w, L, d(!0))
    }
    function p(x, E) {
        const T = document.createElement("div");
        return T.textContent = x,
        So(T),
        E && Yt(T, E),
        T
    }
    function b(x) {
        const {prefix: E, suffix: T} = xo()
          , [w,L] = T.startsWith(".") ? [".", T.slice(1).trim()] : ["", T]
          , U = document.createElement("div");
        wu(U),
        U.style.marginBottom = "4px",
        U.append(p(E, {
            marginRight: "6px"
        }), m(), ...w ? [p(w)] : []),
        x.append(U, p(L, {
            textAlign: "center",
            marginBottom: "12px"
        }), d(!1))
    }
    function v() {
        const x = gv()
          , E = document.createElement("div");
        return E.id = "watermark",
        Yt(E, {
            zIndex: Je.zIndex,
            position: "fixed",
            bottom: "24px",
            left: "50%",
            transform: "translateX(-50%)",
            width: x ? "fit-content" : "calc(100% - 32px)",
            maxWidth: x ? "none" : "100%",
            backgroundColor: Je.colors.white,
            borderStyle: "solid",
            borderWidth: "1px",
            borderRadius: x ? "999px" : "36px",
            borderColor: Je.colors.border,
            padding: x ? "12px 20px" : "16px",
            boxShadow: Je.shadow,
            cursor: "pointer"
        }),
        wu(E, x ? "row" : "column"),
        E.appendChild(f()),
        x ? g(E) : b(E),
        E.addEventListener("click", T => {
            T.target.closest("#generate-button, #close-button") || c("watermark_create_button_click")
        }
        ),
        E
    }
    function S(x) {
        const E = document.getElementById("watermark");
        !E && !x ? (document.body.appendChild(v()),
        o(),
        yv()) : x && E && E.remove()
    }
    r(a).then(S)
}
vv();
const ae = u => typeof u == "string"
  , Va = () => {
    let u, a;
    const r = new Promise( (o, c) => {
        u = o,
        a = c
    }
    );
    return r.resolve = u,
    r.reject = a,
    r
}
  , wm = u => u == null ? "" : "" + u
  , bv = (u, a, r) => {
    u.forEach(o => {
        a[o] && (r[o] = a[o])
    }
    )
}
  , xv = /###/g
  , Cm = u => u && u.indexOf("###") > -1 ? u.replace(xv, ".") : u
  , Om = u => !u || ae(u)
  , Ja = (u, a, r) => {
    const o = ae(a) ? a.split(".") : a;
    let c = 0;
    for (; c < o.length - 1; ) {
        if (Om(u))
            return {};
        const f = Cm(o[c]);
        !u[f] && r && (u[f] = new r),
        Object.prototype.hasOwnProperty.call(u, f) ? u = u[f] : u = {},
        ++c
    }
    return Om(u) ? {} : {
        obj: u,
        k: Cm(o[c])
    }
}
  , Tm = (u, a, r) => {
    const {obj: o, k: c} = Ja(u, a, Object);
    if (o !== void 0 || a.length === 1) {
        o[c] = r;
        return
    }
    let f = a[a.length - 1]
      , d = a.slice(0, a.length - 1)
      , m = Ja(u, d, Object);
    for (; m.obj === void 0 && d.length; )
        f = `${d[d.length - 1]}.${f}`,
        d = d.slice(0, d.length - 1),
        m = Ja(u, d, Object),
        m?.obj && typeof m.obj[`${m.k}.${f}`] < "u" && (m.obj = void 0);
    m.obj[`${m.k}.${f}`] = r
}
  , Sv = (u, a, r, o) => {
    const {obj: c, k: f} = Ja(u, a, Object);
    c[f] = c[f] || [],
    c[f].push(r)
}
  , Nu = (u, a) => {
    const {obj: r, k: o} = Ja(u, a);
    if (r && Object.prototype.hasOwnProperty.call(r, o))
        return r[o]
}
  , Ev = (u, a, r) => {
    const o = Nu(u, r);
    return o !== void 0 ? o : Nu(a, r)
}
  , yg = (u, a, r) => {
    for (const o in a)
        o !== "__proto__" && o !== "constructor" && (o in u ? ae(u[o]) || u[o]instanceof String || ae(a[o]) || a[o]instanceof String ? r && (u[o] = a[o]) : yg(u[o], a[o], r) : u[o] = a[o]);
    return u
}
  , Yl = u => u.replace(/[\-\[\]\/\{\}\(\)\*\+\?\.\\\^\$\|]/g, "\\$&");
var _v = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
    "/": "&#x2F;"
};
const wv = u => ae(u) ? u.replace(/[&<>"'\/]/g, a => _v[a]) : u;
class Cv {
    constructor(a) {
        this.capacity = a,
        this.regExpMap = new Map,
        this.regExpQueue = []
    }
    getRegExp(a) {
        const r = this.regExpMap.get(a);
        if (r !== void 0)
            return r;
        const o = new RegExp(a);
        return this.regExpQueue.length === this.capacity && this.regExpMap.delete(this.regExpQueue.shift()),
        this.regExpMap.set(a, o),
        this.regExpQueue.push(a),
        o
    }
}
const Ov = [" ", ",", "?", "!", ";"]
  , Tv = new Cv(20)
  , Av = (u, a, r) => {
    a = a || "",
    r = r || "";
    const o = Ov.filter(d => a.indexOf(d) < 0 && r.indexOf(d) < 0);
    if (o.length === 0)
        return !0;
    const c = Tv.getRegExp(`(${o.map(d => d === "?" ? "\\?" : d).join("|")})`);
    let f = !c.test(u);
    if (!f) {
        const d = u.indexOf(r);
        d > 0 && !c.test(u.substring(0, d)) && (f = !0)
    }
    return f
}
  , zo = (u, a, r=".") => {
    if (!u)
        return;
    if (u[a])
        return Object.prototype.hasOwnProperty.call(u, a) ? u[a] : void 0;
    const o = a.split(r);
    let c = u;
    for (let f = 0; f < o.length; ) {
        if (!c || typeof c != "object")
            return;
        let d, m = "";
        for (let g = f; g < o.length; ++g)
            if (g !== f && (m += r),
            m += o[g],
            d = c[m],
            d !== void 0) {
                if (["string", "number", "boolean"].indexOf(typeof d) > -1 && g < o.length - 1)
                    continue;
                f += g - f + 1;
                break
            }
        c = d
    }
    return c
}
  , $a = u => u?.replace("_", "-")
  , Rv = {
    type: "logger",
    log(u) {
        this.output("log", u)
    },
    warn(u) {
        this.output("warn", u)
    },
    error(u) {
        this.output("error", u)
    },
    output(u, a) {
        console?.[u]?.apply?.(console, a)
    }
};
class Mu {
    constructor(a, r={}) {
        this.init(a, r)
    }
    init(a, r={}) {
        this.prefix = r.prefix || "i18next:",
        this.logger = a || Rv,
        this.options = r,
        this.debug = r.debug
    }
    log(...a) {
        return this.forward(a, "log", "", !0)
    }
    warn(...a) {
        return this.forward(a, "warn", "", !0)
    }
    error(...a) {
        return this.forward(a, "error", "")
    }
    deprecate(...a) {
        return this.forward(a, "warn", "WARNING DEPRECATED: ", !0)
    }
    forward(a, r, o, c) {
        return c && !this.debug ? null : (ae(a[0]) && (a[0] = `${o}${this.prefix} ${a[0]}`),
        this.logger[r](a))
    }
    create(a) {
        return new Mu(this.logger,{
            prefix: `${this.prefix}:${a}:`,
            ...this.options
        })
    }
    clone(a) {
        return a = a || this.options,
        a.prefix = a.prefix || this.prefix,
        new Mu(this.logger,a)
    }
}
var Vt = new Mu;
class ju {
    constructor() {
        this.observers = {}
    }
    on(a, r) {
        return a.split(" ").forEach(o => {
            this.observers[o] || (this.observers[o] = new Map);
            const c = this.observers[o].get(r) || 0;
            this.observers[o].set(r, c + 1)
        }
        ),
        this
    }
    off(a, r) {
        if (this.observers[a]) {
            if (!r) {
                delete this.observers[a];
                return
            }
            this.observers[a].delete(r)
        }
    }
    emit(a, ...r) {
        this.observers[a] && Array.from(this.observers[a].entries()).forEach( ([c,f]) => {
            for (let d = 0; d < f; d++)
                c(...r)
        }
        ),
        this.observers["*"] && Array.from(this.observers["*"].entries()).forEach( ([c,f]) => {
            for (let d = 0; d < f; d++)
                c.apply(c, [a, ...r])
        }
        )
    }
}
class Am extends ju {
    constructor(a, r={
        ns: ["translation"],
        defaultNS: "translation"
    }) {
        super(),
        this.data = a || {},
        this.options = r,
        this.options.keySeparator === void 0 && (this.options.keySeparator = "."),
        this.options.ignoreJSONStructure === void 0 && (this.options.ignoreJSONStructure = !0)
    }
    addNamespaces(a) {
        this.options.ns.indexOf(a) < 0 && this.options.ns.push(a)
    }
    removeNamespaces(a) {
        const r = this.options.ns.indexOf(a);
        r > -1 && this.options.ns.splice(r, 1)
    }
    getResource(a, r, o, c={}) {
        const f = c.keySeparator !== void 0 ? c.keySeparator : this.options.keySeparator
          , d = c.ignoreJSONStructure !== void 0 ? c.ignoreJSONStructure : this.options.ignoreJSONStructure;
        let m;
        a.indexOf(".") > -1 ? m = a.split(".") : (m = [a, r],
        o && (Array.isArray(o) ? m.push(...o) : ae(o) && f ? m.push(...o.split(f)) : m.push(o)));
        const g = Nu(this.data, m);
        return !g && !r && !o && a.indexOf(".") > -1 && (a = m[0],
        r = m[1],
        o = m.slice(2).join(".")),
        g || !d || !ae(o) ? g : zo(this.data?.[a]?.[r], o, f)
    }
    addResource(a, r, o, c, f={
        silent: !1
    }) {
        const d = f.keySeparator !== void 0 ? f.keySeparator : this.options.keySeparator;
        let m = [a, r];
        o && (m = m.concat(d ? o.split(d) : o)),
        a.indexOf(".") > -1 && (m = a.split("."),
        c = r,
        r = m[1]),
        this.addNamespaces(r),
        Tm(this.data, m, c),
        f.silent || this.emit("added", a, r, o, c)
    }
    addResources(a, r, o, c={
        silent: !1
    }) {
        for (const f in o)
            (ae(o[f]) || Array.isArray(o[f])) && this.addResource(a, r, f, o[f], {
                silent: !0
            });
        c.silent || this.emit("added", a, r, o)
    }
    addResourceBundle(a, r, o, c, f, d={
        silent: !1,
        skipCopy: !1
    }) {
        let m = [a, r];
        a.indexOf(".") > -1 && (m = a.split("."),
        c = o,
        o = r,
        r = m[1]),
        this.addNamespaces(r);
        let g = Nu(this.data, m) || {};
        d.skipCopy || (o = JSON.parse(JSON.stringify(o))),
        c ? yg(g, o, f) : g = {
            ...g,
            ...o
        },
        Tm(this.data, m, g),
        d.silent || this.emit("added", a, r, o)
    }
    removeResourceBundle(a, r) {
        this.hasResourceBundle(a, r) && delete this.data[a][r],
        this.removeNamespaces(r),
        this.emit("removed", a, r)
    }
    hasResourceBundle(a, r) {
        return this.getResource(a, r) !== void 0
    }
    getResourceBundle(a, r) {
        return r || (r = this.options.defaultNS),
        this.getResource(a, r)
    }
    getDataByLanguage(a) {
        return this.data[a]
    }
    hasLanguageSomeTranslations(a) {
        const r = this.getDataByLanguage(a);
        return !!(r && Object.keys(r) || []).find(c => r[c] && Object.keys(r[c]).length > 0)
    }
    toJSON() {
        return this.data
    }
}
var vg = {
    processors: {},
    addPostProcessor(u) {
        this.processors[u.name] = u
    },
    handle(u, a, r, o, c) {
        return u.forEach(f => {
            a = this.processors[f]?.process(a, r, o, c) ?? a
        }
        ),
        a
    }
};
const bg = Symbol("i18next/PATH_KEY");
function Nv() {
    const u = []
      , a = Object.create(null);
    let r;
    return a.get = (o, c) => (r?.revoke?.(),
    c === bg ? u : (u.push(c),
    r = Proxy.revocable(o, a),
    r.proxy)),
    Proxy.revocable(Object.create(null), a).proxy
}
function Lo(u, a) {
    const {[bg]: r} = u(Nv());
    return r.join(a?.keySeparator ?? ".")
}
const Rm = {}
  , Nm = u => !ae(u) && typeof u != "boolean" && typeof u != "number";
class zu extends ju {
    constructor(a, r={}) {
        super(),
        bv(["resourceStore", "languageUtils", "pluralResolver", "interpolator", "backendConnector", "i18nFormat", "utils"], a, this),
        this.options = r,
        this.options.keySeparator === void 0 && (this.options.keySeparator = "."),
        this.logger = Vt.create("translator")
    }
    changeLanguage(a) {
        a && (this.language = a)
    }
    exists(a, r={
        interpolation: {}
    }) {
        const o = {
            ...r
        };
        return a == null ? !1 : this.resolve(a, o)?.res !== void 0
    }
    extractFromKey(a, r) {
        let o = r.nsSeparator !== void 0 ? r.nsSeparator : this.options.nsSeparator;
        o === void 0 && (o = ":");
        const c = r.keySeparator !== void 0 ? r.keySeparator : this.options.keySeparator;
        let f = r.ns || this.options.defaultNS || [];
        const d = o && a.indexOf(o) > -1
          , m = !this.options.userDefinedKeySeparator && !r.keySeparator && !this.options.userDefinedNsSeparator && !r.nsSeparator && !Av(a, o, c);
        if (d && !m) {
            const g = a.match(this.interpolator.nestingRegexp);
            if (g && g.length > 0)
                return {
                    key: a,
                    namespaces: ae(f) ? [f] : f
                };
            const p = a.split(o);
            (o !== c || o === c && this.options.ns.indexOf(p[0]) > -1) && (f = p.shift()),
            a = p.join(c)
        }
        return {
            key: a,
            namespaces: ae(f) ? [f] : f
        }
    }
    translate(a, r, o) {
        let c = typeof r == "object" ? {
            ...r
        } : r;
        if (typeof c != "object" && this.options.overloadTranslationOptionHandler && (c = this.options.overloadTranslationOptionHandler(arguments)),
        typeof options == "object" && (c = {
            ...c
        }),
        c || (c = {}),
        a == null)
            return "";
        typeof a == "function" && (a = Lo(a, c)),
        Array.isArray(a) || (a = [String(a)]);
        const f = c.returnDetails !== void 0 ? c.returnDetails : this.options.returnDetails
          , d = c.keySeparator !== void 0 ? c.keySeparator : this.options.keySeparator
          , {key: m, namespaces: g} = this.extractFromKey(a[a.length - 1], c)
          , p = g[g.length - 1];
        let b = c.nsSeparator !== void 0 ? c.nsSeparator : this.options.nsSeparator;
        b === void 0 && (b = ":");
        const v = c.lng || this.language
          , S = c.appendNamespaceToCIMode || this.options.appendNamespaceToCIMode;
        if (v?.toLowerCase() === "cimode")
            return S ? f ? {
                res: `${p}${b}${m}`,
                usedKey: m,
                exactUsedKey: m,
                usedLng: v,
                usedNS: p,
                usedParams: this.getUsedParamsDetails(c)
            } : `${p}${b}${m}` : f ? {
                res: m,
                usedKey: m,
                exactUsedKey: m,
                usedLng: v,
                usedNS: p,
                usedParams: this.getUsedParamsDetails(c)
            } : m;
        const x = this.resolve(a, c);
        let E = x?.res;
        const T = x?.usedKey || m
          , w = x?.exactUsedKey || m
          , L = ["[object Number]", "[object Function]", "[object RegExp]"]
          , U = c.joinArrays !== void 0 ? c.joinArrays : this.options.joinArrays
          , V = !this.i18nFormat || this.i18nFormat.handleAsObject
          , J = c.count !== void 0 && !ae(c.count)
          , W = zu.hasDefaultValue(c)
          , oe = J ? this.pluralResolver.getSuffix(v, c.count, c) : ""
          , I = c.ordinal && J ? this.pluralResolver.getSuffix(v, c.count, {
            ordinal: !1
        }) : ""
          , pe = J && !c.ordinal && c.count === 0
          , Ee = pe && c[`defaultValue${this.options.pluralSeparator}zero`] || c[`defaultValue${oe}`] || c[`defaultValue${I}`] || c.defaultValue;
        let Q = E;
        V && !E && W && (Q = Ee);
        const k = Nm(Q)
          , K = Object.prototype.toString.apply(Q);
        if (V && Q && k && L.indexOf(K) < 0 && !(ae(U) && Array.isArray(Q))) {
            if (!c.returnObjects && !this.options.returnObjects) {
                this.options.returnedObjectHandler || this.logger.warn("accessing an object - but returnObjects options is not enabled!");
                const le = this.options.returnedObjectHandler ? this.options.returnedObjectHandler(T, Q, {
                    ...c,
                    ns: g
                }) : `key '${m} (${this.language})' returned an object instead of string.`;
                return f ? (x.res = le,
                x.usedParams = this.getUsedParamsDetails(c),
                x) : le
            }
            if (d) {
                const le = Array.isArray(Q)
                  , ce = le ? [] : {}
                  , Ce = le ? w : T;
                for (const j in Q)
                    if (Object.prototype.hasOwnProperty.call(Q, j)) {
                        const X = `${Ce}${d}${j}`;
                        W && !E ? ce[j] = this.translate(X, {
                            ...c,
                            defaultValue: Nm(Ee) ? Ee[j] : void 0,
                            joinArrays: !1,
                            ns: g
                        }) : ce[j] = this.translate(X, {
                            ...c,
                            joinArrays: !1,
                            ns: g
                        }),
                        ce[j] === X && (ce[j] = Q[j])
                    }
                E = ce
            }
        } else if (V && ae(U) && Array.isArray(E))
            E = E.join(U),
            E && (E = this.extendTranslation(E, a, c, o));
        else {
            let le = !1
              , ce = !1;
            !this.isValidLookup(E) && W && (le = !0,
            E = Ee),
            this.isValidLookup(E) || (ce = !0,
            E = m);
            const j = (c.missingKeyNoValueFallbackToKey || this.options.missingKeyNoValueFallbackToKey) && ce ? void 0 : E
              , X = W && Ee !== E && this.options.updateMissing;
            if (ce || le || X) {
                if (this.logger.log(X ? "updateKey" : "missingKey", v, p, m, X ? Ee : E),
                d) {
                    const C = this.resolve(m, {
                        ...c,
                        keySeparator: !1
                    });
                    C && C.res && this.logger.warn("Seems the loaded translations were in flat JSON format instead of nested. Either set keySeparator: false on init or make sure your translations are published in nested format.")
                }
                let te = [];
                const ve = this.languageUtils.getFallbackCodes(this.options.fallbackLng, c.lng || this.language);
                if (this.options.saveMissingTo === "fallback" && ve && ve[0])
                    for (let C = 0; C < ve.length; C++)
                        te.push(ve[C]);
                else
                    this.options.saveMissingTo === "all" ? te = this.languageUtils.toResolveHierarchy(c.lng || this.language) : te.push(c.lng || this.language);
                const _e = (C, q, Z) => {
                    const $ = W && Z !== E ? Z : j;
                    this.options.missingKeyHandler ? this.options.missingKeyHandler(C, p, q, $, X, c) : this.backendConnector?.saveMissing && this.backendConnector.saveMissing(C, p, q, $, X, c),
                    this.emit("missingKey", C, p, q, E)
                }
                ;
                this.options.saveMissing && (this.options.saveMissingPlurals && J ? te.forEach(C => {
                    const q = this.pluralResolver.getSuffixes(C, c);
                    pe && c[`defaultValue${this.options.pluralSeparator}zero`] && q.indexOf(`${this.options.pluralSeparator}zero`) < 0 && q.push(`${this.options.pluralSeparator}zero`),
                    q.forEach(Z => {
                        _e([C], m + Z, c[`defaultValue${Z}`] || Ee)
                    }
                    )
                }
                ) : _e(te, m, Ee))
            }
            E = this.extendTranslation(E, a, c, x, o),
            ce && E === m && this.options.appendNamespaceToMissingKey && (E = `${p}${b}${m}`),
            (ce || le) && this.options.parseMissingKeyHandler && (E = this.options.parseMissingKeyHandler(this.options.appendNamespaceToMissingKey ? `${p}${b}${m}` : m, le ? E : void 0, c))
        }
        return f ? (x.res = E,
        x.usedParams = this.getUsedParamsDetails(c),
        x) : E
    }
    extendTranslation(a, r, o, c, f) {
        if (this.i18nFormat?.parse)
            a = this.i18nFormat.parse(a, {
                ...this.options.interpolation.defaultVariables,
                ...o
            }, o.lng || this.language || c.usedLng, c.usedNS, c.usedKey, {
                resolved: c
            });
        else if (!o.skipInterpolation) {
            o.interpolation && this.interpolator.init({
                ...o,
                interpolation: {
                    ...this.options.interpolation,
                    ...o.interpolation
                }
            });
            const g = ae(a) && (o?.interpolation?.skipOnVariables !== void 0 ? o.interpolation.skipOnVariables : this.options.interpolation.skipOnVariables);
            let p;
            if (g) {
                const v = a.match(this.interpolator.nestingRegexp);
                p = v && v.length
            }
            let b = o.replace && !ae(o.replace) ? o.replace : o;
            if (this.options.interpolation.defaultVariables && (b = {
                ...this.options.interpolation.defaultVariables,
                ...b
            }),
            a = this.interpolator.interpolate(a, b, o.lng || this.language || c.usedLng, o),
            g) {
                const v = a.match(this.interpolator.nestingRegexp)
                  , S = v && v.length;
                p < S && (o.nest = !1)
            }
            !o.lng && c && c.res && (o.lng = this.language || c.usedLng),
            o.nest !== !1 && (a = this.interpolator.nest(a, (...v) => f?.[0] === v[0] && !o.context ? (this.logger.warn(`It seems you are nesting recursively key: ${v[0]} in key: ${r[0]}`),
            null) : this.translate(...v, r), o)),
            o.interpolation && this.interpolator.reset()
        }
        const d = o.postProcess || this.options.postProcess
          , m = ae(d) ? [d] : d;
        return a != null && m?.length && o.applyPostProcessor !== !1 && (a = vg.handle(m, a, r, this.options && this.options.postProcessPassResolved ? {
            i18nResolved: {
                ...c,
                usedParams: this.getUsedParamsDetails(o)
            },
            ...o
        } : o, this)),
        a
    }
    resolve(a, r={}) {
        let o, c, f, d, m;
        return ae(a) && (a = [a]),
        a.forEach(g => {
            if (this.isValidLookup(o))
                return;
            const p = this.extractFromKey(g, r)
              , b = p.key;
            c = b;
            let v = p.namespaces;
            this.options.fallbackNS && (v = v.concat(this.options.fallbackNS));
            const S = r.count !== void 0 && !ae(r.count)
              , x = S && !r.ordinal && r.count === 0
              , E = r.context !== void 0 && (ae(r.context) || typeof r.context == "number") && r.context !== ""
              , T = r.lngs ? r.lngs : this.languageUtils.toResolveHierarchy(r.lng || this.language, r.fallbackLng);
            v.forEach(w => {
                this.isValidLookup(o) || (m = w,
                !Rm[`${T[0]}-${w}`] && this.utils?.hasLoadedNamespace && !this.utils?.hasLoadedNamespace(m) && (Rm[`${T[0]}-${w}`] = !0,
                this.logger.warn(`key "${c}" for languages "${T.join(", ")}" won't get resolved as namespace "${m}" was not yet loaded`, "This means something IS WRONG in your setup. You access the t function before i18next.init / i18next.loadNamespace / i18next.changeLanguage was done. Wait for the callback or Promise to resolve before accessing it!!!")),
                T.forEach(L => {
                    if (this.isValidLookup(o))
                        return;
                    d = L;
                    const U = [b];
                    if (this.i18nFormat?.addLookupKeys)
                        this.i18nFormat.addLookupKeys(U, b, L, w, r);
                    else {
                        let J;
                        S && (J = this.pluralResolver.getSuffix(L, r.count, r));
                        const W = `${this.options.pluralSeparator}zero`
                          , oe = `${this.options.pluralSeparator}ordinal${this.options.pluralSeparator}`;
                        if (S && (r.ordinal && J.indexOf(oe) === 0 && U.push(b + J.replace(oe, this.options.pluralSeparator)),
                        U.push(b + J),
                        x && U.push(b + W)),
                        E) {
                            const I = `${b}${this.options.contextSeparator || "_"}${r.context}`;
                            U.push(I),
                            S && (r.ordinal && J.indexOf(oe) === 0 && U.push(I + J.replace(oe, this.options.pluralSeparator)),
                            U.push(I + J),
                            x && U.push(I + W))
                        }
                    }
                    let V;
                    for (; V = U.pop(); )
                        this.isValidLookup(o) || (f = V,
                        o = this.getResource(L, w, V, r))
                }
                ))
            }
            )
        }
        ),
        {
            res: o,
            usedKey: c,
            exactUsedKey: f,
            usedLng: d,
            usedNS: m
        }
    }
    isValidLookup(a) {
        return a !== void 0 && !(!this.options.returnNull && a === null) && !(!this.options.returnEmptyString && a === "")
    }
    getResource(a, r, o, c={}) {
        return this.i18nFormat?.getResource ? this.i18nFormat.getResource(a, r, o, c) : this.resourceStore.getResource(a, r, o, c)
    }
    getUsedParamsDetails(a={}) {
        const r = ["defaultValue", "ordinal", "context", "replace", "lng", "lngs", "fallbackLng", "ns", "keySeparator", "nsSeparator", "returnObjects", "returnDetails", "joinArrays", "postProcess", "interpolation"]
          , o = a.replace && !ae(a.replace);
        let c = o ? a.replace : a;
        if (o && typeof a.count < "u" && (c.count = a.count),
        this.options.interpolation.defaultVariables && (c = {
            ...this.options.interpolation.defaultVariables,
            ...c
        }),
        !o) {
            c = {
                ...c
            };
            for (const f of r)
                delete c[f]
        }
        return c
    }
    static hasDefaultValue(a) {
        const r = "defaultValue";
        for (const o in a)
            if (Object.prototype.hasOwnProperty.call(a, o) && r === o.substring(0, r.length) && a[o] !== void 0)
                return !0;
        return !1
    }
}
class Mm {
    constructor(a) {
        this.options = a,
        this.supportedLngs = this.options.supportedLngs || !1,
        this.logger = Vt.create("languageUtils")
    }
    getScriptPartFromCode(a) {
        if (a = $a(a),
        !a || a.indexOf("-") < 0)
            return null;
        const r = a.split("-");
        return r.length === 2 || (r.pop(),
        r[r.length - 1].toLowerCase() === "x") ? null : this.formatLanguageCode(r.join("-"))
    }
    getLanguagePartFromCode(a) {
        if (a = $a(a),
        !a || a.indexOf("-") < 0)
            return a;
        const r = a.split("-");
        return this.formatLanguageCode(r[0])
    }
    formatLanguageCode(a) {
        if (ae(a) && a.indexOf("-") > -1) {
            let r;
            try {
                r = Intl.getCanonicalLocales(a)[0]
            } catch {}
            return r && this.options.lowerCaseLng && (r = r.toLowerCase()),
            r || (this.options.lowerCaseLng ? a.toLowerCase() : a)
        }
        return this.options.cleanCode || this.options.lowerCaseLng ? a.toLowerCase() : a
    }
    isSupportedCode(a) {
        return (this.options.load === "languageOnly" || this.options.nonExplicitSupportedLngs) && (a = this.getLanguagePartFromCode(a)),
        !this.supportedLngs || !this.supportedLngs.length || this.supportedLngs.indexOf(a) > -1
    }
    getBestMatchFromCodes(a) {
        if (!a)
            return null;
        let r;
        return a.forEach(o => {
            if (r)
                return;
            const c = this.formatLanguageCode(o);
            (!this.options.supportedLngs || this.isSupportedCode(c)) && (r = c)
        }
        ),
        !r && this.options.supportedLngs && a.forEach(o => {
            if (r)
                return;
            const c = this.getScriptPartFromCode(o);
            if (this.isSupportedCode(c))
                return r = c;
            const f = this.getLanguagePartFromCode(o);
            if (this.isSupportedCode(f))
                return r = f;
            r = this.options.supportedLngs.find(d => {
                if (d === f)
                    return d;
                if (!(d.indexOf("-") < 0 && f.indexOf("-") < 0) && (d.indexOf("-") > 0 && f.indexOf("-") < 0 && d.substring(0, d.indexOf("-")) === f || d.indexOf(f) === 0 && f.length > 1))
                    return d
            }
            )
        }
        ),
        r || (r = this.getFallbackCodes(this.options.fallbackLng)[0]),
        r
    }
    getFallbackCodes(a, r) {
        if (!a)
            return [];
        if (typeof a == "function" && (a = a(r)),
        ae(a) && (a = [a]),
        Array.isArray(a))
            return a;
        if (!r)
            return a.default || [];
        let o = a[r];
        return o || (o = a[this.getScriptPartFromCode(r)]),
        o || (o = a[this.formatLanguageCode(r)]),
        o || (o = a[this.getLanguagePartFromCode(r)]),
        o || (o = a.default),
        o || []
    }
    toResolveHierarchy(a, r) {
        const o = this.getFallbackCodes((r === !1 ? [] : r) || this.options.fallbackLng || [], a)
          , c = []
          , f = d => {
            d && (this.isSupportedCode(d) ? c.push(d) : this.logger.warn(`rejecting language code not found in supportedLngs: ${d}`))
        }
        ;
        return ae(a) && (a.indexOf("-") > -1 || a.indexOf("_") > -1) ? (this.options.load !== "languageOnly" && f(this.formatLanguageCode(a)),
        this.options.load !== "languageOnly" && this.options.load !== "currentOnly" && f(this.getScriptPartFromCode(a)),
        this.options.load !== "currentOnly" && f(this.getLanguagePartFromCode(a))) : ae(a) && f(this.formatLanguageCode(a)),
        o.forEach(d => {
            c.indexOf(d) < 0 && f(this.formatLanguageCode(d))
        }
        ),
        c
    }
}
const zm = {
    zero: 0,
    one: 1,
    two: 2,
    few: 3,
    many: 4,
    other: 5
}
  , Lm = {
    select: u => u === 1 ? "one" : "other",
    resolvedOptions: () => ({
        pluralCategories: ["one", "other"]
    })
};
class Mv {
    constructor(a, r={}) {
        this.languageUtils = a,
        this.options = r,
        this.logger = Vt.create("pluralResolver"),
        this.pluralRulesCache = {}
    }
    addRule(a, r) {
        this.rules[a] = r
    }
    clearCache() {
        this.pluralRulesCache = {}
    }
    getRule(a, r={}) {
        const o = $a(a === "dev" ? "en" : a)
          , c = r.ordinal ? "ordinal" : "cardinal"
          , f = JSON.stringify({
            cleanedCode: o,
            type: c
        });
        if (f in this.pluralRulesCache)
            return this.pluralRulesCache[f];
        let d;
        try {
            d = new Intl.PluralRules(o,{
                type: c
            })
        } catch {
            if (!Intl)
                return this.logger.error("No Intl support, please use an Intl polyfill!"),
                Lm;
            if (!a.match(/-|_/))
                return Lm;
            const g = this.languageUtils.getLanguagePartFromCode(a);
            d = this.getRule(g, r)
        }
        return this.pluralRulesCache[f] = d,
        d
    }
    needsPlural(a, r={}) {
        let o = this.getRule(a, r);
        return o || (o = this.getRule("dev", r)),
        o?.resolvedOptions().pluralCategories.length > 1
    }
    getPluralFormsOfKey(a, r, o={}) {
        return this.getSuffixes(a, o).map(c => `${r}${c}`)
    }
    getSuffixes(a, r={}) {
        let o = this.getRule(a, r);
        return o || (o = this.getRule("dev", r)),
        o ? o.resolvedOptions().pluralCategories.sort( (c, f) => zm[c] - zm[f]).map(c => `${this.options.prepend}${r.ordinal ? `ordinal${this.options.prepend}` : ""}${c}`) : []
    }
    getSuffix(a, r, o={}) {
        const c = this.getRule(a, o);
        return c ? `${this.options.prepend}${o.ordinal ? `ordinal${this.options.prepend}` : ""}${c.select(r)}` : (this.logger.warn(`no plural rule found for: ${a}`),
        this.getSuffix("dev", r, o))
    }
}
const Dm = (u, a, r, o=".", c=!0) => {
    let f = Ev(u, a, r);
    return !f && c && ae(r) && (f = zo(u, r, o),
    f === void 0 && (f = zo(a, r, o))),
    f
}
  , Eo = u => u.replace(/\$/g, "$$$$");
class zv {
    constructor(a={}) {
        this.logger = Vt.create("interpolator"),
        this.options = a,
        this.format = a?.interpolation?.format || (r => r),
        this.init(a)
    }
    init(a={}) {
        a.interpolation || (a.interpolation = {
            escapeValue: !0
        });
        const {escape: r, escapeValue: o, useRawValueToEscape: c, prefix: f, prefixEscaped: d, suffix: m, suffixEscaped: g, formatSeparator: p, unescapeSuffix: b, unescapePrefix: v, nestingPrefix: S, nestingPrefixEscaped: x, nestingSuffix: E, nestingSuffixEscaped: T, nestingOptionsSeparator: w, maxReplaces: L, alwaysFormat: U} = a.interpolation;
        this.escape = r !== void 0 ? r : wv,
        this.escapeValue = o !== void 0 ? o : !0,
        this.useRawValueToEscape = c !== void 0 ? c : !1,
        this.prefix = f ? Yl(f) : d || "{{",
        this.suffix = m ? Yl(m) : g || "}}",
        this.formatSeparator = p || ",",
        this.unescapePrefix = b ? "" : v || "-",
        this.unescapeSuffix = this.unescapePrefix ? "" : b || "",
        this.nestingPrefix = S ? Yl(S) : x || Yl("$t("),
        this.nestingSuffix = E ? Yl(E) : T || Yl(")"),
        this.nestingOptionsSeparator = w || ",",
        this.maxReplaces = L || 1e3,
        this.alwaysFormat = U !== void 0 ? U : !1,
        this.resetRegExp()
    }
    reset() {
        this.options && this.init(this.options)
    }
    resetRegExp() {
        const a = (r, o) => r?.source === o ? (r.lastIndex = 0,
        r) : new RegExp(o,"g");
        this.regexp = a(this.regexp, `${this.prefix}(.+?)${this.suffix}`),
        this.regexpUnescape = a(this.regexpUnescape, `${this.prefix}${this.unescapePrefix}(.+?)${this.unescapeSuffix}${this.suffix}`),
        this.nestingRegexp = a(this.nestingRegexp, `${this.nestingPrefix}((?:[^()"']+|"[^"]*"|'[^']*'|\\((?:[^()]|"[^"]*"|'[^']*')*\\))*?)${this.nestingSuffix}`)
    }
    interpolate(a, r, o, c) {
        let f, d, m;
        const g = this.options && this.options.interpolation && this.options.interpolation.defaultVariables || {}
          , p = x => {
            if (x.indexOf(this.formatSeparator) < 0) {
                const L = Dm(r, g, x, this.options.keySeparator, this.options.ignoreJSONStructure);
                return this.alwaysFormat ? this.format(L, void 0, o, {
                    ...c,
                    ...r,
                    interpolationkey: x
                }) : L
            }
            const E = x.split(this.formatSeparator)
              , T = E.shift().trim()
              , w = E.join(this.formatSeparator).trim();
            return this.format(Dm(r, g, T, this.options.keySeparator, this.options.ignoreJSONStructure), w, o, {
                ...c,
                ...r,
                interpolationkey: T
            })
        }
        ;
        this.resetRegExp();
        const b = c?.missingInterpolationHandler || this.options.missingInterpolationHandler
          , v = c?.interpolation?.skipOnVariables !== void 0 ? c.interpolation.skipOnVariables : this.options.interpolation.skipOnVariables;
        return [{
            regex: this.regexpUnescape,
            safeValue: x => Eo(x)
        }, {
            regex: this.regexp,
            safeValue: x => this.escapeValue ? Eo(this.escape(x)) : Eo(x)
        }].forEach(x => {
            for (m = 0; f = x.regex.exec(a); ) {
                const E = f[1].trim();
                if (d = p(E),
                d === void 0)
                    if (typeof b == "function") {
                        const w = b(a, f, c);
                        d = ae(w) ? w : ""
                    } else if (c && Object.prototype.hasOwnProperty.call(c, E))
                        d = "";
                    else if (v) {
                        d = f[0];
                        continue
                    } else
                        this.logger.warn(`missed to pass in variable ${E} for interpolating ${a}`),
                        d = "";
                else
                    !ae(d) && !this.useRawValueToEscape && (d = wm(d));
                const T = x.safeValue(d);
                if (a = a.replace(f[0], T),
                v ? (x.regex.lastIndex += d.length,
                x.regex.lastIndex -= f[0].length) : x.regex.lastIndex = 0,
                m++,
                m >= this.maxReplaces)
                    break
            }
        }
        ),
        a
    }
    nest(a, r, o={}) {
        let c, f, d;
        const m = (g, p) => {
            const b = this.nestingOptionsSeparator;
            if (g.indexOf(b) < 0)
                return g;
            const v = g.split(new RegExp(`${b}[ ]*{`));
            let S = `{${v[1]}`;
            g = v[0],
            S = this.interpolate(S, d);
            const x = S.match(/'/g)
              , E = S.match(/"/g);
            ((x?.length ?? 0) % 2 === 0 && !E || E.length % 2 !== 0) && (S = S.replace(/'/g, '"'));
            try {
                d = JSON.parse(S),
                p && (d = {
                    ...p,
                    ...d
                })
            } catch (T) {
                return this.logger.warn(`failed parsing options string in nesting for key ${g}`, T),
                `${g}${b}${S}`
            }
            return d.defaultValue && d.defaultValue.indexOf(this.prefix) > -1 && delete d.defaultValue,
            g
        }
        ;
        for (; c = this.nestingRegexp.exec(a); ) {
            let g = [];
            d = {
                ...o
            },
            d = d.replace && !ae(d.replace) ? d.replace : d,
            d.applyPostProcessor = !1,
            delete d.defaultValue;
            const p = /{.*}/.test(c[1]) ? c[1].lastIndexOf("}") + 1 : c[1].indexOf(this.formatSeparator);
            if (p !== -1 && (g = c[1].slice(p).split(this.formatSeparator).map(b => b.trim()).filter(Boolean),
            c[1] = c[1].slice(0, p)),
            f = r(m.call(this, c[1].trim(), d), d),
            f && c[0] === a && !ae(f))
                return f;
            ae(f) || (f = wm(f)),
            f || (this.logger.warn(`missed to resolve ${c[1]} for nesting ${a}`),
            f = ""),
            g.length && (f = g.reduce( (b, v) => this.format(b, v, o.lng, {
                ...o,
                interpolationkey: c[1].trim()
            }), f.trim())),
            a = a.replace(c[0], f),
            this.regexp.lastIndex = 0
        }
        return a
    }
}
const Lv = u => {
    let a = u.toLowerCase().trim();
    const r = {};
    if (u.indexOf("(") > -1) {
        const o = u.split("(");
        a = o[0].toLowerCase().trim();
        const c = o[1].substring(0, o[1].length - 1);
        a === "currency" && c.indexOf(":") < 0 ? r.currency || (r.currency = c.trim()) : a === "relativetime" && c.indexOf(":") < 0 ? r.range || (r.range = c.trim()) : c.split(";").forEach(d => {
            if (d) {
                const [m,...g] = d.split(":")
                  , p = g.join(":").trim().replace(/^'+|'+$/g, "")
                  , b = m.trim();
                r[b] || (r[b] = p),
                p === "false" && (r[b] = !1),
                p === "true" && (r[b] = !0),
                isNaN(p) || (r[b] = parseInt(p, 10))
            }
        }
        )
    }
    return {
        formatName: a,
        formatOptions: r
    }
}
  , jm = u => {
    const a = {};
    return (r, o, c) => {
        let f = c;
        c && c.interpolationkey && c.formatParams && c.formatParams[c.interpolationkey] && c[c.interpolationkey] && (f = {
            ...f,
            [c.interpolationkey]: void 0
        });
        const d = o + JSON.stringify(f);
        let m = a[d];
        return m || (m = u($a(o), c),
        a[d] = m),
        m(r)
    }
}
  , Dv = u => (a, r, o) => u($a(r), o)(a);
class jv {
    constructor(a={}) {
        this.logger = Vt.create("formatter"),
        this.options = a,
        this.init(a)
    }
    init(a, r={
        interpolation: {}
    }) {
        this.formatSeparator = r.interpolation.formatSeparator || ",";
        const o = r.cacheInBuiltFormats ? jm : Dv;
        this.formats = {
            number: o( (c, f) => {
                const d = new Intl.NumberFormat(c,{
                    ...f
                });
                return m => d.format(m)
            }
            ),
            currency: o( (c, f) => {
                const d = new Intl.NumberFormat(c,{
                    ...f,
                    style: "currency"
                });
                return m => d.format(m)
            }
            ),
            datetime: o( (c, f) => {
                const d = new Intl.DateTimeFormat(c,{
                    ...f
                });
                return m => d.format(m)
            }
            ),
            relativetime: o( (c, f) => {
                const d = new Intl.RelativeTimeFormat(c,{
                    ...f
                });
                return m => d.format(m, f.range || "day")
            }
            ),
            list: o( (c, f) => {
                const d = new Intl.ListFormat(c,{
                    ...f
                });
                return m => d.format(m)
            }
            )
        }
    }
    add(a, r) {
        this.formats[a.toLowerCase().trim()] = r
    }
    addCached(a, r) {
        this.formats[a.toLowerCase().trim()] = jm(r)
    }
    format(a, r, o, c={}) {
        const f = r.split(this.formatSeparator);
        if (f.length > 1 && f[0].indexOf("(") > 1 && f[0].indexOf(")") < 0 && f.find(m => m.indexOf(")") > -1)) {
            const m = f.findIndex(g => g.indexOf(")") > -1);
            f[0] = [f[0], ...f.splice(1, m)].join(this.formatSeparator)
        }
        return f.reduce( (m, g) => {
            const {formatName: p, formatOptions: b} = Lv(g);
            if (this.formats[p]) {
                let v = m;
                try {
                    const S = c?.formatParams?.[c.interpolationkey] || {}
                      , x = S.locale || S.lng || c.locale || c.lng || o;
                    v = this.formats[p](m, x, {
                        ...b,
                        ...c,
                        ...S
                    })
                } catch (S) {
                    this.logger.warn(S)
                }
                return v
            } else
                this.logger.warn(`there was no format function for ${p}`);
            return m
        }
        , a)
    }
}
const Uv = (u, a) => {
    u.pending[a] !== void 0 && (delete u.pending[a],
    u.pendingCount--)
}
;
class Hv extends ju {
    constructor(a, r, o, c={}) {
        super(),
        this.backend = a,
        this.store = r,
        this.services = o,
        this.languageUtils = o.languageUtils,
        this.options = c,
        this.logger = Vt.create("backendConnector"),
        this.waitingReads = [],
        this.maxParallelReads = c.maxParallelReads || 10,
        this.readingCalls = 0,
        this.maxRetries = c.maxRetries >= 0 ? c.maxRetries : 5,
        this.retryTimeout = c.retryTimeout >= 1 ? c.retryTimeout : 350,
        this.state = {},
        this.queue = [],
        this.backend?.init?.(o, c.backend, c)
    }
    queueLoad(a, r, o, c) {
        const f = {}
          , d = {}
          , m = {}
          , g = {};
        return a.forEach(p => {
            let b = !0;
            r.forEach(v => {
                const S = `${p}|${v}`;
                !o.reload && this.store.hasResourceBundle(p, v) ? this.state[S] = 2 : this.state[S] < 0 || (this.state[S] === 1 ? d[S] === void 0 && (d[S] = !0) : (this.state[S] = 1,
                b = !1,
                d[S] === void 0 && (d[S] = !0),
                f[S] === void 0 && (f[S] = !0),
                g[v] === void 0 && (g[v] = !0)))
            }
            ),
            b || (m[p] = !0)
        }
        ),
        (Object.keys(f).length || Object.keys(d).length) && this.queue.push({
            pending: d,
            pendingCount: Object.keys(d).length,
            loaded: {},
            errors: [],
            callback: c
        }),
        {
            toLoad: Object.keys(f),
            pending: Object.keys(d),
            toLoadLanguages: Object.keys(m),
            toLoadNamespaces: Object.keys(g)
        }
    }
    loaded(a, r, o) {
        const c = a.split("|")
          , f = c[0]
          , d = c[1];
        r && this.emit("failedLoading", f, d, r),
        !r && o && this.store.addResourceBundle(f, d, o, void 0, void 0, {
            skipCopy: !0
        }),
        this.state[a] = r ? -1 : 2,
        r && o && (this.state[a] = 0);
        const m = {};
        this.queue.forEach(g => {
            Sv(g.loaded, [f], d),
            Uv(g, a),
            r && g.errors.push(r),
            g.pendingCount === 0 && !g.done && (Object.keys(g.loaded).forEach(p => {
                m[p] || (m[p] = {});
                const b = g.loaded[p];
                b.length && b.forEach(v => {
                    m[p][v] === void 0 && (m[p][v] = !0)
                }
                )
            }
            ),
            g.done = !0,
            g.errors.length ? g.callback(g.errors) : g.callback())
        }
        ),
        this.emit("loaded", m),
        this.queue = this.queue.filter(g => !g.done)
    }
    read(a, r, o, c=0, f=this.retryTimeout, d) {
        if (!a.length)
            return d(null, {});
        if (this.readingCalls >= this.maxParallelReads) {
            this.waitingReads.push({
                lng: a,
                ns: r,
                fcName: o,
                tried: c,
                wait: f,
                callback: d
            });
            return
        }
        this.readingCalls++;
        const m = (p, b) => {
            if (this.readingCalls--,
            this.waitingReads.length > 0) {
                const v = this.waitingReads.shift();
                this.read(v.lng, v.ns, v.fcName, v.tried, v.wait, v.callback)
            }
            if (p && b && c < this.maxRetries) {
                setTimeout( () => {
                    this.read.call(this, a, r, o, c + 1, f * 2, d)
                }
                , f);
                return
            }
            d(p, b)
        }
          , g = this.backend[o].bind(this.backend);
        if (g.length === 2) {
            try {
                const p = g(a, r);
                p && typeof p.then == "function" ? p.then(b => m(null, b)).catch(m) : m(null, p)
            } catch (p) {
                m(p)
            }
            return
        }
        return g(a, r, m)
    }
    prepareLoading(a, r, o={}, c) {
        if (!this.backend)
            return this.logger.warn("No backend was added via i18next.use. Will not load resources."),
            c && c();
        ae(a) && (a = this.languageUtils.toResolveHierarchy(a)),
        ae(r) && (r = [r]);
        const f = this.queueLoad(a, r, o, c);
        if (!f.toLoad.length)
            return f.pending.length || c(),
            null;
        f.toLoad.forEach(d => {
            this.loadOne(d)
        }
        )
    }
    load(a, r, o) {
        this.prepareLoading(a, r, {}, o)
    }
    reload(a, r, o) {
        this.prepareLoading(a, r, {
            reload: !0
        }, o)
    }
    loadOne(a, r="") {
        const o = a.split("|")
          , c = o[0]
          , f = o[1];
        this.read(c, f, "read", void 0, void 0, (d, m) => {
            d && this.logger.warn(`${r}loading namespace ${f} for language ${c} failed`, d),
            !d && m && this.logger.log(`${r}loaded namespace ${f} for language ${c}`, m),
            this.loaded(a, d, m)
        }
        )
    }
    saveMissing(a, r, o, c, f, d={}, m= () => {}
    ) {
        if (this.services?.utils?.hasLoadedNamespace && !this.services?.utils?.hasLoadedNamespace(r)) {
            this.logger.warn(`did not save key "${o}" as the namespace "${r}" was not yet loaded`, "This means something IS WRONG in your setup. You access the t function before i18next.init / i18next.loadNamespace / i18next.changeLanguage was done. Wait for the callback or Promise to resolve before accessing it!!!");
            return
        }
        if (!(o == null || o === "")) {
            if (this.backend?.create) {
                const g = {
                    ...d,
                    isUpdate: f
                }
                  , p = this.backend.create.bind(this.backend);
                if (p.length < 6)
                    try {
                        let b;
                        p.length === 5 ? b = p(a, r, o, c, g) : b = p(a, r, o, c),
                        b && typeof b.then == "function" ? b.then(v => m(null, v)).catch(m) : m(null, b)
                    } catch (b) {
                        m(b)
                    }
                else
                    p(a, r, o, c, m, g)
            }
            !a || !a[0] || this.store.addResource(a[0], r, o, c)
        }
    }
}
const Um = () => ({
    debug: !1,
    initAsync: !0,
    ns: ["translation"],
    defaultNS: ["translation"],
    fallbackLng: ["dev"],
    fallbackNS: !1,
    supportedLngs: !1,
    nonExplicitSupportedLngs: !1,
    load: "all",
    preload: !1,
    simplifyPluralSuffix: !0,
    keySeparator: ".",
    nsSeparator: ":",
    pluralSeparator: "_",
    contextSeparator: "_",
    partialBundledLanguages: !1,
    saveMissing: !1,
    updateMissing: !1,
    saveMissingTo: "fallback",
    saveMissingPlurals: !0,
    missingKeyHandler: !1,
    missingInterpolationHandler: !1,
    postProcess: !1,
    postProcessPassResolved: !1,
    returnNull: !1,
    returnEmptyString: !0,
    returnObjects: !1,
    joinArrays: !1,
    returnedObjectHandler: !1,
    parseMissingKeyHandler: !1,
    appendNamespaceToMissingKey: !1,
    appendNamespaceToCIMode: !1,
    overloadTranslationOptionHandler: u => {
        let a = {};
        if (typeof u[1] == "object" && (a = u[1]),
        ae(u[1]) && (a.defaultValue = u[1]),
        ae(u[2]) && (a.tDescription = u[2]),
        typeof u[2] == "object" || typeof u[3] == "object") {
            const r = u[3] || u[2];
            Object.keys(r).forEach(o => {
                a[o] = r[o]
            }
            )
        }
        return a
    }
    ,
    interpolation: {
        escapeValue: !0,
        format: u => u,
        prefix: "{{",
        suffix: "}}",
        formatSeparator: ",",
        unescapePrefix: "-",
        nestingPrefix: "$t(",
        nestingSuffix: ")",
        nestingOptionsSeparator: ",",
        maxReplaces: 1e3,
        skipOnVariables: !0
    },
    cacheInBuiltFormats: !0
})
  , Hm = u => (ae(u.ns) && (u.ns = [u.ns]),
ae(u.fallbackLng) && (u.fallbackLng = [u.fallbackLng]),
ae(u.fallbackNS) && (u.fallbackNS = [u.fallbackNS]),
u.supportedLngs?.indexOf?.("cimode") < 0 && (u.supportedLngs = u.supportedLngs.concat(["cimode"])),
typeof u.initImmediate == "boolean" && (u.initAsync = u.initImmediate),
u)
  , Cu = () => {}
  , Bv = u => {
    Object.getOwnPropertyNames(Object.getPrototypeOf(u)).forEach(r => {
        typeof u[r] == "function" && (u[r] = u[r].bind(u))
    }
    )
}
;
class Fa extends ju {
    constructor(a={}, r) {
        if (super(),
        this.options = Hm(a),
        this.services = {},
        this.logger = Vt,
        this.modules = {
            external: []
        },
        Bv(this),
        r && !this.isInitialized && !a.isClone) {
            if (!this.options.initAsync)
                return this.init(a, r),
                this;
            setTimeout( () => {
                this.init(a, r)
            }
            , 0)
        }
    }
    init(a={}, r) {
        this.isInitializing = !0,
        typeof a == "function" && (r = a,
        a = {}),
        a.defaultNS == null && a.ns && (ae(a.ns) ? a.defaultNS = a.ns : a.ns.indexOf("translation") < 0 && (a.defaultNS = a.ns[0]));
        const o = Um();
        this.options = {
            ...o,
            ...this.options,
            ...Hm(a)
        },
        this.options.interpolation = {
            ...o.interpolation,
            ...this.options.interpolation
        },
        a.keySeparator !== void 0 && (this.options.userDefinedKeySeparator = a.keySeparator),
        a.nsSeparator !== void 0 && (this.options.userDefinedNsSeparator = a.nsSeparator);
        const c = p => p ? typeof p == "function" ? new p : p : null;
        if (!this.options.isClone) {
            this.modules.logger ? Vt.init(c(this.modules.logger), this.options) : Vt.init(null, this.options);
            let p;
            this.modules.formatter ? p = this.modules.formatter : p = jv;
            const b = new Mm(this.options);
            this.store = new Am(this.options.resources,this.options);
            const v = this.services;
            v.logger = Vt,
            v.resourceStore = this.store,
            v.languageUtils = b,
            v.pluralResolver = new Mv(b,{
                prepend: this.options.pluralSeparator,
                simplifyPluralSuffix: this.options.simplifyPluralSuffix
            }),
            this.options.interpolation.format && this.options.interpolation.format !== o.interpolation.format && this.logger.deprecate("init: you are still using the legacy format function, please use the new approach: https://www.i18next.com/translation-function/formatting"),
            p && (!this.options.interpolation.format || this.options.interpolation.format === o.interpolation.format) && (v.formatter = c(p),
            v.formatter.init && v.formatter.init(v, this.options),
            this.options.interpolation.format = v.formatter.format.bind(v.formatter)),
            v.interpolator = new zv(this.options),
            v.utils = {
                hasLoadedNamespace: this.hasLoadedNamespace.bind(this)
            },
            v.backendConnector = new Hv(c(this.modules.backend),v.resourceStore,v,this.options),
            v.backendConnector.on("*", (x, ...E) => {
                this.emit(x, ...E)
            }
            ),
            this.modules.languageDetector && (v.languageDetector = c(this.modules.languageDetector),
            v.languageDetector.init && v.languageDetector.init(v, this.options.detection, this.options)),
            this.modules.i18nFormat && (v.i18nFormat = c(this.modules.i18nFormat),
            v.i18nFormat.init && v.i18nFormat.init(this)),
            this.translator = new zu(this.services,this.options),
            this.translator.on("*", (x, ...E) => {
                this.emit(x, ...E)
            }
            ),
            this.modules.external.forEach(x => {
                x.init && x.init(this)
            }
            )
        }
        if (this.format = this.options.interpolation.format,
        r || (r = Cu),
        this.options.fallbackLng && !this.services.languageDetector && !this.options.lng) {
            const p = this.services.languageUtils.getFallbackCodes(this.options.fallbackLng);
            p.length > 0 && p[0] !== "dev" && (this.options.lng = p[0])
        }
        !this.services.languageDetector && !this.options.lng && this.logger.warn("init: no languageDetector is used and no lng is defined"),
        ["getResource", "hasResourceBundle", "getResourceBundle", "getDataByLanguage"].forEach(p => {
            this[p] = (...b) => this.store[p](...b)
        }
        ),
        ["addResource", "addResources", "addResourceBundle", "removeResourceBundle"].forEach(p => {
            this[p] = (...b) => (this.store[p](...b),
            this)
        }
        );
        const m = Va()
          , g = () => {
            const p = (b, v) => {
                this.isInitializing = !1,
                this.isInitialized && !this.initializedStoreOnce && this.logger.warn("init: i18next is already initialized. You should call init just once!"),
                this.isInitialized = !0,
                this.options.isClone || this.logger.log("initialized", this.options),
                this.emit("initialized", this.options),
                m.resolve(v),
                r(b, v)
            }
            ;
            if (this.languages && !this.isInitialized)
                return p(null, this.t.bind(this));
            this.changeLanguage(this.options.lng, p)
        }
        ;
        return this.options.resources || !this.options.initAsync ? g() : setTimeout(g, 0),
        m
    }
    loadResources(a, r=Cu) {
        let o = r;
        const c = ae(a) ? a : this.language;
        if (typeof a == "function" && (o = a),
        !this.options.resources || this.options.partialBundledLanguages) {
            if (c?.toLowerCase() === "cimode" && (!this.options.preload || this.options.preload.length === 0))
                return o();
            const f = []
              , d = m => {
                if (!m || m === "cimode")
                    return;
                this.services.languageUtils.toResolveHierarchy(m).forEach(p => {
                    p !== "cimode" && f.indexOf(p) < 0 && f.push(p)
                }
                )
            }
            ;
            c ? d(c) : this.services.languageUtils.getFallbackCodes(this.options.fallbackLng).forEach(g => d(g)),
            this.options.preload?.forEach?.(m => d(m)),
            this.services.backendConnector.load(f, this.options.ns, m => {
                !m && !this.resolvedLanguage && this.language && this.setResolvedLanguage(this.language),
                o(m)
            }
            )
        } else
            o(null)
    }
    reloadResources(a, r, o) {
        const c = Va();
        return typeof a == "function" && (o = a,
        a = void 0),
        typeof r == "function" && (o = r,
        r = void 0),
        a || (a = this.languages),
        r || (r = this.options.ns),
        o || (o = Cu),
        this.services.backendConnector.reload(a, r, f => {
            c.resolve(),
            o(f)
        }
        ),
        c
    }
    use(a) {
        if (!a)
            throw new Error("You are passing an undefined module! Please check the object you are passing to i18next.use()");
        if (!a.type)
            throw new Error("You are passing a wrong module! Please check the object you are passing to i18next.use()");
        return a.type === "backend" && (this.modules.backend = a),
        (a.type === "logger" || a.log && a.warn && a.error) && (this.modules.logger = a),
        a.type === "languageDetector" && (this.modules.languageDetector = a),
        a.type === "i18nFormat" && (this.modules.i18nFormat = a),
        a.type === "postProcessor" && vg.addPostProcessor(a),
        a.type === "formatter" && (this.modules.formatter = a),
        a.type === "3rdParty" && this.modules.external.push(a),
        this
    }
    setResolvedLanguage(a) {
        if (!(!a || !this.languages) && !(["cimode", "dev"].indexOf(a) > -1)) {
            for (let r = 0; r < this.languages.length; r++) {
                const o = this.languages[r];
                if (!(["cimode", "dev"].indexOf(o) > -1) && this.store.hasLanguageSomeTranslations(o)) {
                    this.resolvedLanguage = o;
                    break
                }
            }
            !this.resolvedLanguage && this.languages.indexOf(a) < 0 && this.store.hasLanguageSomeTranslations(a) && (this.resolvedLanguage = a,
            this.languages.unshift(a))
        }
    }
    changeLanguage(a, r) {
        this.isLanguageChangingTo = a;
        const o = Va();
        this.emit("languageChanging", a);
        const c = m => {
            this.language = m,
            this.languages = this.services.languageUtils.toResolveHierarchy(m),
            this.resolvedLanguage = void 0,
            this.setResolvedLanguage(m)
        }
          , f = (m, g) => {
            g ? this.isLanguageChangingTo === a && (c(g),
            this.translator.changeLanguage(g),
            this.isLanguageChangingTo = void 0,
            this.emit("languageChanged", g),
            this.logger.log("languageChanged", g)) : this.isLanguageChangingTo = void 0,
            o.resolve( (...p) => this.t(...p)),
            r && r(m, (...p) => this.t(...p))
        }
          , d = m => {
            !a && !m && this.services.languageDetector && (m = []);
            const g = ae(m) ? m : m && m[0]
              , p = this.store.hasLanguageSomeTranslations(g) ? g : this.services.languageUtils.getBestMatchFromCodes(ae(m) ? [m] : m);
            p && (this.language || c(p),
            this.translator.language || this.translator.changeLanguage(p),
            this.services.languageDetector?.cacheUserLanguage?.(p)),
            this.loadResources(p, b => {
                f(b, p)
            }
            )
        }
        ;
        return !a && this.services.languageDetector && !this.services.languageDetector.async ? d(this.services.languageDetector.detect()) : !a && this.services.languageDetector && this.services.languageDetector.async ? this.services.languageDetector.detect.length === 0 ? this.services.languageDetector.detect().then(d) : this.services.languageDetector.detect(d) : d(a),
        o
    }
    getFixedT(a, r, o) {
        const c = (f, d, ...m) => {
            let g;
            typeof d != "object" ? g = this.options.overloadTranslationOptionHandler([f, d].concat(m)) : g = {
                ...d
            },
            g.lng = g.lng || c.lng,
            g.lngs = g.lngs || c.lngs,
            g.ns = g.ns || c.ns,
            g.keyPrefix !== "" && (g.keyPrefix = g.keyPrefix || o || c.keyPrefix);
            const p = this.options.keySeparator || ".";
            let b;
            return g.keyPrefix && Array.isArray(f) ? b = f.map(v => (typeof v == "function" && (v = Lo(v, d)),
            `${g.keyPrefix}${p}${v}`)) : (typeof f == "function" && (f = Lo(f, d)),
            b = g.keyPrefix ? `${g.keyPrefix}${p}${f}` : f),
            this.t(b, g)
        }
        ;
        return ae(a) ? c.lng = a : c.lngs = a,
        c.ns = r,
        c.keyPrefix = o,
        c
    }
    t(...a) {
        return this.translator?.translate(...a)
    }
    exists(...a) {
        return this.translator?.exists(...a)
    }
    setDefaultNamespace(a) {
        this.options.defaultNS = a
    }
    hasLoadedNamespace(a, r={}) {
        if (!this.isInitialized)
            return this.logger.warn("hasLoadedNamespace: i18next was not initialized", this.languages),
            !1;
        if (!this.languages || !this.languages.length)
            return this.logger.warn("hasLoadedNamespace: i18n.languages were undefined or empty", this.languages),
            !1;
        const o = r.lng || this.resolvedLanguage || this.languages[0]
          , c = this.options ? this.options.fallbackLng : !1
          , f = this.languages[this.languages.length - 1];
        if (o.toLowerCase() === "cimode")
            return !0;
        const d = (m, g) => {
            const p = this.services.backendConnector.state[`${m}|${g}`];
            return p === -1 || p === 0 || p === 2
        }
        ;
        if (r.precheck) {
            const m = r.precheck(this, d);
            if (m !== void 0)
                return m
        }
        return !!(this.hasResourceBundle(o, a) || !this.services.backendConnector.backend || this.options.resources && !this.options.partialBundledLanguages || d(o, a) && (!c || d(f, a)))
    }
    loadNamespaces(a, r) {
        const o = Va();
        return this.options.ns ? (ae(a) && (a = [a]),
        a.forEach(c => {
            this.options.ns.indexOf(c) < 0 && this.options.ns.push(c)
        }
        ),
        this.loadResources(c => {
            o.resolve(),
            r && r(c)
        }
        ),
        o) : (r && r(),
        Promise.resolve())
    }
    loadLanguages(a, r) {
        const o = Va();
        ae(a) && (a = [a]);
        const c = this.options.preload || []
          , f = a.filter(d => c.indexOf(d) < 0 && this.services.languageUtils.isSupportedCode(d));
        return f.length ? (this.options.preload = c.concat(f),
        this.loadResources(d => {
            o.resolve(),
            r && r(d)
        }
        ),
        o) : (r && r(),
        Promise.resolve())
    }
    dir(a) {
        if (a || (a = this.resolvedLanguage || (this.languages?.length > 0 ? this.languages[0] : this.language)),
        !a)
            return "rtl";
        try {
            const c = new Intl.Locale(a);
            if (c && c.getTextInfo) {
                const f = c.getTextInfo();
                if (f && f.direction)
                    return f.direction
            }
        } catch {}
        const r = ["ar", "shu", "sqr", "ssh", "xaa", "yhd", "yud", "aao", "abh", "abv", "acm", "acq", "acw", "acx", "acy", "adf", "ads", "aeb", "aec", "afb", "ajp", "apc", "apd", "arb", "arq", "ars", "ary", "arz", "auz", "avl", "ayh", "ayl", "ayn", "ayp", "bbz", "pga", "he", "iw", "ps", "pbt", "pbu", "pst", "prp", "prd", "ug", "ur", "ydd", "yds", "yih", "ji", "yi", "hbo", "men", "xmn", "fa", "jpr", "peo", "pes", "prs", "dv", "sam", "ckb"]
          , o = this.services?.languageUtils || new Mm(Um());
        return a.toLowerCase().indexOf("-latn") > 1 ? "ltr" : r.indexOf(o.getLanguagePartFromCode(a)) > -1 || a.toLowerCase().indexOf("-arab") > 1 ? "rtl" : "ltr"
    }
    static createInstance(a={}, r) {
        return new Fa(a,r)
    }
    cloneInstance(a={}, r=Cu) {
        const o = a.forkResourceStore;
        o && delete a.forkResourceStore;
        const c = {
            ...this.options,
            ...a,
            isClone: !0
        }
          , f = new Fa(c);
        if ((a.debug !== void 0 || a.prefix !== void 0) && (f.logger = f.logger.clone(a)),
        ["store", "services", "language"].forEach(m => {
            f[m] = this[m]
        }
        ),
        f.services = {
            ...this.services
        },
        f.services.utils = {
            hasLoadedNamespace: f.hasLoadedNamespace.bind(f)
        },
        o) {
            const m = Object.keys(this.store.data).reduce( (g, p) => (g[p] = {
                ...this.store.data[p]
            },
            g[p] = Object.keys(g[p]).reduce( (b, v) => (b[v] = {
                ...g[p][v]
            },
            b), g[p]),
            g), {});
            f.store = new Am(m,c),
            f.services.resourceStore = f.store
        }
        return f.translator = new zu(f.services,c),
        f.translator.on("*", (m, ...g) => {
            f.emit(m, ...g)
        }
        ),
        f.init(c, r),
        f.translator.options = c,
        f.translator.backendConnector.services.utils = {
            hasLoadedNamespace: f.hasLoadedNamespace.bind(f)
        },
        f
    }
    toJSON() {
        return {
            options: this.options,
            store: this.store,
            language: this.language,
            languages: this.languages,
            resolvedLanguage: this.resolvedLanguage
        }
    }
}
const et = Fa.createInstance();
et.createInstance = Fa.createInstance;
et.createInstance;
et.dir;
et.init;
et.loadResources;
et.reloadResources;
et.use;
et.changeLanguage;
et.getFixedT;
et.t;
et.exists;
et.setDefaultNamespace;
et.hasLoadedNamespace;
et.loadNamespaces;
et.loadLanguages;
const qv = /&(?:amp|#38|lt|#60|gt|#62|apos|#39|quot|#34|nbsp|#160|copy|#169|reg|#174|hellip|#8230|#x2F|#47);/g
  , Gv = {
    "&amp;": "&",
    "&#38;": "&",
    "&lt;": "<",
    "&#60;": "<",
    "&gt;": ">",
    "&#62;": ">",
    "&apos;": "'",
    "&#39;": "'",
    "&quot;": '"',
    "&#34;": '"',
    "&nbsp;": " ",
    "&#160;": " ",
    "&copy;": "©",
    "&#169;": "©",
    "&reg;": "®",
    "&#174;": "®",
    "&hellip;": "…",
    "&#8230;": "…",
    "&#x2F;": "/",
    "&#47;": "/"
}
  , Yv = u => Gv[u]
  , Vv = u => u.replace(qv, Yv);
let Bm = {
    bindI18n: "languageChanged",
    bindI18nStore: "",
    transEmptyNodeValue: "",
    transSupportBasicHtmlNodes: !0,
    transWrapTextNodes: "",
    transKeepBasicHtmlNodesFor: ["br", "strong", "i", "p"],
    useSuspense: !0,
    unescape: Vv
};
const Qv = (u={}) => {
    Bm = {
        ...Bm,
        ...u
    }
}
  , Xv = {
    type: "3rdParty",
    init(u) {
        Qv(u.options.react)
    }
}
  , kv = B.createContext();
function Zv({i18n: u, defaultNS: a, children: r}) {
    const o = B.useMemo( () => ({
        i18n: u,
        defaultNS: a
    }), [u, a]);
    return B.createElement(kv.Provider, {
        value: o
    }, r)
}
const {slice: Kv, forEach: Jv} = [];
function $v(u) {
    return Jv.call(Kv.call(arguments, 1), a => {
        if (a)
            for (const r in a)
                u[r] === void 0 && (u[r] = a[r])
    }
    ),
    u
}
function Fv(u) {
    return typeof u != "string" ? !1 : [/<\s*script.*?>/i, /<\s*\/\s*script\s*>/i, /<\s*img.*?on\w+\s*=/i, /<\s*\w+\s*on\w+\s*=.*?>/i, /javascript\s*:/i, /vbscript\s*:/i, /expression\s*\(/i, /eval\s*\(/i, /alert\s*\(/i, /document\.cookie/i, /document\.write\s*\(/i, /window\.location/i, /innerHTML/i].some(r => r.test(u))
}
const qm = /^[\u0009\u0020-\u007e\u0080-\u00ff]+$/
  , Wv = function(u, a) {
    const o = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {
        path: "/"
    }
      , c = encodeURIComponent(a);
    let f = `${u}=${c}`;
    if (o.maxAge > 0) {
        const d = o.maxAge - 0;
        if (Number.isNaN(d))
            throw new Error("maxAge should be a Number");
        f += `; Max-Age=${Math.floor(d)}`
    }
    if (o.domain) {
        if (!qm.test(o.domain))
            throw new TypeError("option domain is invalid");
        f += `; Domain=${o.domain}`
    }
    if (o.path) {
        if (!qm.test(o.path))
            throw new TypeError("option path is invalid");
        f += `; Path=${o.path}`
    }
    if (o.expires) {
        if (typeof o.expires.toUTCString != "function")
            throw new TypeError("option expires is invalid");
        f += `; Expires=${o.expires.toUTCString()}`
    }
    if (o.httpOnly && (f += "; HttpOnly"),
    o.secure && (f += "; Secure"),
    o.sameSite)
        switch (typeof o.sameSite == "string" ? o.sameSite.toLowerCase() : o.sameSite) {
        case !0:
            f += "; SameSite=Strict";
            break;
        case "lax":
            f += "; SameSite=Lax";
            break;
        case "strict":
            f += "; SameSite=Strict";
            break;
        case "none":
            f += "; SameSite=None";
            break;
        default:
            throw new TypeError("option sameSite is invalid")
        }
    return o.partitioned && (f += "; Partitioned"),
    f
}
  , Gm = {
    create(u, a, r, o) {
        let c = arguments.length > 4 && arguments[4] !== void 0 ? arguments[4] : {
            path: "/",
            sameSite: "strict"
        };
        r && (c.expires = new Date,
        c.expires.setTime(c.expires.getTime() + r * 60 * 1e3)),
        o && (c.domain = o),
        document.cookie = Wv(u, a, c)
    },
    read(u) {
        const a = `${u}=`
          , r = document.cookie.split(";");
        for (let o = 0; o < r.length; o++) {
            let c = r[o];
            for (; c.charAt(0) === " "; )
                c = c.substring(1, c.length);
            if (c.indexOf(a) === 0)
                return c.substring(a.length, c.length)
        }
        return null
    },
    remove(u, a) {
        this.create(u, "", -1, a)
    }
};
var Iv = {
    name: "cookie",
    lookup(u) {
        let {lookupCookie: a} = u;
        if (a && typeof document < "u")
            return Gm.read(a) || void 0
    },
    cacheUserLanguage(u, a) {
        let {lookupCookie: r, cookieMinutes: o, cookieDomain: c, cookieOptions: f} = a;
        r && typeof document < "u" && Gm.create(r, u, o, c, f)
    }
}
  , Pv = {
    name: "querystring",
    lookup(u) {
        let {lookupQuerystring: a} = u, r;
        if (typeof window < "u") {
            let {search: o} = window.location;
            !window.location.search && window.location.hash?.indexOf("?") > -1 && (o = window.location.hash.substring(window.location.hash.indexOf("?")));
            const f = o.substring(1).split("&");
            for (let d = 0; d < f.length; d++) {
                const m = f[d].indexOf("=");
                m > 0 && f[d].substring(0, m) === a && (r = f[d].substring(m + 1))
            }
        }
        return r
    }
}
  , eb = {
    name: "hash",
    lookup(u) {
        let {lookupHash: a, lookupFromHashIndex: r} = u, o;
        if (typeof window < "u") {
            const {hash: c} = window.location;
            if (c && c.length > 2) {
                const f = c.substring(1);
                if (a) {
                    const d = f.split("&");
                    for (let m = 0; m < d.length; m++) {
                        const g = d[m].indexOf("=");
                        g > 0 && d[m].substring(0, g) === a && (o = d[m].substring(g + 1))
                    }
                }
                if (o)
                    return o;
                if (!o && r > -1) {
                    const d = c.match(/\/([a-zA-Z-]*)/g);
                    return Array.isArray(d) ? d[typeof r == "number" ? r : 0]?.replace("/", "") : void 0
                }
            }
        }
        return o
    }
};
let Vl = null;
const Ym = () => {
    if (Vl !== null)
        return Vl;
    try {
        if (Vl = typeof window < "u" && window.localStorage !== null,
        !Vl)
            return !1;
        const u = "i18next.translate.boo";
        window.localStorage.setItem(u, "foo"),
        window.localStorage.removeItem(u)
    } catch {
        Vl = !1
    }
    return Vl
}
;
var tb = {
    name: "localStorage",
    lookup(u) {
        let {lookupLocalStorage: a} = u;
        if (a && Ym())
            return window.localStorage.getItem(a) || void 0
    },
    cacheUserLanguage(u, a) {
        let {lookupLocalStorage: r} = a;
        r && Ym() && window.localStorage.setItem(r, u)
    }
};
let Ql = null;
const Vm = () => {
    if (Ql !== null)
        return Ql;
    try {
        if (Ql = typeof window < "u" && window.sessionStorage !== null,
        !Ql)
            return !1;
        const u = "i18next.translate.boo";
        window.sessionStorage.setItem(u, "foo"),
        window.sessionStorage.removeItem(u)
    } catch {
        Ql = !1
    }
    return Ql
}
;
var nb = {
    name: "sessionStorage",
    lookup(u) {
        let {lookupSessionStorage: a} = u;
        if (a && Vm())
            return window.sessionStorage.getItem(a) || void 0
    },
    cacheUserLanguage(u, a) {
        let {lookupSessionStorage: r} = a;
        r && Vm() && window.sessionStorage.setItem(r, u)
    }
}
  , lb = {
    name: "navigator",
    lookup(u) {
        const a = [];
        if (typeof navigator < "u") {
            const {languages: r, userLanguage: o, language: c} = navigator;
            if (r)
                for (let f = 0; f < r.length; f++)
                    a.push(r[f]);
            o && a.push(o),
            c && a.push(c)
        }
        return a.length > 0 ? a : void 0
    }
}
  , ab = {
    name: "htmlTag",
    lookup(u) {
        let {htmlTag: a} = u, r;
        const o = a || (typeof document < "u" ? document.documentElement : null);
        return o && typeof o.getAttribute == "function" && (r = o.getAttribute("lang")),
        r
    }
}
  , ib = {
    name: "path",
    lookup(u) {
        let {lookupFromPathIndex: a} = u;
        if (typeof window > "u")
            return;
        const r = window.location.pathname.match(/\/([a-zA-Z-]*)/g);
        return Array.isArray(r) ? r[typeof a == "number" ? a : 0]?.replace("/", "") : void 0
    }
}
  , ub = {
    name: "subdomain",
    lookup(u) {
        let {lookupFromSubdomainIndex: a} = u;
        const r = typeof a == "number" ? a + 1 : 1
          , o = typeof window < "u" && window.location?.hostname?.match(/^(\w{2,5})\.(([a-z0-9-]{1,63}\.[a-z]{2,6})|localhost)/i);
        if (o)
            return o[r]
    }
};
let xg = !1;
try {
    document.cookie,
    xg = !0
} catch {}
const Sg = ["querystring", "cookie", "localStorage", "sessionStorage", "navigator", "htmlTag"];
xg || Sg.splice(1, 1);
const rb = () => ({
    order: Sg,
    lookupQuerystring: "lng",
    lookupCookie: "i18next",
    lookupLocalStorage: "i18nextLng",
    lookupSessionStorage: "i18nextLng",
    caches: ["localStorage"],
    excludeCacheFor: ["cimode"],
    convertDetectedLanguage: u => u
});
class Eg {
    constructor(a) {
        let r = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
        this.type = "languageDetector",
        this.detectors = {},
        this.init(a, r)
    }
    init() {
        let a = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {
            languageUtils: {}
        }
          , r = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}
          , o = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {};
        this.services = a,
        this.options = $v(r, this.options || {}, rb()),
        typeof this.options.convertDetectedLanguage == "string" && this.options.convertDetectedLanguage.indexOf("15897") > -1 && (this.options.convertDetectedLanguage = c => c.replace("-", "_")),
        this.options.lookupFromUrlIndex && (this.options.lookupFromPathIndex = this.options.lookupFromUrlIndex),
        this.i18nOptions = o,
        this.addDetector(Iv),
        this.addDetector(Pv),
        this.addDetector(tb),
        this.addDetector(nb),
        this.addDetector(lb),
        this.addDetector(ab),
        this.addDetector(ib),
        this.addDetector(ub),
        this.addDetector(eb)
    }
    addDetector(a) {
        return this.detectors[a.name] = a,
        this
    }
    detect() {
        let a = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : this.options.order
          , r = [];
        return a.forEach(o => {
            if (this.detectors[o]) {
                let c = this.detectors[o].lookup(this.options);
                c && typeof c == "string" && (c = [c]),
                c && (r = r.concat(c))
            }
        }
        ),
        r = r.filter(o => o != null && !Fv(o)).map(o => this.options.convertDetectedLanguage(o)),
        this.services && this.services.languageUtils && this.services.languageUtils.getBestMatchFromCodes ? r : r.length > 0 ? r[0] : null
    }
    cacheUserLanguage(a) {
        let r = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : this.options.caches;
        r && (this.options.excludeCacheFor && this.options.excludeCacheFor.indexOf(a) > -1 || r.forEach(o => {
            this.detectors[o] && this.detectors[o].cacheUserLanguage(a, this.options)
        }
        ))
    }
}
Eg.type = "languageDetector";
const Qm = Object.assign({})
  , Ka = {};
Object.keys(Qm).forEach(u => {
    const a = u.match(/\.\/([^/]+)\/([^/]+)\.ts$/);
    if (a) {
        const [,r] = a
          , o = Qm[u];
        Ka[r] || (Ka[r] = {
            translation: {}
        }),
        o.default && (Ka[r].translation = {
            ...Ka[r].translation,
            ...o.default
        })
    }
}
);
et.use(Eg).use(Xv).init({
    lng: "en",
    fallbackLng: "en",
    debug: !1,
    resources: Ka,
    interpolation: {
        escapeValue: !1
    }
});
var _o = {
    exports: {}
}
  , Qa = {}
  , wo = {
    exports: {}
}
  , Co = {};
var Xm;
function sb() {
    return Xm || (Xm = 1,
    (function(u) {
        function a(j, X) {
            var te = j.length;
            j.push(X);
            e: for (; 0 < te; ) {
                var ve = te - 1 >>> 1
                  , _e = j[ve];
                if (0 < c(_e, X))
                    j[ve] = X,
                    j[te] = _e,
                    te = ve;
                else
                    break e
            }
        }
        function r(j) {
            return j.length === 0 ? null : j[0]
        }
        function o(j) {
            if (j.length === 0)
                return null;
            var X = j[0]
              , te = j.pop();
            if (te !== X) {
                j[0] = te;
                e: for (var ve = 0, _e = j.length, C = _e >>> 1; ve < C; ) {
                    var q = 2 * (ve + 1) - 1
                      , Z = j[q]
                      , $ = q + 1
                      , ue = j[$];
                    if (0 > c(Z, te))
                        $ < _e && 0 > c(ue, Z) ? (j[ve] = ue,
                        j[$] = te,
                        ve = $) : (j[ve] = Z,
                        j[q] = te,
                        ve = q);
                    else if ($ < _e && 0 > c(ue, te))
                        j[ve] = ue,
                        j[$] = te,
                        ve = $;
                    else
                        break e
                }
            }
            return X
        }
        function c(j, X) {
            var te = j.sortIndex - X.sortIndex;
            return te !== 0 ? te : j.id - X.id
        }
        if (u.unstable_now = void 0,
        typeof performance == "object" && typeof performance.now == "function") {
            var f = performance;
            u.unstable_now = function() {
                return f.now()
            }
        } else {
            var d = Date
              , m = d.now();
            u.unstable_now = function() {
                return d.now() - m
            }
        }
        var g = []
          , p = []
          , b = 1
          , v = null
          , S = 3
          , x = !1
          , E = !1
          , T = !1
          , w = !1
          , L = typeof setTimeout == "function" ? setTimeout : null
          , U = typeof clearTimeout == "function" ? clearTimeout : null
          , V = typeof setImmediate < "u" ? setImmediate : null;
        function J(j) {
            for (var X = r(p); X !== null; ) {
                if (X.callback === null)
                    o(p);
                else if (X.startTime <= j)
                    o(p),
                    X.sortIndex = X.expirationTime,
                    a(g, X);
                else
                    break;
                X = r(p)
            }
        }
        function W(j) {
            if (T = !1,
            J(j),
            !E)
                if (r(g) !== null)
                    E = !0,
                    oe || (oe = !0,
                    K());
                else {
                    var X = r(p);
                    X !== null && Ce(W, X.startTime - j)
                }
        }
        var oe = !1
          , I = -1
          , pe = 5
          , Ee = -1;
        function Q() {
            return w ? !0 : !(u.unstable_now() - Ee < pe)
        }
        function k() {
            if (w = !1,
            oe) {
                var j = u.unstable_now();
                Ee = j;
                var X = !0;
                try {
                    e: {
                        E = !1,
                        T && (T = !1,
                        U(I),
                        I = -1),
                        x = !0;
                        var te = S;
                        try {
                            t: {
                                for (J(j),
                                v = r(g); v !== null && !(v.expirationTime > j && Q()); ) {
                                    var ve = v.callback;
                                    if (typeof ve == "function") {
                                        v.callback = null,
                                        S = v.priorityLevel;
                                        var _e = ve(v.expirationTime <= j);
                                        if (j = u.unstable_now(),
                                        typeof _e == "function") {
                                            v.callback = _e,
                                            J(j),
                                            X = !0;
                                            break t
                                        }
                                        v === r(g) && o(g),
                                        J(j)
                                    } else
                                        o(g);
                                    v = r(g)
                                }
                                if (v !== null)
                                    X = !0;
                                else {
                                    var C = r(p);
                                    C !== null && Ce(W, C.startTime - j),
                                    X = !1
                                }
                            }
                            break e
                        } finally {
                            v = null,
                            S = te,
                            x = !1
                        }
                        X = void 0
                    }
                } finally {
                    X ? K() : oe = !1
                }
            }
        }
        var K;
        if (typeof V == "function")
            K = function() {
                V(k)
            }
            ;
        else if (typeof MessageChannel < "u") {
            var le = new MessageChannel
              , ce = le.port2;
            le.port1.onmessage = k,
            K = function() {
                ce.postMessage(null)
            }
        } else
            K = function() {
                L(k, 0)
            }
            ;
        function Ce(j, X) {
            I = L(function() {
                j(u.unstable_now())
            }, X)
        }
        u.unstable_IdlePriority = 5,
        u.unstable_ImmediatePriority = 1,
        u.unstable_LowPriority = 4,
        u.unstable_NormalPriority = 3,
        u.unstable_Profiling = null,
        u.unstable_UserBlockingPriority = 2,
        u.unstable_cancelCallback = function(j) {
            j.callback = null
        }
        ,
        u.unstable_forceFrameRate = function(j) {
            0 > j || 125 < j ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : pe = 0 < j ? Math.floor(1e3 / j) : 5
        }
        ,
        u.unstable_getCurrentPriorityLevel = function() {
            return S
        }
        ,
        u.unstable_next = function(j) {
            switch (S) {
            case 1:
            case 2:
            case 3:
                var X = 3;
                break;
            default:
                X = S
            }
            var te = S;
            S = X;
            try {
                return j()
            } finally {
                S = te
            }
        }
        ,
        u.unstable_requestPaint = function() {
            w = !0
        }
        ,
        u.unstable_runWithPriority = function(j, X) {
            switch (j) {
            case 1:
            case 2:
            case 3:
            case 4:
            case 5:
                break;
            default:
                j = 3
            }
            var te = S;
            S = j;
            try {
                return X()
            } finally {
                S = te
            }
        }
        ,
        u.unstable_scheduleCallback = function(j, X, te) {
            var ve = u.unstable_now();
            switch (typeof te == "object" && te !== null ? (te = te.delay,
            te = typeof te == "number" && 0 < te ? ve + te : ve) : te = ve,
            j) {
            case 1:
                var _e = -1;
                break;
            case 2:
                _e = 250;
                break;
            case 5:
                _e = 1073741823;
                break;
            case 4:
                _e = 1e4;
                break;
            default:
                _e = 5e3
            }
            return _e = te + _e,
            j = {
                id: b++,
                callback: X,
                priorityLevel: j,
                startTime: te,
                expirationTime: _e,
                sortIndex: -1
            },
            te > ve ? (j.sortIndex = te,
            a(p, j),
            r(g) === null && j === r(p) && (T ? (U(I),
            I = -1) : T = !0,
            Ce(W, te - ve))) : (j.sortIndex = _e,
            a(g, j),
            E || x || (E = !0,
            oe || (oe = !0,
            K()))),
            j
        }
        ,
        u.unstable_shouldYield = Q,
        u.unstable_wrapCallback = function(j) {
            var X = S;
            return function() {
                var te = S;
                S = X;
                try {
                    return j.apply(this, arguments)
                } finally {
                    S = te
                }
            }
        }
    }
    )(Co)),
    Co
}
var km;
function ob() {
    return km || (km = 1,
    wo.exports = sb()),
    wo.exports
}
var Oo = {
    exports: {}
}
  , tt = {};
var Zm;
function cb() {
    if (Zm)
        return tt;
    Zm = 1;
    var u = Bo();
    function a(g) {
        var p = "https://react.dev/errors/" + g;
        if (1 < arguments.length) {
            p += "?args[]=" + encodeURIComponent(arguments[1]);
            for (var b = 2; b < arguments.length; b++)
                p += "&args[]=" + encodeURIComponent(arguments[b])
        }
        return "Minified React error #" + g + "; visit " + p + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    }
    function r() {}
    var o = {
        d: {
            f: r,
            r: function() {
                throw Error(a(522))
            },
            D: r,
            C: r,
            L: r,
            m: r,
            X: r,
            S: r,
            M: r
        },
        p: 0,
        findDOMNode: null
    }
      , c = Symbol.for("react.portal");
    function f(g, p, b) {
        var v = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
        return {
            $$typeof: c,
            key: v == null ? null : "" + v,
            children: g,
            containerInfo: p,
            implementation: b
        }
    }
    var d = u.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
    function m(g, p) {
        if (g === "font")
            return "";
        if (typeof p == "string")
            return p === "use-credentials" ? p : ""
    }
    return tt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = o,
    tt.createPortal = function(g, p) {
        var b = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
        if (!p || p.nodeType !== 1 && p.nodeType !== 9 && p.nodeType !== 11)
            throw Error(a(299));
        return f(g, p, null, b)
    }
    ,
    tt.flushSync = function(g) {
        var p = d.T
          , b = o.p;
        try {
            if (d.T = null,
            o.p = 2,
            g)
                return g()
        } finally {
            d.T = p,
            o.p = b,
            o.d.f()
        }
    }
    ,
    tt.preconnect = function(g, p) {
        typeof g == "string" && (p ? (p = p.crossOrigin,
        p = typeof p == "string" ? p === "use-credentials" ? p : "" : void 0) : p = null,
        o.d.C(g, p))
    }
    ,
    tt.prefetchDNS = function(g) {
        typeof g == "string" && o.d.D(g)
    }
    ,
    tt.preinit = function(g, p) {
        if (typeof g == "string" && p && typeof p.as == "string") {
            var b = p.as
              , v = m(b, p.crossOrigin)
              , S = typeof p.integrity == "string" ? p.integrity : void 0
              , x = typeof p.fetchPriority == "string" ? p.fetchPriority : void 0;
            b === "style" ? o.d.S(g, typeof p.precedence == "string" ? p.precedence : void 0, {
                crossOrigin: v,
                integrity: S,
                fetchPriority: x
            }) : b === "script" && o.d.X(g, {
                crossOrigin: v,
                integrity: S,
                fetchPriority: x,
                nonce: typeof p.nonce == "string" ? p.nonce : void 0
            })
        }
    }
    ,
    tt.preinitModule = function(g, p) {
        if (typeof g == "string")
            if (typeof p == "object" && p !== null) {
                if (p.as == null || p.as === "script") {
                    var b = m(p.as, p.crossOrigin);
                    o.d.M(g, {
                        crossOrigin: b,
                        integrity: typeof p.integrity == "string" ? p.integrity : void 0,
                        nonce: typeof p.nonce == "string" ? p.nonce : void 0
                    })
                }
            } else
                p == null && o.d.M(g)
    }
    ,
    tt.preload = function(g, p) {
        if (typeof g == "string" && typeof p == "object" && p !== null && typeof p.as == "string") {
            var b = p.as
              , v = m(b, p.crossOrigin);
            o.d.L(g, b, {
                crossOrigin: v,
                integrity: typeof p.integrity == "string" ? p.integrity : void 0,
                nonce: typeof p.nonce == "string" ? p.nonce : void 0,
                type: typeof p.type == "string" ? p.type : void 0,
                fetchPriority: typeof p.fetchPriority == "string" ? p.fetchPriority : void 0,
                referrerPolicy: typeof p.referrerPolicy == "string" ? p.referrerPolicy : void 0,
                imageSrcSet: typeof p.imageSrcSet == "string" ? p.imageSrcSet : void 0,
                imageSizes: typeof p.imageSizes == "string" ? p.imageSizes : void 0,
                media: typeof p.media == "string" ? p.media : void 0
            })
        }
    }
    ,
    tt.preloadModule = function(g, p) {
        if (typeof g == "string")
            if (p) {
                var b = m(p.as, p.crossOrigin);
                o.d.m(g, {
                    as: typeof p.as == "string" && p.as !== "script" ? p.as : void 0,
                    crossOrigin: b,
                    integrity: typeof p.integrity == "string" ? p.integrity : void 0
                })
            } else
                o.d.m(g)
    }
    ,
    tt.requestFormReset = function(g) {
        o.d.r(g)
    }
    ,
    tt.unstable_batchedUpdates = function(g, p) {
        return g(p)
    }
    ,
    tt.useFormState = function(g, p, b) {
        return d.H.useFormState(g, p, b)
    }
    ,
    tt.useFormStatus = function() {
        return d.H.useHostTransitionStatus()
    }
    ,
    tt.version = "19.2.4",
    tt
}
var Km;
function fb() {
    if (Km)
        return Oo.exports;
    Km = 1;
    function u() {
        if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
            try {
                __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(u)
            } catch (a) {
                console.error(a)
            }
    }
    return u(),
    Oo.exports = cb(),
    Oo.exports
}
var Jm;
function db() {
    if (Jm)
        return Qa;
    Jm = 1;
    var u = ob()
      , a = Bo()
      , r = fb();
    function o(e) {
        var t = "https://react.dev/errors/" + e;
        if (1 < arguments.length) {
            t += "?args[]=" + encodeURIComponent(arguments[1]);
            for (var n = 2; n < arguments.length; n++)
                t += "&args[]=" + encodeURIComponent(arguments[n])
        }
        return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    }
    function c(e) {
        return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11)
    }
    function f(e) {
        var t = e
          , n = e;
        if (e.alternate)
            for (; t.return; )
                t = t.return;
        else {
            e = t;
            do
                t = e,
                (t.flags & 4098) !== 0 && (n = t.return),
                e = t.return;
            while (e)
        }
        return t.tag === 3 ? n : null
    }
    function d(e) {
        if (e.tag === 13) {
            var t = e.memoizedState;
            if (t === null && (e = e.alternate,
            e !== null && (t = e.memoizedState)),
            t !== null)
                return t.dehydrated
        }
        return null
    }
    function m(e) {
        if (e.tag === 31) {
            var t = e.memoizedState;
            if (t === null && (e = e.alternate,
            e !== null && (t = e.memoizedState)),
            t !== null)
                return t.dehydrated
        }
        return null
    }
    function g(e) {
        if (f(e) !== e)
            throw Error(o(188))
    }
    function p(e) {
        var t = e.alternate;
        if (!t) {
            if (t = f(e),
            t === null)
                throw Error(o(188));
            return t !== e ? null : e
        }
        for (var n = e, l = t; ; ) {
            var i = n.return;
            if (i === null)
                break;
            var s = i.alternate;
            if (s === null) {
                if (l = i.return,
                l !== null) {
                    n = l;
                    continue
                }
                break
            }
            if (i.child === s.child) {
                for (s = i.child; s; ) {
                    if (s === n)
                        return g(i),
                        e;
                    if (s === l)
                        return g(i),
                        t;
                    s = s.sibling
                }
                throw Error(o(188))
            }
            if (n.return !== l.return)
                n = i,
                l = s;
            else {
                for (var h = !1, y = i.child; y; ) {
                    if (y === n) {
                        h = !0,
                        n = i,
                        l = s;
                        break
                    }
                    if (y === l) {
                        h = !0,
                        l = i,
                        n = s;
                        break
                    }
                    y = y.sibling
                }
                if (!h) {
                    for (y = s.child; y; ) {
                        if (y === n) {
                            h = !0,
                            n = s,
                            l = i;
                            break
                        }
                        if (y === l) {
                            h = !0,
                            l = s,
                            n = i;
                            break
                        }
                        y = y.sibling
                    }
                    if (!h)
                        throw Error(o(189))
                }
            }
            if (n.alternate !== l)
                throw Error(o(190))
        }
        if (n.tag !== 3)
            throw Error(o(188));
        return n.stateNode.current === n ? e : t
    }
    function b(e) {
        var t = e.tag;
        if (t === 5 || t === 26 || t === 27 || t === 6)
            return e;
        for (e = e.child; e !== null; ) {
            if (t = b(e),
            t !== null)
                return t;
            e = e.sibling
        }
        return null
    }
    var v = Object.assign
      , S = Symbol.for("react.element")
      , x = Symbol.for("react.transitional.element")
      , E = Symbol.for("react.portal")
      , T = Symbol.for("react.fragment")
      , w = Symbol.for("react.strict_mode")
      , L = Symbol.for("react.profiler")
      , U = Symbol.for("react.consumer")
      , V = Symbol.for("react.context")
      , J = Symbol.for("react.forward_ref")
      , W = Symbol.for("react.suspense")
      , oe = Symbol.for("react.suspense_list")
      , I = Symbol.for("react.memo")
      , pe = Symbol.for("react.lazy")
      , Ee = Symbol.for("react.activity")
      , Q = Symbol.for("react.memo_cache_sentinel")
      , k = Symbol.iterator;
    function K(e) {
        return e === null || typeof e != "object" ? null : (e = k && e[k] || e["@@iterator"],
        typeof e == "function" ? e : null)
    }
    var le = Symbol.for("react.client.reference");
    function ce(e) {
        if (e == null)
            return null;
        if (typeof e == "function")
            return e.$$typeof === le ? null : e.displayName || e.name || null;
        if (typeof e == "string")
            return e;
        switch (e) {
        case T:
            return "Fragment";
        case L:
            return "Profiler";
        case w:
            return "StrictMode";
        case W:
            return "Suspense";
        case oe:
            return "SuspenseList";
        case Ee:
            return "Activity"
        }
        if (typeof e == "object")
            switch (e.$$typeof) {
            case E:
                return "Portal";
            case V:
                return e.displayName || "Context";
            case U:
                return (e._context.displayName || "Context") + ".Consumer";
            case J:
                var t = e.render;
                return e = e.displayName,
                e || (e = t.displayName || t.name || "",
                e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"),
                e;
            case I:
                return t = e.displayName || null,
                t !== null ? t : ce(e.type) || "Memo";
            case pe:
                t = e._payload,
                e = e._init;
                try {
                    return ce(e(t))
                } catch {}
            }
        return null
    }
    var Ce = Array.isArray
      , j = a.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE
      , X = r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE
      , te = {
        pending: !1,
        data: null,
        method: null,
        action: null
    }
      , ve = []
      , _e = -1;
    function C(e) {
        return {
            current: e
        }
    }
    function q(e) {
        0 > _e || (e.current = ve[_e],
        ve[_e] = null,
        _e--)
    }
    function Z(e, t) {
        _e++,
        ve[_e] = e.current,
        e.current = t
    }
    var $ = C(null)
      , ue = C(null)
      , fe = C(null)
      , we = C(null);
    function nt(e, t) {
        switch (Z(fe, t),
        Z(ue, e),
        Z($, null),
        t.nodeType) {
        case 9:
        case 11:
            e = (e = t.documentElement) && (e = e.namespaceURI) ? gh(e) : 0;
            break;
        default:
            if (e = t.tagName,
            t = t.namespaceURI)
                t = gh(t),
                e = ph(t, e);
            else
                switch (e) {
                case "svg":
                    e = 1;
                    break;
                case "math":
                    e = 2;
                    break;
                default:
                    e = 0
                }
        }
        q($),
        Z($, e)
    }
    function He() {
        q($),
        q(ue),
        q(fe)
    }
    function Zl(e) {
        e.memoizedState !== null && Z(we, e);
        var t = $.current
          , n = ph(t, e.type);
        t !== n && (Z(ue, e),
        Z($, n))
    }
    function ni(e) {
        ue.current === e && (q($),
        q(ue)),
        we.current === e && (q(we),
        ja._currentValue = te)
    }
    var qu, Xo;
    function Bn(e) {
        if (qu === void 0)
            try {
                throw Error()
            } catch (n) {
                var t = n.stack.trim().match(/\n( *(at )?)/);
                qu = t && t[1] || "",
                Xo = -1 < n.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < n.stack.indexOf("@") ? "@unknown:0:0" : ""
            }
        return `
` + qu + e + Xo
    }
    var Gu = !1;
    function Yu(e, t) {
        if (!e || Gu)
            return "";
        Gu = !0;
        var n = Error.prepareStackTrace;
        Error.prepareStackTrace = void 0;
        try {
            var l = {
                DetermineComponentFrameRoot: function() {
                    try {
                        if (t) {
                            var Y = function() {
                                throw Error()
                            };
                            if (Object.defineProperty(Y.prototype, "props", {
                                set: function() {
                                    throw Error()
                                }
                            }),
                            typeof Reflect == "object" && Reflect.construct) {
                                try {
                                    Reflect.construct(Y, [])
                                } catch (D) {
                                    var z = D
                                }
                                Reflect.construct(e, [], Y)
                            } else {
                                try {
                                    Y.call()
                                } catch (D) {
                                    z = D
                                }
                                e.call(Y.prototype)
                            }
                        } else {
                            try {
                                throw Error()
                            } catch (D) {
                                z = D
                            }
                            (Y = e()) && typeof Y.catch == "function" && Y.catch(function() {})
                        }
                    } catch (D) {
                        if (D && z && typeof D.stack == "string")
                            return [D.stack, z.stack]
                    }
                    return [null, null]
                }
            };
            l.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
            var i = Object.getOwnPropertyDescriptor(l.DetermineComponentFrameRoot, "name");
            i && i.configurable && Object.defineProperty(l.DetermineComponentFrameRoot, "name", {
                value: "DetermineComponentFrameRoot"
            });
            var s = l.DetermineComponentFrameRoot()
              , h = s[0]
              , y = s[1];
            if (h && y) {
                var _ = h.split(`
`)
                  , M = y.split(`
`);
                for (i = l = 0; l < _.length && !_[l].includes("DetermineComponentFrameRoot"); )
                    l++;
                for (; i < M.length && !M[i].includes("DetermineComponentFrameRoot"); )
                    i++;
                if (l === _.length || i === M.length)
                    for (l = _.length - 1,
                    i = M.length - 1; 1 <= l && 0 <= i && _[l] !== M[i]; )
                        i--;
                for (; 1 <= l && 0 <= i; l--,
                i--)
                    if (_[l] !== M[i]) {
                        if (l !== 1 || i !== 1)
                            do
                                if (l--,
                                i--,
                                0 > i || _[l] !== M[i]) {
                                    var H = `
` + _[l].replace(" at new ", " at ");
                                    return e.displayName && H.includes("<anonymous>") && (H = H.replace("<anonymous>", e.displayName)),
                                    H
                                }
                            while (1 <= l && 0 <= i);
                        break
                    }
            }
        } finally {
            Gu = !1,
            Error.prepareStackTrace = n
        }
        return (n = e ? e.displayName || e.name : "") ? Bn(n) : ""
    }
    function Zg(e, t) {
        switch (e.tag) {
        case 26:
        case 27:
        case 5:
            return Bn(e.type);
        case 16:
            return Bn("Lazy");
        case 13:
            return e.child !== t && t !== null ? Bn("Suspense Fallback") : Bn("Suspense");
        case 19:
            return Bn("SuspenseList");
        case 0:
        case 15:
            return Yu(e.type, !1);
        case 11:
            return Yu(e.type.render, !1);
        case 1:
            return Yu(e.type, !0);
        case 31:
            return Bn("Activity");
        default:
            return ""
        }
    }
    function ko(e) {
        try {
            var t = ""
              , n = null;
            do
                t += Zg(e, n),
                n = e,
                e = e.return;
            while (e);
            return t
        } catch (l) {
            return `
Error generating stack: ` + l.message + `
` + l.stack
        }
    }
    var Vu = Object.prototype.hasOwnProperty
      , Qu = u.unstable_scheduleCallback
      , Xu = u.unstable_cancelCallback
      , Kg = u.unstable_shouldYield
      , Jg = u.unstable_requestPaint
      , ft = u.unstable_now
      , $g = u.unstable_getCurrentPriorityLevel
      , Zo = u.unstable_ImmediatePriority
      , Ko = u.unstable_UserBlockingPriority
      , li = u.unstable_NormalPriority
      , Fg = u.unstable_LowPriority
      , Jo = u.unstable_IdlePriority
      , Wg = u.log
      , Ig = u.unstable_setDisableYieldValue
      , Kl = null
      , dt = null;
    function hn(e) {
        if (typeof Wg == "function" && Ig(e),
        dt && typeof dt.setStrictMode == "function")
            try {
                dt.setStrictMode(Kl, e)
            } catch {}
    }
    var ht = Math.clz32 ? Math.clz32 : tp
      , Pg = Math.log
      , ep = Math.LN2;
    function tp(e) {
        return e >>>= 0,
        e === 0 ? 32 : 31 - (Pg(e) / ep | 0) | 0
    }
    var ai = 256
      , ii = 262144
      , ui = 4194304;
    function qn(e) {
        var t = e & 42;
        if (t !== 0)
            return t;
        switch (e & -e) {
        case 1:
            return 1;
        case 2:
            return 2;
        case 4:
            return 4;
        case 8:
            return 8;
        case 16:
            return 16;
        case 32:
            return 32;
        case 64:
            return 64;
        case 128:
            return 128;
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
            return e & 261888;
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
            return e & 3932160;
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
            return e & 62914560;
        case 67108864:
            return 67108864;
        case 134217728:
            return 134217728;
        case 268435456:
            return 268435456;
        case 536870912:
            return 536870912;
        case 1073741824:
            return 0;
        default:
            return e
        }
    }
    function ri(e, t, n) {
        var l = e.pendingLanes;
        if (l === 0)
            return 0;
        var i = 0
          , s = e.suspendedLanes
          , h = e.pingedLanes;
        e = e.warmLanes;
        var y = l & 134217727;
        return y !== 0 ? (l = y & ~s,
        l !== 0 ? i = qn(l) : (h &= y,
        h !== 0 ? i = qn(h) : n || (n = y & ~e,
        n !== 0 && (i = qn(n))))) : (y = l & ~s,
        y !== 0 ? i = qn(y) : h !== 0 ? i = qn(h) : n || (n = l & ~e,
        n !== 0 && (i = qn(n)))),
        i === 0 ? 0 : t !== 0 && t !== i && (t & s) === 0 && (s = i & -i,
        n = t & -t,
        s >= n || s === 32 && (n & 4194048) !== 0) ? t : i
    }
    function Jl(e, t) {
        return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0
    }
    function np(e, t) {
        switch (e) {
        case 1:
        case 2:
        case 4:
        case 8:
        case 64:
            return t + 250;
        case 16:
        case 32:
        case 128:
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
            return t + 5e3;
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
            return -1;
        case 67108864:
        case 134217728:
        case 268435456:
        case 536870912:
        case 1073741824:
            return -1;
        default:
            return -1
        }
    }
    function $o() {
        var e = ui;
        return ui <<= 1,
        (ui & 62914560) === 0 && (ui = 4194304),
        e
    }
    function ku(e) {
        for (var t = [], n = 0; 31 > n; n++)
            t.push(e);
        return t
    }
    function $l(e, t) {
        e.pendingLanes |= t,
        t !== 268435456 && (e.suspendedLanes = 0,
        e.pingedLanes = 0,
        e.warmLanes = 0)
    }
    function lp(e, t, n, l, i, s) {
        var h = e.pendingLanes;
        e.pendingLanes = n,
        e.suspendedLanes = 0,
        e.pingedLanes = 0,
        e.warmLanes = 0,
        e.expiredLanes &= n,
        e.entangledLanes &= n,
        e.errorRecoveryDisabledLanes &= n,
        e.shellSuspendCounter = 0;
        var y = e.entanglements
          , _ = e.expirationTimes
          , M = e.hiddenUpdates;
        for (n = h & ~n; 0 < n; ) {
            var H = 31 - ht(n)
              , Y = 1 << H;
            y[H] = 0,
            _[H] = -1;
            var z = M[H];
            if (z !== null)
                for (M[H] = null,
                H = 0; H < z.length; H++) {
                    var D = z[H];
                    D !== null && (D.lane &= -536870913)
                }
            n &= ~Y
        }
        l !== 0 && Fo(e, l, 0),
        s !== 0 && i === 0 && e.tag !== 0 && (e.suspendedLanes |= s & ~(h & ~t))
    }
    function Fo(e, t, n) {
        e.pendingLanes |= t,
        e.suspendedLanes &= ~t;
        var l = 31 - ht(t);
        e.entangledLanes |= t,
        e.entanglements[l] = e.entanglements[l] | 1073741824 | n & 261930
    }
    function Wo(e, t) {
        var n = e.entangledLanes |= t;
        for (e = e.entanglements; n; ) {
            var l = 31 - ht(n)
              , i = 1 << l;
            i & t | e[l] & t && (e[l] |= t),
            n &= ~i
        }
    }
    function Io(e, t) {
        var n = t & -t;
        return n = (n & 42) !== 0 ? 1 : Zu(n),
        (n & (e.suspendedLanes | t)) !== 0 ? 0 : n
    }
    function Zu(e) {
        switch (e) {
        case 2:
            e = 1;
            break;
        case 8:
            e = 4;
            break;
        case 32:
            e = 16;
            break;
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
            e = 128;
            break;
        case 268435456:
            e = 134217728;
            break;
        default:
            e = 0
        }
        return e
    }
    function Ku(e) {
        return e &= -e,
        2 < e ? 8 < e ? (e & 134217727) !== 0 ? 32 : 268435456 : 8 : 2
    }
    function Po() {
        var e = X.p;
        return e !== 0 ? e : (e = window.event,
        e === void 0 ? 32 : qh(e.type))
    }
    function ec(e, t) {
        var n = X.p;
        try {
            return X.p = e,
            t()
        } finally {
            X.p = n
        }
    }
    var mn = Math.random().toString(36).slice(2)
      , $e = "__reactFiber$" + mn
      , at = "__reactProps$" + mn
      , ll = "__reactContainer$" + mn
      , Ju = "__reactEvents$" + mn
      , ap = "__reactListeners$" + mn
      , ip = "__reactHandles$" + mn
      , tc = "__reactResources$" + mn
      , Fl = "__reactMarker$" + mn;
    function $u(e) {
        delete e[$e],
        delete e[at],
        delete e[Ju],
        delete e[ap],
        delete e[ip]
    }
    function al(e) {
        var t = e[$e];
        if (t)
            return t;
        for (var n = e.parentNode; n; ) {
            if (t = n[ll] || n[$e]) {
                if (n = t.alternate,
                t.child !== null || n !== null && n.child !== null)
                    for (e = _h(e); e !== null; ) {
                        if (n = e[$e])
                            return n;
                        e = _h(e)
                    }
                return t
            }
            e = n,
            n = e.parentNode
        }
        return null
    }
    function il(e) {
        if (e = e[$e] || e[ll]) {
            var t = e.tag;
            if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3)
                return e
        }
        return null
    }
    function Wl(e) {
        var t = e.tag;
        if (t === 5 || t === 26 || t === 27 || t === 6)
            return e.stateNode;
        throw Error(o(33))
    }
    function ul(e) {
        var t = e[tc];
        return t || (t = e[tc] = {
            hoistableStyles: new Map,
            hoistableScripts: new Map
        }),
        t
    }
    function Ze(e) {
        e[Fl] = !0
    }
    var nc = new Set
      , lc = {};
    function Gn(e, t) {
        rl(e, t),
        rl(e + "Capture", t)
    }
    function rl(e, t) {
        for (lc[e] = t,
        e = 0; e < t.length; e++)
            nc.add(t[e])
    }
    var up = RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$")
      , ac = {}
      , ic = {};
    function rp(e) {
        return Vu.call(ic, e) ? !0 : Vu.call(ac, e) ? !1 : up.test(e) ? ic[e] = !0 : (ac[e] = !0,
        !1)
    }
    function si(e, t, n) {
        if (rp(t))
            if (n === null)
                e.removeAttribute(t);
            else {
                switch (typeof n) {
                case "undefined":
                case "function":
                case "symbol":
                    e.removeAttribute(t);
                    return;
                case "boolean":
                    var l = t.toLowerCase().slice(0, 5);
                    if (l !== "data-" && l !== "aria-") {
                        e.removeAttribute(t);
                        return
                    }
                }
                e.setAttribute(t, "" + n)
            }
    }
    function oi(e, t, n) {
        if (n === null)
            e.removeAttribute(t);
        else {
            switch (typeof n) {
            case "undefined":
            case "function":
            case "symbol":
            case "boolean":
                e.removeAttribute(t);
                return
            }
            e.setAttribute(t, "" + n)
        }
    }
    function Xt(e, t, n, l) {
        if (l === null)
            e.removeAttribute(n);
        else {
            switch (typeof l) {
            case "undefined":
            case "function":
            case "symbol":
            case "boolean":
                e.removeAttribute(n);
                return
            }
            e.setAttributeNS(t, n, "" + l)
        }
    }
    function St(e) {
        switch (typeof e) {
        case "bigint":
        case "boolean":
        case "number":
        case "string":
        case "undefined":
            return e;
        case "object":
            return e;
        default:
            return ""
        }
    }
    function uc(e) {
        var t = e.type;
        return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio")
    }
    function sp(e, t, n) {
        var l = Object.getOwnPropertyDescriptor(e.constructor.prototype, t);
        if (!e.hasOwnProperty(t) && typeof l < "u" && typeof l.get == "function" && typeof l.set == "function") {
            var i = l.get
              , s = l.set;
            return Object.defineProperty(e, t, {
                configurable: !0,
                get: function() {
                    return i.call(this)
                },
                set: function(h) {
                    n = "" + h,
                    s.call(this, h)
                }
            }),
            Object.defineProperty(e, t, {
                enumerable: l.enumerable
            }),
            {
                getValue: function() {
                    return n
                },
                setValue: function(h) {
                    n = "" + h
                },
                stopTracking: function() {
                    e._valueTracker = null,
                    delete e[t]
                }
            }
        }
    }
    function Fu(e) {
        if (!e._valueTracker) {
            var t = uc(e) ? "checked" : "value";
            e._valueTracker = sp(e, t, "" + e[t])
        }
    }
    function rc(e) {
        if (!e)
            return !1;
        var t = e._valueTracker;
        if (!t)
            return !0;
        var n = t.getValue()
          , l = "";
        return e && (l = uc(e) ? e.checked ? "true" : "false" : e.value),
        e = l,
        e !== n ? (t.setValue(e),
        !0) : !1
    }
    function ci(e) {
        if (e = e || (typeof document < "u" ? document : void 0),
        typeof e > "u")
            return null;
        try {
            return e.activeElement || e.body
        } catch {
            return e.body
        }
    }
    var op = /[\n"\\]/g;
    function Et(e) {
        return e.replace(op, function(t) {
            return "\\" + t.charCodeAt(0).toString(16) + " "
        })
    }
    function Wu(e, t, n, l, i, s, h, y) {
        e.name = "",
        h != null && typeof h != "function" && typeof h != "symbol" && typeof h != "boolean" ? e.type = h : e.removeAttribute("type"),
        t != null ? h === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + St(t)) : e.value !== "" + St(t) && (e.value = "" + St(t)) : h !== "submit" && h !== "reset" || e.removeAttribute("value"),
        t != null ? Iu(e, h, St(t)) : n != null ? Iu(e, h, St(n)) : l != null && e.removeAttribute("value"),
        i == null && s != null && (e.defaultChecked = !!s),
        i != null && (e.checked = i && typeof i != "function" && typeof i != "symbol"),
        y != null && typeof y != "function" && typeof y != "symbol" && typeof y != "boolean" ? e.name = "" + St(y) : e.removeAttribute("name")
    }
    function sc(e, t, n, l, i, s, h, y) {
        if (s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" && (e.type = s),
        t != null || n != null) {
            if (!(s !== "submit" && s !== "reset" || t != null)) {
                Fu(e);
                return
            }
            n = n != null ? "" + St(n) : "",
            t = t != null ? "" + St(t) : n,
            y || t === e.value || (e.value = t),
            e.defaultValue = t
        }
        l = l ?? i,
        l = typeof l != "function" && typeof l != "symbol" && !!l,
        e.checked = y ? e.checked : !!l,
        e.defaultChecked = !!l,
        h != null && typeof h != "function" && typeof h != "symbol" && typeof h != "boolean" && (e.name = h),
        Fu(e)
    }
    function Iu(e, t, n) {
        t === "number" && ci(e.ownerDocument) === e || e.defaultValue === "" + n || (e.defaultValue = "" + n)
    }
    function sl(e, t, n, l) {
        if (e = e.options,
        t) {
            t = {};
            for (var i = 0; i < n.length; i++)
                t["$" + n[i]] = !0;
            for (n = 0; n < e.length; n++)
                i = t.hasOwnProperty("$" + e[n].value),
                e[n].selected !== i && (e[n].selected = i),
                i && l && (e[n].defaultSelected = !0)
        } else {
            for (n = "" + St(n),
            t = null,
            i = 0; i < e.length; i++) {
                if (e[i].value === n) {
                    e[i].selected = !0,
                    l && (e[i].defaultSelected = !0);
                    return
                }
                t !== null || e[i].disabled || (t = e[i])
            }
            t !== null && (t.selected = !0)
        }
    }
    function oc(e, t, n) {
        if (t != null && (t = "" + St(t),
        t !== e.value && (e.value = t),
        n == null)) {
            e.defaultValue !== t && (e.defaultValue = t);
            return
        }
        e.defaultValue = n != null ? "" + St(n) : ""
    }
    function cc(e, t, n, l) {
        if (t == null) {
            if (l != null) {
                if (n != null)
                    throw Error(o(92));
                if (Ce(l)) {
                    if (1 < l.length)
                        throw Error(o(93));
                    l = l[0]
                }
                n = l
            }
            n == null && (n = ""),
            t = n
        }
        n = St(t),
        e.defaultValue = n,
        l = e.textContent,
        l === n && l !== "" && l !== null && (e.value = l),
        Fu(e)
    }
    function ol(e, t) {
        if (t) {
            var n = e.firstChild;
            if (n && n === e.lastChild && n.nodeType === 3) {
                n.nodeValue = t;
                return
            }
        }
        e.textContent = t
    }
    var cp = new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));
    function fc(e, t, n) {
        var l = t.indexOf("--") === 0;
        n == null || typeof n == "boolean" || n === "" ? l ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : l ? e.setProperty(t, n) : typeof n != "number" || n === 0 || cp.has(t) ? t === "float" ? e.cssFloat = n : e[t] = ("" + n).trim() : e[t] = n + "px"
    }
    function dc(e, t, n) {
        if (t != null && typeof t != "object")
            throw Error(o(62));
        if (e = e.style,
        n != null) {
            for (var l in n)
                !n.hasOwnProperty(l) || t != null && t.hasOwnProperty(l) || (l.indexOf("--") === 0 ? e.setProperty(l, "") : l === "float" ? e.cssFloat = "" : e[l] = "");
            for (var i in t)
                l = t[i],
                t.hasOwnProperty(i) && n[i] !== l && fc(e, i, l)
        } else
            for (var s in t)
                t.hasOwnProperty(s) && fc(e, s, t[s])
    }
    function Pu(e) {
        if (e.indexOf("-") === -1)
            return !1;
        switch (e) {
        case "annotation-xml":
        case "color-profile":
        case "font-face":
        case "font-face-src":
        case "font-face-uri":
        case "font-face-format":
        case "font-face-name":
        case "missing-glyph":
            return !1;
        default:
            return !0
        }
    }
    var fp = new Map([["acceptCharset", "accept-charset"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"], ["crossOrigin", "crossorigin"], ["accentHeight", "accent-height"], ["alignmentBaseline", "alignment-baseline"], ["arabicForm", "arabic-form"], ["baselineShift", "baseline-shift"], ["capHeight", "cap-height"], ["clipPath", "clip-path"], ["clipRule", "clip-rule"], ["colorInterpolation", "color-interpolation"], ["colorInterpolationFilters", "color-interpolation-filters"], ["colorProfile", "color-profile"], ["colorRendering", "color-rendering"], ["dominantBaseline", "dominant-baseline"], ["enableBackground", "enable-background"], ["fillOpacity", "fill-opacity"], ["fillRule", "fill-rule"], ["floodColor", "flood-color"], ["floodOpacity", "flood-opacity"], ["fontFamily", "font-family"], ["fontSize", "font-size"], ["fontSizeAdjust", "font-size-adjust"], ["fontStretch", "font-stretch"], ["fontStyle", "font-style"], ["fontVariant", "font-variant"], ["fontWeight", "font-weight"], ["glyphName", "glyph-name"], ["glyphOrientationHorizontal", "glyph-orientation-horizontal"], ["glyphOrientationVertical", "glyph-orientation-vertical"], ["horizAdvX", "horiz-adv-x"], ["horizOriginX", "horiz-origin-x"], ["imageRendering", "image-rendering"], ["letterSpacing", "letter-spacing"], ["lightingColor", "lighting-color"], ["markerEnd", "marker-end"], ["markerMid", "marker-mid"], ["markerStart", "marker-start"], ["overlinePosition", "overline-position"], ["overlineThickness", "overline-thickness"], ["paintOrder", "paint-order"], ["panose-1", "panose-1"], ["pointerEvents", "pointer-events"], ["renderingIntent", "rendering-intent"], ["shapeRendering", "shape-rendering"], ["stopColor", "stop-color"], ["stopOpacity", "stop-opacity"], ["strikethroughPosition", "strikethrough-position"], ["strikethroughThickness", "strikethrough-thickness"], ["strokeDasharray", "stroke-dasharray"], ["strokeDashoffset", "stroke-dashoffset"], ["strokeLinecap", "stroke-linecap"], ["strokeLinejoin", "stroke-linejoin"], ["strokeMiterlimit", "stroke-miterlimit"], ["strokeOpacity", "stroke-opacity"], ["strokeWidth", "stroke-width"], ["textAnchor", "text-anchor"], ["textDecoration", "text-decoration"], ["textRendering", "text-rendering"], ["transformOrigin", "transform-origin"], ["underlinePosition", "underline-position"], ["underlineThickness", "underline-thickness"], ["unicodeBidi", "unicode-bidi"], ["unicodeRange", "unicode-range"], ["unitsPerEm", "units-per-em"], ["vAlphabetic", "v-alphabetic"], ["vHanging", "v-hanging"], ["vIdeographic", "v-ideographic"], ["vMathematical", "v-mathematical"], ["vectorEffect", "vector-effect"], ["vertAdvY", "vert-adv-y"], ["vertOriginX", "vert-origin-x"], ["vertOriginY", "vert-origin-y"], ["wordSpacing", "word-spacing"], ["writingMode", "writing-mode"], ["xmlnsXlink", "xmlns:xlink"], ["xHeight", "x-height"]])
      , dp = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
    function fi(e) {
        return dp.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e
    }
    function kt() {}
    var er = null;
    function tr(e) {
        return e = e.target || e.srcElement || window,
        e.correspondingUseElement && (e = e.correspondingUseElement),
        e.nodeType === 3 ? e.parentNode : e
    }
    var cl = null
      , fl = null;
    function hc(e) {
        var t = il(e);
        if (t && (e = t.stateNode)) {
            var n = e[at] || null;
            e: switch (e = t.stateNode,
            t.type) {
            case "input":
                if (Wu(e, n.value, n.defaultValue, n.defaultValue, n.checked, n.defaultChecked, n.type, n.name),
                t = n.name,
                n.type === "radio" && t != null) {
                    for (n = e; n.parentNode; )
                        n = n.parentNode;
                    for (n = n.querySelectorAll('input[name="' + Et("" + t) + '"][type="radio"]'),
                    t = 0; t < n.length; t++) {
                        var l = n[t];
                        if (l !== e && l.form === e.form) {
                            var i = l[at] || null;
                            if (!i)
                                throw Error(o(90));
                            Wu(l, i.value, i.defaultValue, i.defaultValue, i.checked, i.defaultChecked, i.type, i.name)
                        }
                    }
                    for (t = 0; t < n.length; t++)
                        l = n[t],
                        l.form === e.form && rc(l)
                }
                break e;
            case "textarea":
                oc(e, n.value, n.defaultValue);
                break e;
            case "select":
                t = n.value,
                t != null && sl(e, !!n.multiple, t, !1)
            }
        }
    }
    var nr = !1;
    function mc(e, t, n) {
        if (nr)
            return e(t, n);
        nr = !0;
        try {
            var l = e(t);
            return l
        } finally {
            if (nr = !1,
            (cl !== null || fl !== null) && (Ii(),
            cl && (t = cl,
            e = fl,
            fl = cl = null,
            hc(t),
            e)))
                for (t = 0; t < e.length; t++)
                    hc(e[t])
        }
    }
    function Il(e, t) {
        var n = e.stateNode;
        if (n === null)
            return null;
        var l = n[at] || null;
        if (l === null)
            return null;
        n = l[t];
        e: switch (t) {
        case "onClick":
        case "onClickCapture":
        case "onDoubleClick":
        case "onDoubleClickCapture":
        case "onMouseDown":
        case "onMouseDownCapture":
        case "onMouseMove":
        case "onMouseMoveCapture":
        case "onMouseUp":
        case "onMouseUpCapture":
        case "onMouseEnter":
            (l = !l.disabled) || (e = e.type,
            l = !(e === "button" || e === "input" || e === "select" || e === "textarea")),
            e = !l;
            break e;
        default:
            e = !1
        }
        if (e)
            return null;
        if (n && typeof n != "function")
            throw Error(o(231, t, typeof n));
        return n
    }
    var Zt = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u")
      , lr = !1;
    if (Zt)
        try {
            var Pl = {};
            Object.defineProperty(Pl, "passive", {
                get: function() {
                    lr = !0
                }
            }),
            window.addEventListener("test", Pl, Pl),
            window.removeEventListener("test", Pl, Pl)
        } catch {
            lr = !1
        }
    var gn = null
      , ar = null
      , di = null;
    function gc() {
        if (di)
            return di;
        var e, t = ar, n = t.length, l, i = "value"in gn ? gn.value : gn.textContent, s = i.length;
        for (e = 0; e < n && t[e] === i[e]; e++)
            ;
        var h = n - e;
        for (l = 1; l <= h && t[n - l] === i[s - l]; l++)
            ;
        return di = i.slice(e, 1 < l ? 1 - l : void 0)
    }
    function hi(e) {
        var t = e.keyCode;
        return "charCode"in e ? (e = e.charCode,
        e === 0 && t === 13 && (e = 13)) : e = t,
        e === 10 && (e = 13),
        32 <= e || e === 13 ? e : 0
    }
    function mi() {
        return !0
    }
    function pc() {
        return !1
    }
    function it(e) {
        function t(n, l, i, s, h) {
            this._reactName = n,
            this._targetInst = i,
            this.type = l,
            this.nativeEvent = s,
            this.target = h,
            this.currentTarget = null;
            for (var y in e)
                e.hasOwnProperty(y) && (n = e[y],
                this[y] = n ? n(s) : s[y]);
            return this.isDefaultPrevented = (s.defaultPrevented != null ? s.defaultPrevented : s.returnValue === !1) ? mi : pc,
            this.isPropagationStopped = pc,
            this
        }
        return v(t.prototype, {
            preventDefault: function() {
                this.defaultPrevented = !0;
                var n = this.nativeEvent;
                n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1),
                this.isDefaultPrevented = mi)
            },
            stopPropagation: function() {
                var n = this.nativeEvent;
                n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0),
                this.isPropagationStopped = mi)
            },
            persist: function() {},
            isPersistent: mi
        }),
        t
    }
    var Yn = {
        eventPhase: 0,
        bubbles: 0,
        cancelable: 0,
        timeStamp: function(e) {
            return e.timeStamp || Date.now()
        },
        defaultPrevented: 0,
        isTrusted: 0
    }, gi = it(Yn), ea = v({}, Yn, {
        view: 0,
        detail: 0
    }), hp = it(ea), ir, ur, ta, pi = v({}, ea, {
        screenX: 0,
        screenY: 0,
        clientX: 0,
        clientY: 0,
        pageX: 0,
        pageY: 0,
        ctrlKey: 0,
        shiftKey: 0,
        altKey: 0,
        metaKey: 0,
        getModifierState: sr,
        button: 0,
        buttons: 0,
        relatedTarget: function(e) {
            return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget
        },
        movementX: function(e) {
            return "movementX"in e ? e.movementX : (e !== ta && (ta && e.type === "mousemove" ? (ir = e.screenX - ta.screenX,
            ur = e.screenY - ta.screenY) : ur = ir = 0,
            ta = e),
            ir)
        },
        movementY: function(e) {
            return "movementY"in e ? e.movementY : ur
        }
    }), yc = it(pi), mp = v({}, pi, {
        dataTransfer: 0
    }), gp = it(mp), pp = v({}, ea, {
        relatedTarget: 0
    }), rr = it(pp), yp = v({}, Yn, {
        animationName: 0,
        elapsedTime: 0,
        pseudoElement: 0
    }), vp = it(yp), bp = v({}, Yn, {
        clipboardData: function(e) {
            return "clipboardData"in e ? e.clipboardData : window.clipboardData
        }
    }), xp = it(bp), Sp = v({}, Yn, {
        data: 0
    }), vc = it(Sp), Ep = {
        Esc: "Escape",
        Spacebar: " ",
        Left: "ArrowLeft",
        Up: "ArrowUp",
        Right: "ArrowRight",
        Down: "ArrowDown",
        Del: "Delete",
        Win: "OS",
        Menu: "ContextMenu",
        Apps: "ContextMenu",
        Scroll: "ScrollLock",
        MozPrintableKey: "Unidentified"
    }, _p = {
        8: "Backspace",
        9: "Tab",
        12: "Clear",
        13: "Enter",
        16: "Shift",
        17: "Control",
        18: "Alt",
        19: "Pause",
        20: "CapsLock",
        27: "Escape",
        32: " ",
        33: "PageUp",
        34: "PageDown",
        35: "End",
        36: "Home",
        37: "ArrowLeft",
        38: "ArrowUp",
        39: "ArrowRight",
        40: "ArrowDown",
        45: "Insert",
        46: "Delete",
        112: "F1",
        113: "F2",
        114: "F3",
        115: "F4",
        116: "F5",
        117: "F6",
        118: "F7",
        119: "F8",
        120: "F9",
        121: "F10",
        122: "F11",
        123: "F12",
        144: "NumLock",
        145: "ScrollLock",
        224: "Meta"
    }, wp = {
        Alt: "altKey",
        Control: "ctrlKey",
        Meta: "metaKey",
        Shift: "shiftKey"
    };
    function Cp(e) {
        var t = this.nativeEvent;
        return t.getModifierState ? t.getModifierState(e) : (e = wp[e]) ? !!t[e] : !1
    }
    function sr() {
        return Cp
    }
    var Op = v({}, ea, {
        key: function(e) {
            if (e.key) {
                var t = Ep[e.key] || e.key;
                if (t !== "Unidentified")
                    return t
            }
            return e.type === "keypress" ? (e = hi(e),
            e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? _p[e.keyCode] || "Unidentified" : ""
        },
        code: 0,
        location: 0,
        ctrlKey: 0,
        shiftKey: 0,
        altKey: 0,
        metaKey: 0,
        repeat: 0,
        locale: 0,
        getModifierState: sr,
        charCode: function(e) {
            return e.type === "keypress" ? hi(e) : 0
        },
        keyCode: function(e) {
            return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0
        },
        which: function(e) {
            return e.type === "keypress" ? hi(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0
        }
    })
      , Tp = it(Op)
      , Ap = v({}, pi, {
        pointerId: 0,
        width: 0,
        height: 0,
        pressure: 0,
        tangentialPressure: 0,
        tiltX: 0,
        tiltY: 0,
        twist: 0,
        pointerType: 0,
        isPrimary: 0
    })
      , bc = it(Ap)
      , Rp = v({}, ea, {
        touches: 0,
        targetTouches: 0,
        changedTouches: 0,
        altKey: 0,
        metaKey: 0,
        ctrlKey: 0,
        shiftKey: 0,
        getModifierState: sr
    })
      , Np = it(Rp)
      , Mp = v({}, Yn, {
        propertyName: 0,
        elapsedTime: 0,
        pseudoElement: 0
    })
      , zp = it(Mp)
      , Lp = v({}, pi, {
        deltaX: function(e) {
            return "deltaX"in e ? e.deltaX : "wheelDeltaX"in e ? -e.wheelDeltaX : 0
        },
        deltaY: function(e) {
            return "deltaY"in e ? e.deltaY : "wheelDeltaY"in e ? -e.wheelDeltaY : "wheelDelta"in e ? -e.wheelDelta : 0
        },
        deltaZ: 0,
        deltaMode: 0
    })
      , Dp = it(Lp)
      , jp = v({}, Yn, {
        newState: 0,
        oldState: 0
    })
      , Up = it(jp)
      , Hp = [9, 13, 27, 32]
      , or = Zt && "CompositionEvent"in window
      , na = null;
    Zt && "documentMode"in document && (na = document.documentMode);
    var Bp = Zt && "TextEvent"in window && !na
      , xc = Zt && (!or || na && 8 < na && 11 >= na)
      , Sc = " "
      , Ec = !1;
    function _c(e, t) {
        switch (e) {
        case "keyup":
            return Hp.indexOf(t.keyCode) !== -1;
        case "keydown":
            return t.keyCode !== 229;
        case "keypress":
        case "mousedown":
        case "focusout":
            return !0;
        default:
            return !1
        }
    }
    function wc(e) {
        return e = e.detail,
        typeof e == "object" && "data"in e ? e.data : null
    }
    var dl = !1;
    function qp(e, t) {
        switch (e) {
        case "compositionend":
            return wc(t);
        case "keypress":
            return t.which !== 32 ? null : (Ec = !0,
            Sc);
        case "textInput":
            return e = t.data,
            e === Sc && Ec ? null : e;
        default:
            return null
        }
    }
    function Gp(e, t) {
        if (dl)
            return e === "compositionend" || !or && _c(e, t) ? (e = gc(),
            di = ar = gn = null,
            dl = !1,
            e) : null;
        switch (e) {
        case "paste":
            return null;
        case "keypress":
            if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
                if (t.char && 1 < t.char.length)
                    return t.char;
                if (t.which)
                    return String.fromCharCode(t.which)
            }
            return null;
        case "compositionend":
            return xc && t.locale !== "ko" ? null : t.data;
        default:
            return null
        }
    }
    var Yp = {
        color: !0,
        date: !0,
        datetime: !0,
        "datetime-local": !0,
        email: !0,
        month: !0,
        number: !0,
        password: !0,
        range: !0,
        search: !0,
        tel: !0,
        text: !0,
        time: !0,
        url: !0,
        week: !0
    };
    function Cc(e) {
        var t = e && e.nodeName && e.nodeName.toLowerCase();
        return t === "input" ? !!Yp[e.type] : t === "textarea"
    }
    function Oc(e, t, n, l) {
        cl ? fl ? fl.push(l) : fl = [l] : cl = l,
        t = iu(t, "onChange"),
        0 < t.length && (n = new gi("onChange","change",null,n,l),
        e.push({
            event: n,
            listeners: t
        }))
    }
    var la = null
      , aa = null;
    function Vp(e) {
        oh(e, 0)
    }
    function yi(e) {
        var t = Wl(e);
        if (rc(t))
            return e
    }
    function Tc(e, t) {
        if (e === "change")
            return t
    }
    var Ac = !1;
    if (Zt) {
        var cr;
        if (Zt) {
            var fr = "oninput"in document;
            if (!fr) {
                var Rc = document.createElement("div");
                Rc.setAttribute("oninput", "return;"),
                fr = typeof Rc.oninput == "function"
            }
            cr = fr
        } else
            cr = !1;
        Ac = cr && (!document.documentMode || 9 < document.documentMode)
    }
    function Nc() {
        la && (la.detachEvent("onpropertychange", Mc),
        aa = la = null)
    }
    function Mc(e) {
        if (e.propertyName === "value" && yi(aa)) {
            var t = [];
            Oc(t, aa, e, tr(e)),
            mc(Vp, t)
        }
    }
    function Qp(e, t, n) {
        e === "focusin" ? (Nc(),
        la = t,
        aa = n,
        la.attachEvent("onpropertychange", Mc)) : e === "focusout" && Nc()
    }
    function Xp(e) {
        if (e === "selectionchange" || e === "keyup" || e === "keydown")
            return yi(aa)
    }
    function kp(e, t) {
        if (e === "click")
            return yi(t)
    }
    function Zp(e, t) {
        if (e === "input" || e === "change")
            return yi(t)
    }
    function Kp(e, t) {
        return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t
    }
    var mt = typeof Object.is == "function" ? Object.is : Kp;
    function ia(e, t) {
        if (mt(e, t))
            return !0;
        if (typeof e != "object" || e === null || typeof t != "object" || t === null)
            return !1;
        var n = Object.keys(e)
          , l = Object.keys(t);
        if (n.length !== l.length)
            return !1;
        for (l = 0; l < n.length; l++) {
            var i = n[l];
            if (!Vu.call(t, i) || !mt(e[i], t[i]))
                return !1
        }
        return !0
    }
    function zc(e) {
        for (; e && e.firstChild; )
            e = e.firstChild;
        return e
    }
    function Lc(e, t) {
        var n = zc(e);
        e = 0;
        for (var l; n; ) {
            if (n.nodeType === 3) {
                if (l = e + n.textContent.length,
                e <= t && l >= t)
                    return {
                        node: n,
                        offset: t - e
                    };
                e = l
            }
            e: {
                for (; n; ) {
                    if (n.nextSibling) {
                        n = n.nextSibling;
                        break e
                    }
                    n = n.parentNode
                }
                n = void 0
            }
            n = zc(n)
        }
    }
    function Dc(e, t) {
        return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Dc(e, t.parentNode) : "contains"in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1
    }
    function jc(e) {
        e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
        for (var t = ci(e.document); t instanceof e.HTMLIFrameElement; ) {
            try {
                var n = typeof t.contentWindow.location.href == "string"
            } catch {
                n = !1
            }
            if (n)
                e = t.contentWindow;
            else
                break;
            t = ci(e.document)
        }
        return t
    }
    function dr(e) {
        var t = e && e.nodeName && e.nodeName.toLowerCase();
        return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true")
    }
    var Jp = Zt && "documentMode"in document && 11 >= document.documentMode
      , hl = null
      , hr = null
      , ua = null
      , mr = !1;
    function Uc(e, t, n) {
        var l = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
        mr || hl == null || hl !== ci(l) || (l = hl,
        "selectionStart"in l && dr(l) ? l = {
            start: l.selectionStart,
            end: l.selectionEnd
        } : (l = (l.ownerDocument && l.ownerDocument.defaultView || window).getSelection(),
        l = {
            anchorNode: l.anchorNode,
            anchorOffset: l.anchorOffset,
            focusNode: l.focusNode,
            focusOffset: l.focusOffset
        }),
        ua && ia(ua, l) || (ua = l,
        l = iu(hr, "onSelect"),
        0 < l.length && (t = new gi("onSelect","select",null,t,n),
        e.push({
            event: t,
            listeners: l
        }),
        t.target = hl)))
    }
    function Vn(e, t) {
        var n = {};
        return n[e.toLowerCase()] = t.toLowerCase(),
        n["Webkit" + e] = "webkit" + t,
        n["Moz" + e] = "moz" + t,
        n
    }
    var ml = {
        animationend: Vn("Animation", "AnimationEnd"),
        animationiteration: Vn("Animation", "AnimationIteration"),
        animationstart: Vn("Animation", "AnimationStart"),
        transitionrun: Vn("Transition", "TransitionRun"),
        transitionstart: Vn("Transition", "TransitionStart"),
        transitioncancel: Vn("Transition", "TransitionCancel"),
        transitionend: Vn("Transition", "TransitionEnd")
    }
      , gr = {}
      , Hc = {};
    Zt && (Hc = document.createElement("div").style,
    "AnimationEvent"in window || (delete ml.animationend.animation,
    delete ml.animationiteration.animation,
    delete ml.animationstart.animation),
    "TransitionEvent"in window || delete ml.transitionend.transition);
    function Qn(e) {
        if (gr[e])
            return gr[e];
        if (!ml[e])
            return e;
        var t = ml[e], n;
        for (n in t)
            if (t.hasOwnProperty(n) && n in Hc)
                return gr[e] = t[n];
        return e
    }
    var Bc = Qn("animationend")
      , qc = Qn("animationiteration")
      , Gc = Qn("animationstart")
      , $p = Qn("transitionrun")
      , Fp = Qn("transitionstart")
      , Wp = Qn("transitioncancel")
      , Yc = Qn("transitionend")
      , Vc = new Map
      , pr = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
    pr.push("scrollEnd");
    function Lt(e, t) {
        Vc.set(e, t),
        Gn(t, [e])
    }
    var vi = typeof reportError == "function" ? reportError : function(e) {
        if (typeof window == "object" && typeof window.ErrorEvent == "function") {
            var t = new window.ErrorEvent("error",{
                bubbles: !0,
                cancelable: !0,
                message: typeof e == "object" && e !== null && typeof e.message == "string" ? String(e.message) : String(e),
                error: e
            });
            if (!window.dispatchEvent(t))
                return
        } else if (typeof process == "object" && typeof process.emit == "function") {
            process.emit("uncaughtException", e);
            return
        }
        console.error(e)
    }
      , _t = []
      , gl = 0
      , yr = 0;
    function bi() {
        for (var e = gl, t = yr = gl = 0; t < e; ) {
            var n = _t[t];
            _t[t++] = null;
            var l = _t[t];
            _t[t++] = null;
            var i = _t[t];
            _t[t++] = null;
            var s = _t[t];
            if (_t[t++] = null,
            l !== null && i !== null) {
                var h = l.pending;
                h === null ? i.next = i : (i.next = h.next,
                h.next = i),
                l.pending = i
            }
            s !== 0 && Qc(n, i, s)
        }
    }
    function xi(e, t, n, l) {
        _t[gl++] = e,
        _t[gl++] = t,
        _t[gl++] = n,
        _t[gl++] = l,
        yr |= l,
        e.lanes |= l,
        e = e.alternate,
        e !== null && (e.lanes |= l)
    }
    function vr(e, t, n, l) {
        return xi(e, t, n, l),
        Si(e)
    }
    function Xn(e, t) {
        return xi(e, null, null, t),
        Si(e)
    }
    function Qc(e, t, n) {
        e.lanes |= n;
        var l = e.alternate;
        l !== null && (l.lanes |= n);
        for (var i = !1, s = e.return; s !== null; )
            s.childLanes |= n,
            l = s.alternate,
            l !== null && (l.childLanes |= n),
            s.tag === 22 && (e = s.stateNode,
            e === null || e._visibility & 1 || (i = !0)),
            e = s,
            s = s.return;
        return e.tag === 3 ? (s = e.stateNode,
        i && t !== null && (i = 31 - ht(n),
        e = s.hiddenUpdates,
        l = e[i],
        l === null ? e[i] = [t] : l.push(t),
        t.lane = n | 536870912),
        s) : null
    }
    function Si(e) {
        if (50 < Aa)
            throw Aa = 0,
            Ts = null,
            Error(o(185));
        for (var t = e.return; t !== null; )
            e = t,
            t = e.return;
        return e.tag === 3 ? e.stateNode : null
    }
    var pl = {};
    function Ip(e, t, n, l) {
        this.tag = e,
        this.key = n,
        this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null,
        this.index = 0,
        this.refCleanup = this.ref = null,
        this.pendingProps = t,
        this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null,
        this.mode = l,
        this.subtreeFlags = this.flags = 0,
        this.deletions = null,
        this.childLanes = this.lanes = 0,
        this.alternate = null
    }
    function gt(e, t, n, l) {
        return new Ip(e,t,n,l)
    }
    function br(e) {
        return e = e.prototype,
        !(!e || !e.isReactComponent)
    }
    function Kt(e, t) {
        var n = e.alternate;
        return n === null ? (n = gt(e.tag, t, e.key, e.mode),
        n.elementType = e.elementType,
        n.type = e.type,
        n.stateNode = e.stateNode,
        n.alternate = e,
        e.alternate = n) : (n.pendingProps = t,
        n.type = e.type,
        n.flags = 0,
        n.subtreeFlags = 0,
        n.deletions = null),
        n.flags = e.flags & 65011712,
        n.childLanes = e.childLanes,
        n.lanes = e.lanes,
        n.child = e.child,
        n.memoizedProps = e.memoizedProps,
        n.memoizedState = e.memoizedState,
        n.updateQueue = e.updateQueue,
        t = e.dependencies,
        n.dependencies = t === null ? null : {
            lanes: t.lanes,
            firstContext: t.firstContext
        },
        n.sibling = e.sibling,
        n.index = e.index,
        n.ref = e.ref,
        n.refCleanup = e.refCleanup,
        n
    }
    function Xc(e, t) {
        e.flags &= 65011714;
        var n = e.alternate;
        return n === null ? (e.childLanes = 0,
        e.lanes = t,
        e.child = null,
        e.subtreeFlags = 0,
        e.memoizedProps = null,
        e.memoizedState = null,
        e.updateQueue = null,
        e.dependencies = null,
        e.stateNode = null) : (e.childLanes = n.childLanes,
        e.lanes = n.lanes,
        e.child = n.child,
        e.subtreeFlags = 0,
        e.deletions = null,
        e.memoizedProps = n.memoizedProps,
        e.memoizedState = n.memoizedState,
        e.updateQueue = n.updateQueue,
        e.type = n.type,
        t = n.dependencies,
        e.dependencies = t === null ? null : {
            lanes: t.lanes,
            firstContext: t.firstContext
        }),
        e
    }
    function Ei(e, t, n, l, i, s) {
        var h = 0;
        if (l = e,
        typeof e == "function")
            br(e) && (h = 1);
        else if (typeof e == "string")
            h = l0(e, n, $.current) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
        else
            e: switch (e) {
            case Ee:
                return e = gt(31, n, t, i),
                e.elementType = Ee,
                e.lanes = s,
                e;
            case T:
                return kn(n.children, i, s, t);
            case w:
                h = 8,
                i |= 24;
                break;
            case L:
                return e = gt(12, n, t, i | 2),
                e.elementType = L,
                e.lanes = s,
                e;
            case W:
                return e = gt(13, n, t, i),
                e.elementType = W,
                e.lanes = s,
                e;
            case oe:
                return e = gt(19, n, t, i),
                e.elementType = oe,
                e.lanes = s,
                e;
            default:
                if (typeof e == "object" && e !== null)
                    switch (e.$$typeof) {
                    case V:
                        h = 10;
                        break e;
                    case U:
                        h = 9;
                        break e;
                    case J:
                        h = 11;
                        break e;
                    case I:
                        h = 14;
                        break e;
                    case pe:
                        h = 16,
                        l = null;
                        break e
                    }
                h = 29,
                n = Error(o(130, e === null ? "null" : typeof e, "")),
                l = null
            }
        return t = gt(h, n, t, i),
        t.elementType = e,
        t.type = l,
        t.lanes = s,
        t
    }
    function kn(e, t, n, l) {
        return e = gt(7, e, l, t),
        e.lanes = n,
        e
    }
    function xr(e, t, n) {
        return e = gt(6, e, null, t),
        e.lanes = n,
        e
    }
    function kc(e) {
        var t = gt(18, null, null, 0);
        return t.stateNode = e,
        t
    }
    function Sr(e, t, n) {
        return t = gt(4, e.children !== null ? e.children : [], e.key, t),
        t.lanes = n,
        t.stateNode = {
            containerInfo: e.containerInfo,
            pendingChildren: null,
            implementation: e.implementation
        },
        t
    }
    var Zc = new WeakMap;
    function wt(e, t) {
        if (typeof e == "object" && e !== null) {
            var n = Zc.get(e);
            return n !== void 0 ? n : (t = {
                value: e,
                source: t,
                stack: ko(t)
            },
            Zc.set(e, t),
            t)
        }
        return {
            value: e,
            source: t,
            stack: ko(t)
        }
    }
    var yl = []
      , vl = 0
      , _i = null
      , ra = 0
      , Ct = []
      , Ot = 0
      , pn = null
      , Ht = 1
      , Bt = "";
    function Jt(e, t) {
        yl[vl++] = ra,
        yl[vl++] = _i,
        _i = e,
        ra = t
    }
    function Kc(e, t, n) {
        Ct[Ot++] = Ht,
        Ct[Ot++] = Bt,
        Ct[Ot++] = pn,
        pn = e;
        var l = Ht;
        e = Bt;
        var i = 32 - ht(l) - 1;
        l &= ~(1 << i),
        n += 1;
        var s = 32 - ht(t) + i;
        if (30 < s) {
            var h = i - i % 5;
            s = (l & (1 << h) - 1).toString(32),
            l >>= h,
            i -= h,
            Ht = 1 << 32 - ht(t) + i | n << i | l,
            Bt = s + e
        } else
            Ht = 1 << s | n << i | l,
            Bt = e
    }
    function Er(e) {
        e.return !== null && (Jt(e, 1),
        Kc(e, 1, 0))
    }
    function _r(e) {
        for (; e === _i; )
            _i = yl[--vl],
            yl[vl] = null,
            ra = yl[--vl],
            yl[vl] = null;
        for (; e === pn; )
            pn = Ct[--Ot],
            Ct[Ot] = null,
            Bt = Ct[--Ot],
            Ct[Ot] = null,
            Ht = Ct[--Ot],
            Ct[Ot] = null
    }
    function Jc(e, t) {
        Ct[Ot++] = Ht,
        Ct[Ot++] = Bt,
        Ct[Ot++] = pn,
        Ht = t.id,
        Bt = t.overflow,
        pn = e
    }
    var Fe = null
      , ze = null
      , ye = !1
      , yn = null
      , Tt = !1
      , wr = Error(o(519));
    function vn(e) {
        var t = Error(o(418, 1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML", ""));
        throw sa(wt(t, e)),
        wr
    }
    function $c(e) {
        var t = e.stateNode
          , n = e.type
          , l = e.memoizedProps;
        switch (t[$e] = e,
        t[at] = l,
        n) {
        case "dialog":
            he("cancel", t),
            he("close", t);
            break;
        case "iframe":
        case "object":
        case "embed":
            he("load", t);
            break;
        case "video":
        case "audio":
            for (n = 0; n < Na.length; n++)
                he(Na[n], t);
            break;
        case "source":
            he("error", t);
            break;
        case "img":
        case "image":
        case "link":
            he("error", t),
            he("load", t);
            break;
        case "details":
            he("toggle", t);
            break;
        case "input":
            he("invalid", t),
            sc(t, l.value, l.defaultValue, l.checked, l.defaultChecked, l.type, l.name, !0);
            break;
        case "select":
            he("invalid", t);
            break;
        case "textarea":
            he("invalid", t),
            cc(t, l.value, l.defaultValue, l.children)
        }
        n = l.children,
        typeof n != "string" && typeof n != "number" && typeof n != "bigint" || t.textContent === "" + n || l.suppressHydrationWarning === !0 || hh(t.textContent, n) ? (l.popover != null && (he("beforetoggle", t),
        he("toggle", t)),
        l.onScroll != null && he("scroll", t),
        l.onScrollEnd != null && he("scrollend", t),
        l.onClick != null && (t.onclick = kt),
        t = !0) : t = !1,
        t || vn(e, !0)
    }
    function Fc(e) {
        for (Fe = e.return; Fe; )
            switch (Fe.tag) {
            case 5:
            case 31:
            case 13:
                Tt = !1;
                return;
            case 27:
            case 3:
                Tt = !0;
                return;
            default:
                Fe = Fe.return
            }
    }
    function bl(e) {
        if (e !== Fe)
            return !1;
        if (!ye)
            return Fc(e),
            ye = !0,
            !1;
        var t = e.tag, n;
        if ((n = t !== 3 && t !== 27) && ((n = t === 5) && (n = e.type,
        n = !(n !== "form" && n !== "button") || Vs(e.type, e.memoizedProps)),
        n = !n),
        n && ze && vn(e),
        Fc(e),
        t === 13) {
            if (e = e.memoizedState,
            e = e !== null ? e.dehydrated : null,
            !e)
                throw Error(o(317));
            ze = Eh(e)
        } else if (t === 31) {
            if (e = e.memoizedState,
            e = e !== null ? e.dehydrated : null,
            !e)
                throw Error(o(317));
            ze = Eh(e)
        } else
            t === 27 ? (t = ze,
            zn(e.type) ? (e = Ks,
            Ks = null,
            ze = e) : ze = t) : ze = Fe ? Rt(e.stateNode.nextSibling) : null;
        return !0
    }
    function Zn() {
        ze = Fe = null,
        ye = !1
    }
    function Cr() {
        var e = yn;
        return e !== null && (ot === null ? ot = e : ot.push.apply(ot, e),
        yn = null),
        e
    }
    function sa(e) {
        yn === null ? yn = [e] : yn.push(e)
    }
    var Or = C(null)
      , Kn = null
      , $t = null;
    function bn(e, t, n) {
        Z(Or, t._currentValue),
        t._currentValue = n
    }
    function Ft(e) {
        e._currentValue = Or.current,
        q(Or)
    }
    function Tr(e, t, n) {
        for (; e !== null; ) {
            var l = e.alternate;
            if ((e.childLanes & t) !== t ? (e.childLanes |= t,
            l !== null && (l.childLanes |= t)) : l !== null && (l.childLanes & t) !== t && (l.childLanes |= t),
            e === n)
                break;
            e = e.return
        }
    }
    function Ar(e, t, n, l) {
        var i = e.child;
        for (i !== null && (i.return = e); i !== null; ) {
            var s = i.dependencies;
            if (s !== null) {
                var h = i.child;
                s = s.firstContext;
                e: for (; s !== null; ) {
                    var y = s;
                    s = i;
                    for (var _ = 0; _ < t.length; _++)
                        if (y.context === t[_]) {
                            s.lanes |= n,
                            y = s.alternate,
                            y !== null && (y.lanes |= n),
                            Tr(s.return, n, e),
                            l || (h = null);
                            break e
                        }
                    s = y.next
                }
            } else if (i.tag === 18) {
                if (h = i.return,
                h === null)
                    throw Error(o(341));
                h.lanes |= n,
                s = h.alternate,
                s !== null && (s.lanes |= n),
                Tr(h, n, e),
                h = null
            } else
                h = i.child;
            if (h !== null)
                h.return = i;
            else
                for (h = i; h !== null; ) {
                    if (h === e) {
                        h = null;
                        break
                    }
                    if (i = h.sibling,
                    i !== null) {
                        i.return = h.return,
                        h = i;
                        break
                    }
                    h = h.return
                }
            i = h
        }
    }
    function xl(e, t, n, l) {
        e = null;
        for (var i = t, s = !1; i !== null; ) {
            if (!s) {
                if ((i.flags & 524288) !== 0)
                    s = !0;
                else if ((i.flags & 262144) !== 0)
                    break
            }
            if (i.tag === 10) {
                var h = i.alternate;
                if (h === null)
                    throw Error(o(387));
                if (h = h.memoizedProps,
                h !== null) {
                    var y = i.type;
                    mt(i.pendingProps.value, h.value) || (e !== null ? e.push(y) : e = [y])
                }
            } else if (i === we.current) {
                if (h = i.alternate,
                h === null)
                    throw Error(o(387));
                h.memoizedState.memoizedState !== i.memoizedState.memoizedState && (e !== null ? e.push(ja) : e = [ja])
            }
            i = i.return
        }
        e !== null && Ar(t, e, n, l),
        t.flags |= 262144
    }
    function wi(e) {
        for (e = e.firstContext; e !== null; ) {
            if (!mt(e.context._currentValue, e.memoizedValue))
                return !0;
            e = e.next
        }
        return !1
    }
    function Jn(e) {
        Kn = e,
        $t = null,
        e = e.dependencies,
        e !== null && (e.firstContext = null)
    }
    function We(e) {
        return Wc(Kn, e)
    }
    function Ci(e, t) {
        return Kn === null && Jn(e),
        Wc(e, t)
    }
    function Wc(e, t) {
        var n = t._currentValue;
        if (t = {
            context: t,
            memoizedValue: n,
            next: null
        },
        $t === null) {
            if (e === null)
                throw Error(o(308));
            $t = t,
            e.dependencies = {
                lanes: 0,
                firstContext: t
            },
            e.flags |= 524288
        } else
            $t = $t.next = t;
        return n
    }
    var Pp = typeof AbortController < "u" ? AbortController : function() {
        var e = []
          , t = this.signal = {
            aborted: !1,
            addEventListener: function(n, l) {
                e.push(l)
            }
        };
        this.abort = function() {
            t.aborted = !0,
            e.forEach(function(n) {
                return n()
            })
        }
    }
      , ey = u.unstable_scheduleCallback
      , ty = u.unstable_NormalPriority
      , Ge = {
        $$typeof: V,
        Consumer: null,
        Provider: null,
        _currentValue: null,
        _currentValue2: null,
        _threadCount: 0
    };
    function Rr() {
        return {
            controller: new Pp,
            data: new Map,
            refCount: 0
        }
    }
    function oa(e) {
        e.refCount--,
        e.refCount === 0 && ey(ty, function() {
            e.controller.abort()
        })
    }
    var ca = null
      , Nr = 0
      , Sl = 0
      , El = null;
    function ny(e, t) {
        if (ca === null) {
            var n = ca = [];
            Nr = 0,
            Sl = Ls(),
            El = {
                status: "pending",
                value: void 0,
                then: function(l) {
                    n.push(l)
                }
            }
        }
        return Nr++,
        t.then(Ic, Ic),
        t
    }
    function Ic() {
        if (--Nr === 0 && ca !== null) {
            El !== null && (El.status = "fulfilled");
            var e = ca;
            ca = null,
            Sl = 0,
            El = null;
            for (var t = 0; t < e.length; t++)
                (0,
                e[t])()
        }
    }
    function ly(e, t) {
        var n = []
          , l = {
            status: "pending",
            value: null,
            reason: null,
            then: function(i) {
                n.push(i)
            }
        };
        return e.then(function() {
            l.status = "fulfilled",
            l.value = t;
            for (var i = 0; i < n.length; i++)
                (0,
                n[i])(t)
        }, function(i) {
            for (l.status = "rejected",
            l.reason = i,
            i = 0; i < n.length; i++)
                (0,
                n[i])(void 0)
        }),
        l
    }
    var Pc = j.S;
    j.S = function(e, t) {
        Hd = ft(),
        typeof t == "object" && t !== null && typeof t.then == "function" && ny(e, t),
        Pc !== null && Pc(e, t)
    }
    ;
    var $n = C(null);
    function Mr() {
        var e = $n.current;
        return e !== null ? e : Me.pooledCache
    }
    function Oi(e, t) {
        t === null ? Z($n, $n.current) : Z($n, t.pool)
    }
    function ef() {
        var e = Mr();
        return e === null ? null : {
            parent: Ge._currentValue,
            pool: e
        }
    }
    var _l = Error(o(460))
      , zr = Error(o(474))
      , Ti = Error(o(542))
      , Ai = {
        then: function() {}
    };
    function tf(e) {
        return e = e.status,
        e === "fulfilled" || e === "rejected"
    }
    function nf(e, t, n) {
        switch (n = e[n],
        n === void 0 ? e.push(t) : n !== t && (t.then(kt, kt),
        t = n),
        t.status) {
        case "fulfilled":
            return t.value;
        case "rejected":
            throw e = t.reason,
            af(e),
            e;
        default:
            if (typeof t.status == "string")
                t.then(kt, kt);
            else {
                if (e = Me,
                e !== null && 100 < e.shellSuspendCounter)
                    throw Error(o(482));
                e = t,
                e.status = "pending",
                e.then(function(l) {
                    if (t.status === "pending") {
                        var i = t;
                        i.status = "fulfilled",
                        i.value = l
                    }
                }, function(l) {
                    if (t.status === "pending") {
                        var i = t;
                        i.status = "rejected",
                        i.reason = l
                    }
                })
            }
            switch (t.status) {
            case "fulfilled":
                return t.value;
            case "rejected":
                throw e = t.reason,
                af(e),
                e
            }
            throw Wn = t,
            _l
        }
    }
    function Fn(e) {
        try {
            var t = e._init;
            return t(e._payload)
        } catch (n) {
            throw n !== null && typeof n == "object" && typeof n.then == "function" ? (Wn = n,
            _l) : n
        }
    }
    var Wn = null;
    function lf() {
        if (Wn === null)
            throw Error(o(459));
        var e = Wn;
        return Wn = null,
        e
    }
    function af(e) {
        if (e === _l || e === Ti)
            throw Error(o(483))
    }
    var wl = null
      , fa = 0;
    function Ri(e) {
        var t = fa;
        return fa += 1,
        wl === null && (wl = []),
        nf(wl, e, t)
    }
    function da(e, t) {
        t = t.props.ref,
        e.ref = t !== void 0 ? t : null
    }
    function Ni(e, t) {
        throw t.$$typeof === S ? Error(o(525)) : (e = Object.prototype.toString.call(t),
        Error(o(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e)))
    }
    function uf(e) {
        function t(R, O) {
            if (e) {
                var N = R.deletions;
                N === null ? (R.deletions = [O],
                R.flags |= 16) : N.push(O)
            }
        }
        function n(R, O) {
            if (!e)
                return null;
            for (; O !== null; )
                t(R, O),
                O = O.sibling;
            return null
        }
        function l(R) {
            for (var O = new Map; R !== null; )
                R.key !== null ? O.set(R.key, R) : O.set(R.index, R),
                R = R.sibling;
            return O
        }
        function i(R, O) {
            return R = Kt(R, O),
            R.index = 0,
            R.sibling = null,
            R
        }
        function s(R, O, N) {
            return R.index = N,
            e ? (N = R.alternate,
            N !== null ? (N = N.index,
            N < O ? (R.flags |= 67108866,
            O) : N) : (R.flags |= 67108866,
            O)) : (R.flags |= 1048576,
            O)
        }
        function h(R) {
            return e && R.alternate === null && (R.flags |= 67108866),
            R
        }
        function y(R, O, N, G) {
            return O === null || O.tag !== 6 ? (O = xr(N, R.mode, G),
            O.return = R,
            O) : (O = i(O, N),
            O.return = R,
            O)
        }
        function _(R, O, N, G) {
            var ee = N.type;
            return ee === T ? H(R, O, N.props.children, G, N.key) : O !== null && (O.elementType === ee || typeof ee == "object" && ee !== null && ee.$$typeof === pe && Fn(ee) === O.type) ? (O = i(O, N.props),
            da(O, N),
            O.return = R,
            O) : (O = Ei(N.type, N.key, N.props, null, R.mode, G),
            da(O, N),
            O.return = R,
            O)
        }
        function M(R, O, N, G) {
            return O === null || O.tag !== 4 || O.stateNode.containerInfo !== N.containerInfo || O.stateNode.implementation !== N.implementation ? (O = Sr(N, R.mode, G),
            O.return = R,
            O) : (O = i(O, N.children || []),
            O.return = R,
            O)
        }
        function H(R, O, N, G, ee) {
            return O === null || O.tag !== 7 ? (O = kn(N, R.mode, G, ee),
            O.return = R,
            O) : (O = i(O, N),
            O.return = R,
            O)
        }
        function Y(R, O, N) {
            if (typeof O == "string" && O !== "" || typeof O == "number" || typeof O == "bigint")
                return O = xr("" + O, R.mode, N),
                O.return = R,
                O;
            if (typeof O == "object" && O !== null) {
                switch (O.$$typeof) {
                case x:
                    return N = Ei(O.type, O.key, O.props, null, R.mode, N),
                    da(N, O),
                    N.return = R,
                    N;
                case E:
                    return O = Sr(O, R.mode, N),
                    O.return = R,
                    O;
                case pe:
                    return O = Fn(O),
                    Y(R, O, N)
                }
                if (Ce(O) || K(O))
                    return O = kn(O, R.mode, N, null),
                    O.return = R,
                    O;
                if (typeof O.then == "function")
                    return Y(R, Ri(O), N);
                if (O.$$typeof === V)
                    return Y(R, Ci(R, O), N);
                Ni(R, O)
            }
            return null
        }
        function z(R, O, N, G) {
            var ee = O !== null ? O.key : null;
            if (typeof N == "string" && N !== "" || typeof N == "number" || typeof N == "bigint")
                return ee !== null ? null : y(R, O, "" + N, G);
            if (typeof N == "object" && N !== null) {
                switch (N.$$typeof) {
                case x:
                    return N.key === ee ? _(R, O, N, G) : null;
                case E:
                    return N.key === ee ? M(R, O, N, G) : null;
                case pe:
                    return N = Fn(N),
                    z(R, O, N, G)
                }
                if (Ce(N) || K(N))
                    return ee !== null ? null : H(R, O, N, G, null);
                if (typeof N.then == "function")
                    return z(R, O, Ri(N), G);
                if (N.$$typeof === V)
                    return z(R, O, Ci(R, N), G);
                Ni(R, N)
            }
            return null
        }
        function D(R, O, N, G, ee) {
            if (typeof G == "string" && G !== "" || typeof G == "number" || typeof G == "bigint")
                return R = R.get(N) || null,
                y(O, R, "" + G, ee);
            if (typeof G == "object" && G !== null) {
                switch (G.$$typeof) {
                case x:
                    return R = R.get(G.key === null ? N : G.key) || null,
                    _(O, R, G, ee);
                case E:
                    return R = R.get(G.key === null ? N : G.key) || null,
                    M(O, R, G, ee);
                case pe:
                    return G = Fn(G),
                    D(R, O, N, G, ee)
                }
                if (Ce(G) || K(G))
                    return R = R.get(N) || null,
                    H(O, R, G, ee, null);
                if (typeof G.then == "function")
                    return D(R, O, N, Ri(G), ee);
                if (G.$$typeof === V)
                    return D(R, O, N, Ci(O, G), ee);
                Ni(O, G)
            }
            return null
        }
        function F(R, O, N, G) {
            for (var ee = null, be = null, P = O, se = O = 0, ge = null; P !== null && se < N.length; se++) {
                P.index > se ? (ge = P,
                P = null) : ge = P.sibling;
                var xe = z(R, P, N[se], G);
                if (xe === null) {
                    P === null && (P = ge);
                    break
                }
                e && P && xe.alternate === null && t(R, P),
                O = s(xe, O, se),
                be === null ? ee = xe : be.sibling = xe,
                be = xe,
                P = ge
            }
            if (se === N.length)
                return n(R, P),
                ye && Jt(R, se),
                ee;
            if (P === null) {
                for (; se < N.length; se++)
                    P = Y(R, N[se], G),
                    P !== null && (O = s(P, O, se),
                    be === null ? ee = P : be.sibling = P,
                    be = P);
                return ye && Jt(R, se),
                ee
            }
            for (P = l(P); se < N.length; se++)
                ge = D(P, R, se, N[se], G),
                ge !== null && (e && ge.alternate !== null && P.delete(ge.key === null ? se : ge.key),
                O = s(ge, O, se),
                be === null ? ee = ge : be.sibling = ge,
                be = ge);
            return e && P.forEach(function(Hn) {
                return t(R, Hn)
            }),
            ye && Jt(R, se),
            ee
        }
        function ne(R, O, N, G) {
            if (N == null)
                throw Error(o(151));
            for (var ee = null, be = null, P = O, se = O = 0, ge = null, xe = N.next(); P !== null && !xe.done; se++,
            xe = N.next()) {
                P.index > se ? (ge = P,
                P = null) : ge = P.sibling;
                var Hn = z(R, P, xe.value, G);
                if (Hn === null) {
                    P === null && (P = ge);
                    break
                }
                e && P && Hn.alternate === null && t(R, P),
                O = s(Hn, O, se),
                be === null ? ee = Hn : be.sibling = Hn,
                be = Hn,
                P = ge
            }
            if (xe.done)
                return n(R, P),
                ye && Jt(R, se),
                ee;
            if (P === null) {
                for (; !xe.done; se++,
                xe = N.next())
                    xe = Y(R, xe.value, G),
                    xe !== null && (O = s(xe, O, se),
                    be === null ? ee = xe : be.sibling = xe,
                    be = xe);
                return ye && Jt(R, se),
                ee
            }
            for (P = l(P); !xe.done; se++,
            xe = N.next())
                xe = D(P, R, se, xe.value, G),
                xe !== null && (e && xe.alternate !== null && P.delete(xe.key === null ? se : xe.key),
                O = s(xe, O, se),
                be === null ? ee = xe : be.sibling = xe,
                be = xe);
            return e && P.forEach(function(m0) {
                return t(R, m0)
            }),
            ye && Jt(R, se),
            ee
        }
        function Ne(R, O, N, G) {
            if (typeof N == "object" && N !== null && N.type === T && N.key === null && (N = N.props.children),
            typeof N == "object" && N !== null) {
                switch (N.$$typeof) {
                case x:
                    e: {
                        for (var ee = N.key; O !== null; ) {
                            if (O.key === ee) {
                                if (ee = N.type,
                                ee === T) {
                                    if (O.tag === 7) {
                                        n(R, O.sibling),
                                        G = i(O, N.props.children),
                                        G.return = R,
                                        R = G;
                                        break e
                                    }
                                } else if (O.elementType === ee || typeof ee == "object" && ee !== null && ee.$$typeof === pe && Fn(ee) === O.type) {
                                    n(R, O.sibling),
                                    G = i(O, N.props),
                                    da(G, N),
                                    G.return = R,
                                    R = G;
                                    break e
                                }
                                n(R, O);
                                break
                            } else
                                t(R, O);
                            O = O.sibling
                        }
                        N.type === T ? (G = kn(N.props.children, R.mode, G, N.key),
                        G.return = R,
                        R = G) : (G = Ei(N.type, N.key, N.props, null, R.mode, G),
                        da(G, N),
                        G.return = R,
                        R = G)
                    }
                    return h(R);
                case E:
                    e: {
                        for (ee = N.key; O !== null; ) {
                            if (O.key === ee)
                                if (O.tag === 4 && O.stateNode.containerInfo === N.containerInfo && O.stateNode.implementation === N.implementation) {
                                    n(R, O.sibling),
                                    G = i(O, N.children || []),
                                    G.return = R,
                                    R = G;
                                    break e
                                } else {
                                    n(R, O);
                                    break
                                }
                            else
                                t(R, O);
                            O = O.sibling
                        }
                        G = Sr(N, R.mode, G),
                        G.return = R,
                        R = G
                    }
                    return h(R);
                case pe:
                    return N = Fn(N),
                    Ne(R, O, N, G)
                }
                if (Ce(N))
                    return F(R, O, N, G);
                if (K(N)) {
                    if (ee = K(N),
                    typeof ee != "function")
                        throw Error(o(150));
                    return N = ee.call(N),
                    ne(R, O, N, G)
                }
                if (typeof N.then == "function")
                    return Ne(R, O, Ri(N), G);
                if (N.$$typeof === V)
                    return Ne(R, O, Ci(R, N), G);
                Ni(R, N)
            }
            return typeof N == "string" && N !== "" || typeof N == "number" || typeof N == "bigint" ? (N = "" + N,
            O !== null && O.tag === 6 ? (n(R, O.sibling),
            G = i(O, N),
            G.return = R,
            R = G) : (n(R, O),
            G = xr(N, R.mode, G),
            G.return = R,
            R = G),
            h(R)) : n(R, O)
        }
        return function(R, O, N, G) {
            try {
                fa = 0;
                var ee = Ne(R, O, N, G);
                return wl = null,
                ee
            } catch (P) {
                if (P === _l || P === Ti)
                    throw P;
                var be = gt(29, P, null, R.mode);
                return be.lanes = G,
                be.return = R,
                be
            }
        }
    }
    var In = uf(!0)
      , rf = uf(!1)
      , xn = !1;
    function Lr(e) {
        e.updateQueue = {
            baseState: e.memoizedState,
            firstBaseUpdate: null,
            lastBaseUpdate: null,
            shared: {
                pending: null,
                lanes: 0,
                hiddenCallbacks: null
            },
            callbacks: null
        }
    }
    function Dr(e, t) {
        e = e.updateQueue,
        t.updateQueue === e && (t.updateQueue = {
            baseState: e.baseState,
            firstBaseUpdate: e.firstBaseUpdate,
            lastBaseUpdate: e.lastBaseUpdate,
            shared: e.shared,
            callbacks: null
        })
    }
    function Sn(e) {
        return {
            lane: e,
            tag: 0,
            payload: null,
            callback: null,
            next: null
        }
    }
    function En(e, t, n) {
        var l = e.updateQueue;
        if (l === null)
            return null;
        if (l = l.shared,
        (Se & 2) !== 0) {
            var i = l.pending;
            return i === null ? t.next = t : (t.next = i.next,
            i.next = t),
            l.pending = t,
            t = Si(e),
            Qc(e, null, n),
            t
        }
        return xi(e, l, t, n),
        Si(e)
    }
    function ha(e, t, n) {
        if (t = t.updateQueue,
        t !== null && (t = t.shared,
        (n & 4194048) !== 0)) {
            var l = t.lanes;
            l &= e.pendingLanes,
            n |= l,
            t.lanes = n,
            Wo(e, n)
        }
    }
    function jr(e, t) {
        var n = e.updateQueue
          , l = e.alternate;
        if (l !== null && (l = l.updateQueue,
        n === l)) {
            var i = null
              , s = null;
            if (n = n.firstBaseUpdate,
            n !== null) {
                do {
                    var h = {
                        lane: n.lane,
                        tag: n.tag,
                        payload: n.payload,
                        callback: null,
                        next: null
                    };
                    s === null ? i = s = h : s = s.next = h,
                    n = n.next
                } while (n !== null);
                s === null ? i = s = t : s = s.next = t
            } else
                i = s = t;
            n = {
                baseState: l.baseState,
                firstBaseUpdate: i,
                lastBaseUpdate: s,
                shared: l.shared,
                callbacks: l.callbacks
            },
            e.updateQueue = n;
            return
        }
        e = n.lastBaseUpdate,
        e === null ? n.firstBaseUpdate = t : e.next = t,
        n.lastBaseUpdate = t
    }
    var Ur = !1;
    function ma() {
        if (Ur) {
            var e = El;
            if (e !== null)
                throw e
        }
    }
    function ga(e, t, n, l) {
        Ur = !1;
        var i = e.updateQueue;
        xn = !1;
        var s = i.firstBaseUpdate
          , h = i.lastBaseUpdate
          , y = i.shared.pending;
        if (y !== null) {
            i.shared.pending = null;
            var _ = y
              , M = _.next;
            _.next = null,
            h === null ? s = M : h.next = M,
            h = _;
            var H = e.alternate;
            H !== null && (H = H.updateQueue,
            y = H.lastBaseUpdate,
            y !== h && (y === null ? H.firstBaseUpdate = M : y.next = M,
            H.lastBaseUpdate = _))
        }
        if (s !== null) {
            var Y = i.baseState;
            h = 0,
            H = M = _ = null,
            y = s;
            do {
                var z = y.lane & -536870913
                  , D = z !== y.lane;
                if (D ? (me & z) === z : (l & z) === z) {
                    z !== 0 && z === Sl && (Ur = !0),
                    H !== null && (H = H.next = {
                        lane: 0,
                        tag: y.tag,
                        payload: y.payload,
                        callback: null,
                        next: null
                    });
                    e: {
                        var F = e
                          , ne = y;
                        z = t;
                        var Ne = n;
                        switch (ne.tag) {
                        case 1:
                            if (F = ne.payload,
                            typeof F == "function") {
                                Y = F.call(Ne, Y, z);
                                break e
                            }
                            Y = F;
                            break e;
                        case 3:
                            F.flags = F.flags & -65537 | 128;
                        case 0:
                            if (F = ne.payload,
                            z = typeof F == "function" ? F.call(Ne, Y, z) : F,
                            z == null)
                                break e;
                            Y = v({}, Y, z);
                            break e;
                        case 2:
                            xn = !0
                        }
                    }
                    z = y.callback,
                    z !== null && (e.flags |= 64,
                    D && (e.flags |= 8192),
                    D = i.callbacks,
                    D === null ? i.callbacks = [z] : D.push(z))
                } else
                    D = {
                        lane: z,
                        tag: y.tag,
                        payload: y.payload,
                        callback: y.callback,
                        next: null
                    },
                    H === null ? (M = H = D,
                    _ = Y) : H = H.next = D,
                    h |= z;
                if (y = y.next,
                y === null) {
                    if (y = i.shared.pending,
                    y === null)
                        break;
                    D = y,
                    y = D.next,
                    D.next = null,
                    i.lastBaseUpdate = D,
                    i.shared.pending = null
                }
            } while (!0);
            H === null && (_ = Y),
            i.baseState = _,
            i.firstBaseUpdate = M,
            i.lastBaseUpdate = H,
            s === null && (i.shared.lanes = 0),
            Tn |= h,
            e.lanes = h,
            e.memoizedState = Y
        }
    }
    function sf(e, t) {
        if (typeof e != "function")
            throw Error(o(191, e));
        e.call(t)
    }
    function of(e, t) {
        var n = e.callbacks;
        if (n !== null)
            for (e.callbacks = null,
            e = 0; e < n.length; e++)
                sf(n[e], t)
    }
    var Cl = C(null)
      , Mi = C(0);
    function cf(e, t) {
        e = un,
        Z(Mi, e),
        Z(Cl, t),
        un = e | t.baseLanes
    }
    function Hr() {
        Z(Mi, un),
        Z(Cl, Cl.current)
    }
    function Br() {
        un = Mi.current,
        q(Cl),
        q(Mi)
    }
    var pt = C(null)
      , At = null;
    function _n(e) {
        var t = e.alternate;
        Z(Be, Be.current & 1),
        Z(pt, e),
        At === null && (t === null || Cl.current !== null || t.memoizedState !== null) && (At = e)
    }
    function qr(e) {
        Z(Be, Be.current),
        Z(pt, e),
        At === null && (At = e)
    }
    function ff(e) {
        e.tag === 22 ? (Z(Be, Be.current),
        Z(pt, e),
        At === null && (At = e)) : wn()
    }
    function wn() {
        Z(Be, Be.current),
        Z(pt, pt.current)
    }
    function yt(e) {
        q(pt),
        At === e && (At = null),
        q(Be)
    }
    var Be = C(0);
    function zi(e) {
        for (var t = e; t !== null; ) {
            if (t.tag === 13) {
                var n = t.memoizedState;
                if (n !== null && (n = n.dehydrated,
                n === null || ks(n) || Zs(n)))
                    return t
            } else if (t.tag === 19 && (t.memoizedProps.revealOrder === "forwards" || t.memoizedProps.revealOrder === "backwards" || t.memoizedProps.revealOrder === "unstable_legacy-backwards" || t.memoizedProps.revealOrder === "together")) {
                if ((t.flags & 128) !== 0)
                    return t
            } else if (t.child !== null) {
                t.child.return = t,
                t = t.child;
                continue
            }
            if (t === e)
                break;
            for (; t.sibling === null; ) {
                if (t.return === null || t.return === e)
                    return null;
                t = t.return
            }
            t.sibling.return = t.return,
            t = t.sibling
        }
        return null
    }
    var Wt = 0
      , re = null
      , Ae = null
      , Ye = null
      , Li = !1
      , Ol = !1
      , Pn = !1
      , Di = 0
      , pa = 0
      , Tl = null
      , ay = 0;
    function je() {
        throw Error(o(321))
    }
    function Gr(e, t) {
        if (t === null)
            return !1;
        for (var n = 0; n < t.length && n < e.length; n++)
            if (!mt(e[n], t[n]))
                return !1;
        return !0
    }
    function Yr(e, t, n, l, i, s) {
        return Wt = s,
        re = t,
        t.memoizedState = null,
        t.updateQueue = null,
        t.lanes = 0,
        j.H = e === null || e.memoizedState === null ? Jf : ns,
        Pn = !1,
        s = n(l, i),
        Pn = !1,
        Ol && (s = hf(t, n, l, i)),
        df(e),
        s
    }
    function df(e) {
        j.H = ba;
        var t = Ae !== null && Ae.next !== null;
        if (Wt = 0,
        Ye = Ae = re = null,
        Li = !1,
        pa = 0,
        Tl = null,
        t)
            throw Error(o(300));
        e === null || Ve || (e = e.dependencies,
        e !== null && wi(e) && (Ve = !0))
    }
    function hf(e, t, n, l) {
        re = e;
        var i = 0;
        do {
            if (Ol && (Tl = null),
            pa = 0,
            Ol = !1,
            25 <= i)
                throw Error(o(301));
            if (i += 1,
            Ye = Ae = null,
            e.updateQueue != null) {
                var s = e.updateQueue;
                s.lastEffect = null,
                s.events = null,
                s.stores = null,
                s.memoCache != null && (s.memoCache.index = 0)
            }
            j.H = $f,
            s = t(n, l)
        } while (Ol);
        return s
    }
    function iy() {
        var e = j.H
          , t = e.useState()[0];
        return t = typeof t.then == "function" ? ya(t) : t,
        e = e.useState()[0],
        (Ae !== null ? Ae.memoizedState : null) !== e && (re.flags |= 1024),
        t
    }
    function Vr() {
        var e = Di !== 0;
        return Di = 0,
        e
    }
    function Qr(e, t, n) {
        t.updateQueue = e.updateQueue,
        t.flags &= -2053,
        e.lanes &= ~n
    }
    function Xr(e) {
        if (Li) {
            for (e = e.memoizedState; e !== null; ) {
                var t = e.queue;
                t !== null && (t.pending = null),
                e = e.next
            }
            Li = !1
        }
        Wt = 0,
        Ye = Ae = re = null,
        Ol = !1,
        pa = Di = 0,
        Tl = null
    }
    function lt() {
        var e = {
            memoizedState: null,
            baseState: null,
            baseQueue: null,
            queue: null,
            next: null
        };
        return Ye === null ? re.memoizedState = Ye = e : Ye = Ye.next = e,
        Ye
    }
    function qe() {
        if (Ae === null) {
            var e = re.alternate;
            e = e !== null ? e.memoizedState : null
        } else
            e = Ae.next;
        var t = Ye === null ? re.memoizedState : Ye.next;
        if (t !== null)
            Ye = t,
            Ae = e;
        else {
            if (e === null)
                throw re.alternate === null ? Error(o(467)) : Error(o(310));
            Ae = e,
            e = {
                memoizedState: Ae.memoizedState,
                baseState: Ae.baseState,
                baseQueue: Ae.baseQueue,
                queue: Ae.queue,
                next: null
            },
            Ye === null ? re.memoizedState = Ye = e : Ye = Ye.next = e
        }
        return Ye
    }
    function ji() {
        return {
            lastEffect: null,
            events: null,
            stores: null,
            memoCache: null
        }
    }
    function ya(e) {
        var t = pa;
        return pa += 1,
        Tl === null && (Tl = []),
        e = nf(Tl, e, t),
        t = re,
        (Ye === null ? t.memoizedState : Ye.next) === null && (t = t.alternate,
        j.H = t === null || t.memoizedState === null ? Jf : ns),
        e
    }
    function Ui(e) {
        if (e !== null && typeof e == "object") {
            if (typeof e.then == "function")
                return ya(e);
            if (e.$$typeof === V)
                return We(e)
        }
        throw Error(o(438, String(e)))
    }
    function kr(e) {
        var t = null
          , n = re.updateQueue;
        if (n !== null && (t = n.memoCache),
        t == null) {
            var l = re.alternate;
            l !== null && (l = l.updateQueue,
            l !== null && (l = l.memoCache,
            l != null && (t = {
                data: l.data.map(function(i) {
                    return i.slice()
                }),
                index: 0
            })))
        }
        if (t == null && (t = {
            data: [],
            index: 0
        }),
        n === null && (n = ji(),
        re.updateQueue = n),
        n.memoCache = t,
        n = t.data[t.index],
        n === void 0)
            for (n = t.data[t.index] = Array(e),
            l = 0; l < e; l++)
                n[l] = Q;
        return t.index++,
        n
    }
    function It(e, t) {
        return typeof t == "function" ? t(e) : t
    }
    function Hi(e) {
        var t = qe();
        return Zr(t, Ae, e)
    }
    function Zr(e, t, n) {
        var l = e.queue;
        if (l === null)
            throw Error(o(311));
        l.lastRenderedReducer = n;
        var i = e.baseQueue
          , s = l.pending;
        if (s !== null) {
            if (i !== null) {
                var h = i.next;
                i.next = s.next,
                s.next = h
            }
            t.baseQueue = i = s,
            l.pending = null
        }
        if (s = e.baseState,
        i === null)
            e.memoizedState = s;
        else {
            t = i.next;
            var y = h = null
              , _ = null
              , M = t
              , H = !1;
            do {
                var Y = M.lane & -536870913;
                if (Y !== M.lane ? (me & Y) === Y : (Wt & Y) === Y) {
                    var z = M.revertLane;
                    if (z === 0)
                        _ !== null && (_ = _.next = {
                            lane: 0,
                            revertLane: 0,
                            gesture: null,
                            action: M.action,
                            hasEagerState: M.hasEagerState,
                            eagerState: M.eagerState,
                            next: null
                        }),
                        Y === Sl && (H = !0);
                    else if ((Wt & z) === z) {
                        M = M.next,
                        z === Sl && (H = !0);
                        continue
                    } else
                        Y = {
                            lane: 0,
                            revertLane: M.revertLane,
                            gesture: null,
                            action: M.action,
                            hasEagerState: M.hasEagerState,
                            eagerState: M.eagerState,
                            next: null
                        },
                        _ === null ? (y = _ = Y,
                        h = s) : _ = _.next = Y,
                        re.lanes |= z,
                        Tn |= z;
                    Y = M.action,
                    Pn && n(s, Y),
                    s = M.hasEagerState ? M.eagerState : n(s, Y)
                } else
                    z = {
                        lane: Y,
                        revertLane: M.revertLane,
                        gesture: M.gesture,
                        action: M.action,
                        hasEagerState: M.hasEagerState,
                        eagerState: M.eagerState,
                        next: null
                    },
                    _ === null ? (y = _ = z,
                    h = s) : _ = _.next = z,
                    re.lanes |= Y,
                    Tn |= Y;
                M = M.next
            } while (M !== null && M !== t);
            if (_ === null ? h = s : _.next = y,
            !mt(s, e.memoizedState) && (Ve = !0,
            H && (n = El,
            n !== null)))
                throw n;
            e.memoizedState = s,
            e.baseState = h,
            e.baseQueue = _,
            l.lastRenderedState = s
        }
        return i === null && (l.lanes = 0),
        [e.memoizedState, l.dispatch]
    }
    function Kr(e) {
        var t = qe()
          , n = t.queue;
        if (n === null)
            throw Error(o(311));
        n.lastRenderedReducer = e;
        var l = n.dispatch
          , i = n.pending
          , s = t.memoizedState;
        if (i !== null) {
            n.pending = null;
            var h = i = i.next;
            do
                s = e(s, h.action),
                h = h.next;
            while (h !== i);
            mt(s, t.memoizedState) || (Ve = !0),
            t.memoizedState = s,
            t.baseQueue === null && (t.baseState = s),
            n.lastRenderedState = s
        }
        return [s, l]
    }
    function mf(e, t, n) {
        var l = re
          , i = qe()
          , s = ye;
        if (s) {
            if (n === void 0)
                throw Error(o(407));
            n = n()
        } else
            n = t();
        var h = !mt((Ae || i).memoizedState, n);
        if (h && (i.memoizedState = n,
        Ve = !0),
        i = i.queue,
        Fr(yf.bind(null, l, i, e), [e]),
        i.getSnapshot !== t || h || Ye !== null && Ye.memoizedState.tag & 1) {
            if (l.flags |= 2048,
            Al(9, {
                destroy: void 0
            }, pf.bind(null, l, i, n, t), null),
            Me === null)
                throw Error(o(349));
            s || (Wt & 127) !== 0 || gf(l, t, n)
        }
        return n
    }
    function gf(e, t, n) {
        e.flags |= 16384,
        e = {
            getSnapshot: t,
            value: n
        },
        t = re.updateQueue,
        t === null ? (t = ji(),
        re.updateQueue = t,
        t.stores = [e]) : (n = t.stores,
        n === null ? t.stores = [e] : n.push(e))
    }
    function pf(e, t, n, l) {
        t.value = n,
        t.getSnapshot = l,
        vf(t) && bf(e)
    }
    function yf(e, t, n) {
        return n(function() {
            vf(t) && bf(e)
        })
    }
    function vf(e) {
        var t = e.getSnapshot;
        e = e.value;
        try {
            var n = t();
            return !mt(e, n)
        } catch {
            return !0
        }
    }
    function bf(e) {
        var t = Xn(e, 2);
        t !== null && ct(t, e, 2)
    }
    function Jr(e) {
        var t = lt();
        if (typeof e == "function") {
            var n = e;
            if (e = n(),
            Pn) {
                hn(!0);
                try {
                    n()
                } finally {
                    hn(!1)
                }
            }
        }
        return t.memoizedState = t.baseState = e,
        t.queue = {
            pending: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: It,
            lastRenderedState: e
        },
        t
    }
    function xf(e, t, n, l) {
        return e.baseState = n,
        Zr(e, Ae, typeof l == "function" ? l : It)
    }
    function uy(e, t, n, l, i) {
        if (Gi(e))
            throw Error(o(485));
        if (e = t.action,
        e !== null) {
            var s = {
                payload: i,
                action: e,
                next: null,
                isTransition: !0,
                status: "pending",
                value: null,
                reason: null,
                listeners: [],
                then: function(h) {
                    s.listeners.push(h)
                }
            };
            j.T !== null ? n(!0) : s.isTransition = !1,
            l(s),
            n = t.pending,
            n === null ? (s.next = t.pending = s,
            Sf(t, s)) : (s.next = n.next,
            t.pending = n.next = s)
        }
    }
    function Sf(e, t) {
        var n = t.action
          , l = t.payload
          , i = e.state;
        if (t.isTransition) {
            var s = j.T
              , h = {};
            j.T = h;
            try {
                var y = n(i, l)
                  , _ = j.S;
                _ !== null && _(h, y),
                Ef(e, t, y)
            } catch (M) {
                $r(e, t, M)
            } finally {
                s !== null && h.types !== null && (s.types = h.types),
                j.T = s
            }
        } else
            try {
                s = n(i, l),
                Ef(e, t, s)
            } catch (M) {
                $r(e, t, M)
            }
    }
    function Ef(e, t, n) {
        n !== null && typeof n == "object" && typeof n.then == "function" ? n.then(function(l) {
            _f(e, t, l)
        }, function(l) {
            return $r(e, t, l)
        }) : _f(e, t, n)
    }
    function _f(e, t, n) {
        t.status = "fulfilled",
        t.value = n,
        wf(t),
        e.state = n,
        t = e.pending,
        t !== null && (n = t.next,
        n === t ? e.pending = null : (n = n.next,
        t.next = n,
        Sf(e, n)))
    }
    function $r(e, t, n) {
        var l = e.pending;
        if (e.pending = null,
        l !== null) {
            l = l.next;
            do
                t.status = "rejected",
                t.reason = n,
                wf(t),
                t = t.next;
            while (t !== l)
        }
        e.action = null
    }
    function wf(e) {
        e = e.listeners;
        for (var t = 0; t < e.length; t++)
            (0,
            e[t])()
    }
    function Cf(e, t) {
        return t
    }
    function Of(e, t) {
        if (ye) {
            var n = Me.formState;
            if (n !== null) {
                e: {
                    var l = re;
                    if (ye) {
                        if (ze) {
                            t: {
                                for (var i = ze, s = Tt; i.nodeType !== 8; ) {
                                    if (!s) {
                                        i = null;
                                        break t
                                    }
                                    if (i = Rt(i.nextSibling),
                                    i === null) {
                                        i = null;
                                        break t
                                    }
                                }
                                s = i.data,
                                i = s === "F!" || s === "F" ? i : null
                            }
                            if (i) {
                                ze = Rt(i.nextSibling),
                                l = i.data === "F!";
                                break e
                            }
                        }
                        vn(l)
                    }
                    l = !1
                }
                l && (t = n[0])
            }
        }
        return n = lt(),
        n.memoizedState = n.baseState = t,
        l = {
            pending: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: Cf,
            lastRenderedState: t
        },
        n.queue = l,
        n = kf.bind(null, re, l),
        l.dispatch = n,
        l = Jr(!1),
        s = ts.bind(null, re, !1, l.queue),
        l = lt(),
        i = {
            state: t,
            dispatch: null,
            action: e,
            pending: null
        },
        l.queue = i,
        n = uy.bind(null, re, i, s, n),
        i.dispatch = n,
        l.memoizedState = e,
        [t, n, !1]
    }
    function Tf(e) {
        var t = qe();
        return Af(t, Ae, e)
    }
    function Af(e, t, n) {
        if (t = Zr(e, t, Cf)[0],
        e = Hi(It)[0],
        typeof t == "object" && t !== null && typeof t.then == "function")
            try {
                var l = ya(t)
            } catch (h) {
                throw h === _l ? Ti : h
            }
        else
            l = t;
        t = qe();
        var i = t.queue
          , s = i.dispatch;
        return n !== t.memoizedState && (re.flags |= 2048,
        Al(9, {
            destroy: void 0
        }, ry.bind(null, i, n), null)),
        [l, s, e]
    }
    function ry(e, t) {
        e.action = t
    }
    function Rf(e) {
        var t = qe()
          , n = Ae;
        if (n !== null)
            return Af(t, n, e);
        qe(),
        t = t.memoizedState,
        n = qe();
        var l = n.queue.dispatch;
        return n.memoizedState = e,
        [t, l, !1]
    }
    function Al(e, t, n, l) {
        return e = {
            tag: e,
            create: n,
            deps: l,
            inst: t,
            next: null
        },
        t = re.updateQueue,
        t === null && (t = ji(),
        re.updateQueue = t),
        n = t.lastEffect,
        n === null ? t.lastEffect = e.next = e : (l = n.next,
        n.next = e,
        e.next = l,
        t.lastEffect = e),
        e
    }
    function Nf() {
        return qe().memoizedState
    }
    function Bi(e, t, n, l) {
        var i = lt();
        re.flags |= e,
        i.memoizedState = Al(1 | t, {
            destroy: void 0
        }, n, l === void 0 ? null : l)
    }
    function qi(e, t, n, l) {
        var i = qe();
        l = l === void 0 ? null : l;
        var s = i.memoizedState.inst;
        Ae !== null && l !== null && Gr(l, Ae.memoizedState.deps) ? i.memoizedState = Al(t, s, n, l) : (re.flags |= e,
        i.memoizedState = Al(1 | t, s, n, l))
    }
    function Mf(e, t) {
        Bi(8390656, 8, e, t)
    }
    function Fr(e, t) {
        qi(2048, 8, e, t)
    }
    function sy(e) {
        re.flags |= 4;
        var t = re.updateQueue;
        if (t === null)
            t = ji(),
            re.updateQueue = t,
            t.events = [e];
        else {
            var n = t.events;
            n === null ? t.events = [e] : n.push(e)
        }
    }
    function zf(e) {
        var t = qe().memoizedState;
        return sy({
            ref: t,
            nextImpl: e
        }),
        function() {
            if ((Se & 2) !== 0)
                throw Error(o(440));
            return t.impl.apply(void 0, arguments)
        }
    }
    function Lf(e, t) {
        return qi(4, 2, e, t)
    }
    function Df(e, t) {
        return qi(4, 4, e, t)
    }
    function jf(e, t) {
        if (typeof t == "function") {
            e = e();
            var n = t(e);
            return function() {
                typeof n == "function" ? n() : t(null)
            }
        }
        if (t != null)
            return e = e(),
            t.current = e,
            function() {
                t.current = null
            }
    }
    function Uf(e, t, n) {
        n = n != null ? n.concat([e]) : null,
        qi(4, 4, jf.bind(null, t, e), n)
    }
    function Wr() {}
    function Hf(e, t) {
        var n = qe();
        t = t === void 0 ? null : t;
        var l = n.memoizedState;
        return t !== null && Gr(t, l[1]) ? l[0] : (n.memoizedState = [e, t],
        e)
    }
    function Bf(e, t) {
        var n = qe();
        t = t === void 0 ? null : t;
        var l = n.memoizedState;
        if (t !== null && Gr(t, l[1]))
            return l[0];
        if (l = e(),
        Pn) {
            hn(!0);
            try {
                e()
            } finally {
                hn(!1)
            }
        }
        return n.memoizedState = [l, t],
        l
    }
    function Ir(e, t, n) {
        return n === void 0 || (Wt & 1073741824) !== 0 && (me & 261930) === 0 ? e.memoizedState = t : (e.memoizedState = n,
        e = qd(),
        re.lanes |= e,
        Tn |= e,
        n)
    }
    function qf(e, t, n, l) {
        return mt(n, t) ? n : Cl.current !== null ? (e = Ir(e, n, l),
        mt(e, t) || (Ve = !0),
        e) : (Wt & 42) === 0 || (Wt & 1073741824) !== 0 && (me & 261930) === 0 ? (Ve = !0,
        e.memoizedState = n) : (e = qd(),
        re.lanes |= e,
        Tn |= e,
        t)
    }
    function Gf(e, t, n, l, i) {
        var s = X.p;
        X.p = s !== 0 && 8 > s ? s : 8;
        var h = j.T
          , y = {};
        j.T = y,
        ts(e, !1, t, n);
        try {
            var _ = i()
              , M = j.S;
            if (M !== null && M(y, _),
            _ !== null && typeof _ == "object" && typeof _.then == "function") {
                var H = ly(_, l);
                va(e, t, H, xt(e))
            } else
                va(e, t, l, xt(e))
        } catch (Y) {
            va(e, t, {
                then: function() {},
                status: "rejected",
                reason: Y
            }, xt())
        } finally {
            X.p = s,
            h !== null && y.types !== null && (h.types = y.types),
            j.T = h
        }
    }
    function oy() {}
    function Pr(e, t, n, l) {
        if (e.tag !== 5)
            throw Error(o(476));
        var i = Yf(e).queue;
        Gf(e, i, t, te, n === null ? oy : function() {
            return Vf(e),
            n(l)
        }
        )
    }
    function Yf(e) {
        var t = e.memoizedState;
        if (t !== null)
            return t;
        t = {
            memoizedState: te,
            baseState: te,
            baseQueue: null,
            queue: {
                pending: null,
                lanes: 0,
                dispatch: null,
                lastRenderedReducer: It,
                lastRenderedState: te
            },
            next: null
        };
        var n = {};
        return t.next = {
            memoizedState: n,
            baseState: n,
            baseQueue: null,
            queue: {
                pending: null,
                lanes: 0,
                dispatch: null,
                lastRenderedReducer: It,
                lastRenderedState: n
            },
            next: null
        },
        e.memoizedState = t,
        e = e.alternate,
        e !== null && (e.memoizedState = t),
        t
    }
    function Vf(e) {
        var t = Yf(e);
        t.next === null && (t = e.alternate.memoizedState),
        va(e, t.next.queue, {}, xt())
    }
    function es() {
        return We(ja)
    }
    function Qf() {
        return qe().memoizedState
    }
    function Xf() {
        return qe().memoizedState
    }
    function cy(e) {
        for (var t = e.return; t !== null; ) {
            switch (t.tag) {
            case 24:
            case 3:
                var n = xt();
                e = Sn(n);
                var l = En(t, e, n);
                l !== null && (ct(l, t, n),
                ha(l, t, n)),
                t = {
                    cache: Rr()
                },
                e.payload = t;
                return
            }
            t = t.return
        }
    }
    function fy(e, t, n) {
        var l = xt();
        n = {
            lane: l,
            revertLane: 0,
            gesture: null,
            action: n,
            hasEagerState: !1,
            eagerState: null,
            next: null
        },
        Gi(e) ? Zf(t, n) : (n = vr(e, t, n, l),
        n !== null && (ct(n, e, l),
        Kf(n, t, l)))
    }
    function kf(e, t, n) {
        var l = xt();
        va(e, t, n, l)
    }
    function va(e, t, n, l) {
        var i = {
            lane: l,
            revertLane: 0,
            gesture: null,
            action: n,
            hasEagerState: !1,
            eagerState: null,
            next: null
        };
        if (Gi(e))
            Zf(t, i);
        else {
            var s = e.alternate;
            if (e.lanes === 0 && (s === null || s.lanes === 0) && (s = t.lastRenderedReducer,
            s !== null))
                try {
                    var h = t.lastRenderedState
                      , y = s(h, n);
                    if (i.hasEagerState = !0,
                    i.eagerState = y,
                    mt(y, h))
                        return xi(e, t, i, 0),
                        Me === null && bi(),
                        !1
                } catch {}
            if (n = vr(e, t, i, l),
            n !== null)
                return ct(n, e, l),
                Kf(n, t, l),
                !0
        }
        return !1
    }
    function ts(e, t, n, l) {
        if (l = {
            lane: 2,
            revertLane: Ls(),
            gesture: null,
            action: l,
            hasEagerState: !1,
            eagerState: null,
            next: null
        },
        Gi(e)) {
            if (t)
                throw Error(o(479))
        } else
            t = vr(e, n, l, 2),
            t !== null && ct(t, e, 2)
    }
    function Gi(e) {
        var t = e.alternate;
        return e === re || t !== null && t === re
    }
    function Zf(e, t) {
        Ol = Li = !0;
        var n = e.pending;
        n === null ? t.next = t : (t.next = n.next,
        n.next = t),
        e.pending = t
    }
    function Kf(e, t, n) {
        if ((n & 4194048) !== 0) {
            var l = t.lanes;
            l &= e.pendingLanes,
            n |= l,
            t.lanes = n,
            Wo(e, n)
        }
    }
    var ba = {
        readContext: We,
        use: Ui,
        useCallback: je,
        useContext: je,
        useEffect: je,
        useImperativeHandle: je,
        useLayoutEffect: je,
        useInsertionEffect: je,
        useMemo: je,
        useReducer: je,
        useRef: je,
        useState: je,
        useDebugValue: je,
        useDeferredValue: je,
        useTransition: je,
        useSyncExternalStore: je,
        useId: je,
        useHostTransitionStatus: je,
        useFormState: je,
        useActionState: je,
        useOptimistic: je,
        useMemoCache: je,
        useCacheRefresh: je
    };
    ba.useEffectEvent = je;
    var Jf = {
        readContext: We,
        use: Ui,
        useCallback: function(e, t) {
            return lt().memoizedState = [e, t === void 0 ? null : t],
            e
        },
        useContext: We,
        useEffect: Mf,
        useImperativeHandle: function(e, t, n) {
            n = n != null ? n.concat([e]) : null,
            Bi(4194308, 4, jf.bind(null, t, e), n)
        },
        useLayoutEffect: function(e, t) {
            return Bi(4194308, 4, e, t)
        },
        useInsertionEffect: function(e, t) {
            Bi(4, 2, e, t)
        },
        useMemo: function(e, t) {
            var n = lt();
            t = t === void 0 ? null : t;
            var l = e();
            if (Pn) {
                hn(!0);
                try {
                    e()
                } finally {
                    hn(!1)
                }
            }
            return n.memoizedState = [l, t],
            l
        },
        useReducer: function(e, t, n) {
            var l = lt();
            if (n !== void 0) {
                var i = n(t);
                if (Pn) {
                    hn(!0);
                    try {
                        n(t)
                    } finally {
                        hn(!1)
                    }
                }
            } else
                i = t;
            return l.memoizedState = l.baseState = i,
            e = {
                pending: null,
                lanes: 0,
                dispatch: null,
                lastRenderedReducer: e,
                lastRenderedState: i
            },
            l.queue = e,
            e = e.dispatch = fy.bind(null, re, e),
            [l.memoizedState, e]
        },
        useRef: function(e) {
            var t = lt();
            return e = {
                current: e
            },
            t.memoizedState = e
        },
        useState: function(e) {
            e = Jr(e);
            var t = e.queue
              , n = kf.bind(null, re, t);
            return t.dispatch = n,
            [e.memoizedState, n]
        },
        useDebugValue: Wr,
        useDeferredValue: function(e, t) {
            var n = lt();
            return Ir(n, e, t)
        },
        useTransition: function() {
            var e = Jr(!1);
            return e = Gf.bind(null, re, e.queue, !0, !1),
            lt().memoizedState = e,
            [!1, e]
        },
        useSyncExternalStore: function(e, t, n) {
            var l = re
              , i = lt();
            if (ye) {
                if (n === void 0)
                    throw Error(o(407));
                n = n()
            } else {
                if (n = t(),
                Me === null)
                    throw Error(o(349));
                (me & 127) !== 0 || gf(l, t, n)
            }
            i.memoizedState = n;
            var s = {
                value: n,
                getSnapshot: t
            };
            return i.queue = s,
            Mf(yf.bind(null, l, s, e), [e]),
            l.flags |= 2048,
            Al(9, {
                destroy: void 0
            }, pf.bind(null, l, s, n, t), null),
            n
        },
        useId: function() {
            var e = lt()
              , t = Me.identifierPrefix;
            if (ye) {
                var n = Bt
                  , l = Ht;
                n = (l & ~(1 << 32 - ht(l) - 1)).toString(32) + n,
                t = "_" + t + "R_" + n,
                n = Di++,
                0 < n && (t += "H" + n.toString(32)),
                t += "_"
            } else
                n = ay++,
                t = "_" + t + "r_" + n.toString(32) + "_";
            return e.memoizedState = t
        },
        useHostTransitionStatus: es,
        useFormState: Of,
        useActionState: Of,
        useOptimistic: function(e) {
            var t = lt();
            t.memoizedState = t.baseState = e;
            var n = {
                pending: null,
                lanes: 0,
                dispatch: null,
                lastRenderedReducer: null,
                lastRenderedState: null
            };
            return t.queue = n,
            t = ts.bind(null, re, !0, n),
            n.dispatch = t,
            [e, t]
        },
        useMemoCache: kr,
        useCacheRefresh: function() {
            return lt().memoizedState = cy.bind(null, re)
        },
        useEffectEvent: function(e) {
            var t = lt()
              , n = {
                impl: e
            };
            return t.memoizedState = n,
            function() {
                if ((Se & 2) !== 0)
                    throw Error(o(440));
                return n.impl.apply(void 0, arguments)
            }
        }
    }
      , ns = {
        readContext: We,
        use: Ui,
        useCallback: Hf,
        useContext: We,
        useEffect: Fr,
        useImperativeHandle: Uf,
        useInsertionEffect: Lf,
        useLayoutEffect: Df,
        useMemo: Bf,
        useReducer: Hi,
        useRef: Nf,
        useState: function() {
            return Hi(It)
        },
        useDebugValue: Wr,
        useDeferredValue: function(e, t) {
            var n = qe();
            return qf(n, Ae.memoizedState, e, t)
        },
        useTransition: function() {
            var e = Hi(It)[0]
              , t = qe().memoizedState;
            return [typeof e == "boolean" ? e : ya(e), t]
        },
        useSyncExternalStore: mf,
        useId: Qf,
        useHostTransitionStatus: es,
        useFormState: Tf,
        useActionState: Tf,
        useOptimistic: function(e, t) {
            var n = qe();
            return xf(n, Ae, e, t)
        },
        useMemoCache: kr,
        useCacheRefresh: Xf
    };
    ns.useEffectEvent = zf;
    var $f = {
        readContext: We,
        use: Ui,
        useCallback: Hf,
        useContext: We,
        useEffect: Fr,
        useImperativeHandle: Uf,
        useInsertionEffect: Lf,
        useLayoutEffect: Df,
        useMemo: Bf,
        useReducer: Kr,
        useRef: Nf,
        useState: function() {
            return Kr(It)
        },
        useDebugValue: Wr,
        useDeferredValue: function(e, t) {
            var n = qe();
            return Ae === null ? Ir(n, e, t) : qf(n, Ae.memoizedState, e, t)
        },
        useTransition: function() {
            var e = Kr(It)[0]
              , t = qe().memoizedState;
            return [typeof e == "boolean" ? e : ya(e), t]
        },
        useSyncExternalStore: mf,
        useId: Qf,
        useHostTransitionStatus: es,
        useFormState: Rf,
        useActionState: Rf,
        useOptimistic: function(e, t) {
            var n = qe();
            return Ae !== null ? xf(n, Ae, e, t) : (n.baseState = e,
            [e, n.queue.dispatch])
        },
        useMemoCache: kr,
        useCacheRefresh: Xf
    };
    $f.useEffectEvent = zf;
    function ls(e, t, n, l) {
        t = e.memoizedState,
        n = n(l, t),
        n = n == null ? t : v({}, t, n),
        e.memoizedState = n,
        e.lanes === 0 && (e.updateQueue.baseState = n)
    }
    var as = {
        enqueueSetState: function(e, t, n) {
            e = e._reactInternals;
            var l = xt()
              , i = Sn(l);
            i.payload = t,
            n != null && (i.callback = n),
            t = En(e, i, l),
            t !== null && (ct(t, e, l),
            ha(t, e, l))
        },
        enqueueReplaceState: function(e, t, n) {
            e = e._reactInternals;
            var l = xt()
              , i = Sn(l);
            i.tag = 1,
            i.payload = t,
            n != null && (i.callback = n),
            t = En(e, i, l),
            t !== null && (ct(t, e, l),
            ha(t, e, l))
        },
        enqueueForceUpdate: function(e, t) {
            e = e._reactInternals;
            var n = xt()
              , l = Sn(n);
            l.tag = 2,
            t != null && (l.callback = t),
            t = En(e, l, n),
            t !== null && (ct(t, e, n),
            ha(t, e, n))
        }
    };
    function Ff(e, t, n, l, i, s, h) {
        return e = e.stateNode,
        typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(l, s, h) : t.prototype && t.prototype.isPureReactComponent ? !ia(n, l) || !ia(i, s) : !0
    }
    function Wf(e, t, n, l) {
        e = t.state,
        typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, l),
        typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, l),
        t.state !== e && as.enqueueReplaceState(t, t.state, null)
    }
    function el(e, t) {
        var n = t;
        if ("ref"in t) {
            n = {};
            for (var l in t)
                l !== "ref" && (n[l] = t[l])
        }
        if (e = e.defaultProps) {
            n === t && (n = v({}, n));
            for (var i in e)
                n[i] === void 0 && (n[i] = e[i])
        }
        return n
    }
    function If(e) {
        vi(e)
    }
    function Pf(e) {
        console.error(e)
    }
    function ed(e) {
        vi(e)
    }
    function Yi(e, t) {
        try {
            var n = e.onUncaughtError;
            n(t.value, {
                componentStack: t.stack
            })
        } catch (l) {
            setTimeout(function() {
                throw l
            })
        }
    }
    function td(e, t, n) {
        try {
            var l = e.onCaughtError;
            l(n.value, {
                componentStack: n.stack,
                errorBoundary: t.tag === 1 ? t.stateNode : null
            })
        } catch (i) {
            setTimeout(function() {
                throw i
            })
        }
    }
    function is(e, t, n) {
        return n = Sn(n),
        n.tag = 3,
        n.payload = {
            element: null
        },
        n.callback = function() {
            Yi(e, t)
        }
        ,
        n
    }
    function nd(e) {
        return e = Sn(e),
        e.tag = 3,
        e
    }
    function ld(e, t, n, l) {
        var i = n.type.getDerivedStateFromError;
        if (typeof i == "function") {
            var s = l.value;
            e.payload = function() {
                return i(s)
            }
            ,
            e.callback = function() {
                td(t, n, l)
            }
        }
        var h = n.stateNode;
        h !== null && typeof h.componentDidCatch == "function" && (e.callback = function() {
            td(t, n, l),
            typeof i != "function" && (An === null ? An = new Set([this]) : An.add(this));
            var y = l.stack;
            this.componentDidCatch(l.value, {
                componentStack: y !== null ? y : ""
            })
        }
        )
    }
    function dy(e, t, n, l, i) {
        if (n.flags |= 32768,
        l !== null && typeof l == "object" && typeof l.then == "function") {
            if (t = n.alternate,
            t !== null && xl(t, n, i, !0),
            n = pt.current,
            n !== null) {
                switch (n.tag) {
                case 31:
                case 13:
                    return At === null ? Pi() : n.alternate === null && Ue === 0 && (Ue = 3),
                    n.flags &= -257,
                    n.flags |= 65536,
                    n.lanes = i,
                    l === Ai ? n.flags |= 16384 : (t = n.updateQueue,
                    t === null ? n.updateQueue = new Set([l]) : t.add(l),
                    Ns(e, l, i)),
                    !1;
                case 22:
                    return n.flags |= 65536,
                    l === Ai ? n.flags |= 16384 : (t = n.updateQueue,
                    t === null ? (t = {
                        transitions: null,
                        markerInstances: null,
                        retryQueue: new Set([l])
                    },
                    n.updateQueue = t) : (n = t.retryQueue,
                    n === null ? t.retryQueue = new Set([l]) : n.add(l)),
                    Ns(e, l, i)),
                    !1
                }
                throw Error(o(435, n.tag))
            }
            return Ns(e, l, i),
            Pi(),
            !1
        }
        if (ye)
            return t = pt.current,
            t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256),
            t.flags |= 65536,
            t.lanes = i,
            l !== wr && (e = Error(o(422), {
                cause: l
            }),
            sa(wt(e, n)))) : (l !== wr && (t = Error(o(423), {
                cause: l
            }),
            sa(wt(t, n))),
            e = e.current.alternate,
            e.flags |= 65536,
            i &= -i,
            e.lanes |= i,
            l = wt(l, n),
            i = is(e.stateNode, l, i),
            jr(e, i),
            Ue !== 4 && (Ue = 2)),
            !1;
        var s = Error(o(520), {
            cause: l
        });
        if (s = wt(s, n),
        Ta === null ? Ta = [s] : Ta.push(s),
        Ue !== 4 && (Ue = 2),
        t === null)
            return !0;
        l = wt(l, n),
        n = t;
        do {
            switch (n.tag) {
            case 3:
                return n.flags |= 65536,
                e = i & -i,
                n.lanes |= e,
                e = is(n.stateNode, l, e),
                jr(n, e),
                !1;
            case 1:
                if (t = n.type,
                s = n.stateNode,
                (n.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || s !== null && typeof s.componentDidCatch == "function" && (An === null || !An.has(s))))
                    return n.flags |= 65536,
                    i &= -i,
                    n.lanes |= i,
                    i = nd(i),
                    ld(i, e, n, l),
                    jr(n, i),
                    !1
            }
            n = n.return
        } while (n !== null);
        return !1
    }
    var us = Error(o(461))
      , Ve = !1;
    function Ie(e, t, n, l) {
        t.child = e === null ? rf(t, null, n, l) : In(t, e.child, n, l)
    }
    function ad(e, t, n, l, i) {
        n = n.render;
        var s = t.ref;
        if ("ref"in l) {
            var h = {};
            for (var y in l)
                y !== "ref" && (h[y] = l[y])
        } else
            h = l;
        return Jn(t),
        l = Yr(e, t, n, h, s, i),
        y = Vr(),
        e !== null && !Ve ? (Qr(e, t, i),
        Pt(e, t, i)) : (ye && y && Er(t),
        t.flags |= 1,
        Ie(e, t, l, i),
        t.child)
    }
    function id(e, t, n, l, i) {
        if (e === null) {
            var s = n.type;
            return typeof s == "function" && !br(s) && s.defaultProps === void 0 && n.compare === null ? (t.tag = 15,
            t.type = s,
            ud(e, t, s, l, i)) : (e = Ei(n.type, null, l, t, t.mode, i),
            e.ref = t.ref,
            e.return = t,
            t.child = e)
        }
        if (s = e.child,
        !ms(e, i)) {
            var h = s.memoizedProps;
            if (n = n.compare,
            n = n !== null ? n : ia,
            n(h, l) && e.ref === t.ref)
                return Pt(e, t, i)
        }
        return t.flags |= 1,
        e = Kt(s, l),
        e.ref = t.ref,
        e.return = t,
        t.child = e
    }
    function ud(e, t, n, l, i) {
        if (e !== null) {
            var s = e.memoizedProps;
            if (ia(s, l) && e.ref === t.ref)
                if (Ve = !1,
                t.pendingProps = l = s,
                ms(e, i))
                    (e.flags & 131072) !== 0 && (Ve = !0);
                else
                    return t.lanes = e.lanes,
                    Pt(e, t, i)
        }
        return rs(e, t, n, l, i)
    }
    function rd(e, t, n, l) {
        var i = l.children
          , s = e !== null ? e.memoizedState : null;
        if (e === null && t.stateNode === null && (t.stateNode = {
            _visibility: 1,
            _pendingMarkers: null,
            _retryCache: null,
            _transitions: null
        }),
        l.mode === "hidden") {
            if ((t.flags & 128) !== 0) {
                if (s = s !== null ? s.baseLanes | n : n,
                e !== null) {
                    for (l = t.child = e.child,
                    i = 0; l !== null; )
                        i = i | l.lanes | l.childLanes,
                        l = l.sibling;
                    l = i & ~s
                } else
                    l = 0,
                    t.child = null;
                return sd(e, t, s, n, l)
            }
            if ((n & 536870912) !== 0)
                t.memoizedState = {
                    baseLanes: 0,
                    cachePool: null
                },
                e !== null && Oi(t, s !== null ? s.cachePool : null),
                s !== null ? cf(t, s) : Hr(),
                ff(t);
            else
                return l = t.lanes = 536870912,
                sd(e, t, s !== null ? s.baseLanes | n : n, n, l)
        } else
            s !== null ? (Oi(t, s.cachePool),
            cf(t, s),
            wn(),
            t.memoizedState = null) : (e !== null && Oi(t, null),
            Hr(),
            wn());
        return Ie(e, t, i, n),
        t.child
    }
    function xa(e, t) {
        return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
            _visibility: 1,
            _pendingMarkers: null,
            _retryCache: null,
            _transitions: null
        }),
        t.sibling
    }
    function sd(e, t, n, l, i) {
        var s = Mr();
        return s = s === null ? null : {
            parent: Ge._currentValue,
            pool: s
        },
        t.memoizedState = {
            baseLanes: n,
            cachePool: s
        },
        e !== null && Oi(t, null),
        Hr(),
        ff(t),
        e !== null && xl(e, t, l, !0),
        t.childLanes = i,
        null
    }
    function Vi(e, t) {
        return t = Xi({
            mode: t.mode,
            children: t.children
        }, e.mode),
        t.ref = e.ref,
        e.child = t,
        t.return = e,
        t
    }
    function od(e, t, n) {
        return In(t, e.child, null, n),
        e = Vi(t, t.pendingProps),
        e.flags |= 2,
        yt(t),
        t.memoizedState = null,
        e
    }
    function hy(e, t, n) {
        var l = t.pendingProps
          , i = (t.flags & 128) !== 0;
        if (t.flags &= -129,
        e === null) {
            if (ye) {
                if (l.mode === "hidden")
                    return e = Vi(t, l),
                    t.lanes = 536870912,
                    xa(null, e);
                if (qr(t),
                (e = ze) ? (e = Sh(e, Tt),
                e = e !== null && e.data === "&" ? e : null,
                e !== null && (t.memoizedState = {
                    dehydrated: e,
                    treeContext: pn !== null ? {
                        id: Ht,
                        overflow: Bt
                    } : null,
                    retryLane: 536870912,
                    hydrationErrors: null
                },
                n = kc(e),
                n.return = t,
                t.child = n,
                Fe = t,
                ze = null)) : e = null,
                e === null)
                    throw vn(t);
                return t.lanes = 536870912,
                null
            }
            return Vi(t, l)
        }
        var s = e.memoizedState;
        if (s !== null) {
            var h = s.dehydrated;
            if (qr(t),
            i)
                if (t.flags & 256)
                    t.flags &= -257,
                    t = od(e, t, n);
                else if (t.memoizedState !== null)
                    t.child = e.child,
                    t.flags |= 128,
                    t = null;
                else
                    throw Error(o(558));
            else if (Ve || xl(e, t, n, !1),
            i = (n & e.childLanes) !== 0,
            Ve || i) {
                if (l = Me,
                l !== null && (h = Io(l, n),
                h !== 0 && h !== s.retryLane))
                    throw s.retryLane = h,
                    Xn(e, h),
                    ct(l, e, h),
                    us;
                Pi(),
                t = od(e, t, n)
            } else
                e = s.treeContext,
                ze = Rt(h.nextSibling),
                Fe = t,
                ye = !0,
                yn = null,
                Tt = !1,
                e !== null && Jc(t, e),
                t = Vi(t, l),
                t.flags |= 4096;
            return t
        }
        return e = Kt(e.child, {
            mode: l.mode,
            children: l.children
        }),
        e.ref = t.ref,
        t.child = e,
        e.return = t,
        e
    }
    function Qi(e, t) {
        var n = t.ref;
        if (n === null)
            e !== null && e.ref !== null && (t.flags |= 4194816);
        else {
            if (typeof n != "function" && typeof n != "object")
                throw Error(o(284));
            (e === null || e.ref !== n) && (t.flags |= 4194816)
        }
    }
    function rs(e, t, n, l, i) {
        return Jn(t),
        n = Yr(e, t, n, l, void 0, i),
        l = Vr(),
        e !== null && !Ve ? (Qr(e, t, i),
        Pt(e, t, i)) : (ye && l && Er(t),
        t.flags |= 1,
        Ie(e, t, n, i),
        t.child)
    }
    function cd(e, t, n, l, i, s) {
        return Jn(t),
        t.updateQueue = null,
        n = hf(t, l, n, i),
        df(e),
        l = Vr(),
        e !== null && !Ve ? (Qr(e, t, s),
        Pt(e, t, s)) : (ye && l && Er(t),
        t.flags |= 1,
        Ie(e, t, n, s),
        t.child)
    }
    function fd(e, t, n, l, i) {
        if (Jn(t),
        t.stateNode === null) {
            var s = pl
              , h = n.contextType;
            typeof h == "object" && h !== null && (s = We(h)),
            s = new n(l,s),
            t.memoizedState = s.state !== null && s.state !== void 0 ? s.state : null,
            s.updater = as,
            t.stateNode = s,
            s._reactInternals = t,
            s = t.stateNode,
            s.props = l,
            s.state = t.memoizedState,
            s.refs = {},
            Lr(t),
            h = n.contextType,
            s.context = typeof h == "object" && h !== null ? We(h) : pl,
            s.state = t.memoizedState,
            h = n.getDerivedStateFromProps,
            typeof h == "function" && (ls(t, n, h, l),
            s.state = t.memoizedState),
            typeof n.getDerivedStateFromProps == "function" || typeof s.getSnapshotBeforeUpdate == "function" || typeof s.UNSAFE_componentWillMount != "function" && typeof s.componentWillMount != "function" || (h = s.state,
            typeof s.componentWillMount == "function" && s.componentWillMount(),
            typeof s.UNSAFE_componentWillMount == "function" && s.UNSAFE_componentWillMount(),
            h !== s.state && as.enqueueReplaceState(s, s.state, null),
            ga(t, l, s, i),
            ma(),
            s.state = t.memoizedState),
            typeof s.componentDidMount == "function" && (t.flags |= 4194308),
            l = !0
        } else if (e === null) {
            s = t.stateNode;
            var y = t.memoizedProps
              , _ = el(n, y);
            s.props = _;
            var M = s.context
              , H = n.contextType;
            h = pl,
            typeof H == "object" && H !== null && (h = We(H));
            var Y = n.getDerivedStateFromProps;
            H = typeof Y == "function" || typeof s.getSnapshotBeforeUpdate == "function",
            y = t.pendingProps !== y,
            H || typeof s.UNSAFE_componentWillReceiveProps != "function" && typeof s.componentWillReceiveProps != "function" || (y || M !== h) && Wf(t, s, l, h),
            xn = !1;
            var z = t.memoizedState;
            s.state = z,
            ga(t, l, s, i),
            ma(),
            M = t.memoizedState,
            y || z !== M || xn ? (typeof Y == "function" && (ls(t, n, Y, l),
            M = t.memoizedState),
            (_ = xn || Ff(t, n, _, l, z, M, h)) ? (H || typeof s.UNSAFE_componentWillMount != "function" && typeof s.componentWillMount != "function" || (typeof s.componentWillMount == "function" && s.componentWillMount(),
            typeof s.UNSAFE_componentWillMount == "function" && s.UNSAFE_componentWillMount()),
            typeof s.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof s.componentDidMount == "function" && (t.flags |= 4194308),
            t.memoizedProps = l,
            t.memoizedState = M),
            s.props = l,
            s.state = M,
            s.context = h,
            l = _) : (typeof s.componentDidMount == "function" && (t.flags |= 4194308),
            l = !1)
        } else {
            s = t.stateNode,
            Dr(e, t),
            h = t.memoizedProps,
            H = el(n, h),
            s.props = H,
            Y = t.pendingProps,
            z = s.context,
            M = n.contextType,
            _ = pl,
            typeof M == "object" && M !== null && (_ = We(M)),
            y = n.getDerivedStateFromProps,
            (M = typeof y == "function" || typeof s.getSnapshotBeforeUpdate == "function") || typeof s.UNSAFE_componentWillReceiveProps != "function" && typeof s.componentWillReceiveProps != "function" || (h !== Y || z !== _) && Wf(t, s, l, _),
            xn = !1,
            z = t.memoizedState,
            s.state = z,
            ga(t, l, s, i),
            ma();
            var D = t.memoizedState;
            h !== Y || z !== D || xn || e !== null && e.dependencies !== null && wi(e.dependencies) ? (typeof y == "function" && (ls(t, n, y, l),
            D = t.memoizedState),
            (H = xn || Ff(t, n, H, l, z, D, _) || e !== null && e.dependencies !== null && wi(e.dependencies)) ? (M || typeof s.UNSAFE_componentWillUpdate != "function" && typeof s.componentWillUpdate != "function" || (typeof s.componentWillUpdate == "function" && s.componentWillUpdate(l, D, _),
            typeof s.UNSAFE_componentWillUpdate == "function" && s.UNSAFE_componentWillUpdate(l, D, _)),
            typeof s.componentDidUpdate == "function" && (t.flags |= 4),
            typeof s.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof s.componentDidUpdate != "function" || h === e.memoizedProps && z === e.memoizedState || (t.flags |= 4),
            typeof s.getSnapshotBeforeUpdate != "function" || h === e.memoizedProps && z === e.memoizedState || (t.flags |= 1024),
            t.memoizedProps = l,
            t.memoizedState = D),
            s.props = l,
            s.state = D,
            s.context = _,
            l = H) : (typeof s.componentDidUpdate != "function" || h === e.memoizedProps && z === e.memoizedState || (t.flags |= 4),
            typeof s.getSnapshotBeforeUpdate != "function" || h === e.memoizedProps && z === e.memoizedState || (t.flags |= 1024),
            l = !1)
        }
        return s = l,
        Qi(e, t),
        l = (t.flags & 128) !== 0,
        s || l ? (s = t.stateNode,
        n = l && typeof n.getDerivedStateFromError != "function" ? null : s.render(),
        t.flags |= 1,
        e !== null && l ? (t.child = In(t, e.child, null, i),
        t.child = In(t, null, n, i)) : Ie(e, t, n, i),
        t.memoizedState = s.state,
        e = t.child) : e = Pt(e, t, i),
        e
    }
    function dd(e, t, n, l) {
        return Zn(),
        t.flags |= 256,
        Ie(e, t, n, l),
        t.child
    }
    var ss = {
        dehydrated: null,
        treeContext: null,
        retryLane: 0,
        hydrationErrors: null
    };
    function os(e) {
        return {
            baseLanes: e,
            cachePool: ef()
        }
    }
    function cs(e, t, n) {
        return e = e !== null ? e.childLanes & ~n : 0,
        t && (e |= bt),
        e
    }
    function hd(e, t, n) {
        var l = t.pendingProps, i = !1, s = (t.flags & 128) !== 0, h;
        if ((h = s) || (h = e !== null && e.memoizedState === null ? !1 : (Be.current & 2) !== 0),
        h && (i = !0,
        t.flags &= -129),
        h = (t.flags & 32) !== 0,
        t.flags &= -33,
        e === null) {
            if (ye) {
                if (i ? _n(t) : wn(),
                (e = ze) ? (e = Sh(e, Tt),
                e = e !== null && e.data !== "&" ? e : null,
                e !== null && (t.memoizedState = {
                    dehydrated: e,
                    treeContext: pn !== null ? {
                        id: Ht,
                        overflow: Bt
                    } : null,
                    retryLane: 536870912,
                    hydrationErrors: null
                },
                n = kc(e),
                n.return = t,
                t.child = n,
                Fe = t,
                ze = null)) : e = null,
                e === null)
                    throw vn(t);
                return Zs(e) ? t.lanes = 32 : t.lanes = 536870912,
                null
            }
            var y = l.children;
            return l = l.fallback,
            i ? (wn(),
            i = t.mode,
            y = Xi({
                mode: "hidden",
                children: y
            }, i),
            l = kn(l, i, n, null),
            y.return = t,
            l.return = t,
            y.sibling = l,
            t.child = y,
            l = t.child,
            l.memoizedState = os(n),
            l.childLanes = cs(e, h, n),
            t.memoizedState = ss,
            xa(null, l)) : (_n(t),
            fs(t, y))
        }
        var _ = e.memoizedState;
        if (_ !== null && (y = _.dehydrated,
        y !== null)) {
            if (s)
                t.flags & 256 ? (_n(t),
                t.flags &= -257,
                t = ds(e, t, n)) : t.memoizedState !== null ? (wn(),
                t.child = e.child,
                t.flags |= 128,
                t = null) : (wn(),
                y = l.fallback,
                i = t.mode,
                l = Xi({
                    mode: "visible",
                    children: l.children
                }, i),
                y = kn(y, i, n, null),
                y.flags |= 2,
                l.return = t,
                y.return = t,
                l.sibling = y,
                t.child = l,
                In(t, e.child, null, n),
                l = t.child,
                l.memoizedState = os(n),
                l.childLanes = cs(e, h, n),
                t.memoizedState = ss,
                t = xa(null, l));
            else if (_n(t),
            Zs(y)) {
                if (h = y.nextSibling && y.nextSibling.dataset,
                h)
                    var M = h.dgst;
                h = M,
                l = Error(o(419)),
                l.stack = "",
                l.digest = h,
                sa({
                    value: l,
                    source: null,
                    stack: null
                }),
                t = ds(e, t, n)
            } else if (Ve || xl(e, t, n, !1),
            h = (n & e.childLanes) !== 0,
            Ve || h) {
                if (h = Me,
                h !== null && (l = Io(h, n),
                l !== 0 && l !== _.retryLane))
                    throw _.retryLane = l,
                    Xn(e, l),
                    ct(h, e, l),
                    us;
                ks(y) || Pi(),
                t = ds(e, t, n)
            } else
                ks(y) ? (t.flags |= 192,
                t.child = e.child,
                t = null) : (e = _.treeContext,
                ze = Rt(y.nextSibling),
                Fe = t,
                ye = !0,
                yn = null,
                Tt = !1,
                e !== null && Jc(t, e),
                t = fs(t, l.children),
                t.flags |= 4096);
            return t
        }
        return i ? (wn(),
        y = l.fallback,
        i = t.mode,
        _ = e.child,
        M = _.sibling,
        l = Kt(_, {
            mode: "hidden",
            children: l.children
        }),
        l.subtreeFlags = _.subtreeFlags & 65011712,
        M !== null ? y = Kt(M, y) : (y = kn(y, i, n, null),
        y.flags |= 2),
        y.return = t,
        l.return = t,
        l.sibling = y,
        t.child = l,
        xa(null, l),
        l = t.child,
        y = e.child.memoizedState,
        y === null ? y = os(n) : (i = y.cachePool,
        i !== null ? (_ = Ge._currentValue,
        i = i.parent !== _ ? {
            parent: _,
            pool: _
        } : i) : i = ef(),
        y = {
            baseLanes: y.baseLanes | n,
            cachePool: i
        }),
        l.memoizedState = y,
        l.childLanes = cs(e, h, n),
        t.memoizedState = ss,
        xa(e.child, l)) : (_n(t),
        n = e.child,
        e = n.sibling,
        n = Kt(n, {
            mode: "visible",
            children: l.children
        }),
        n.return = t,
        n.sibling = null,
        e !== null && (h = t.deletions,
        h === null ? (t.deletions = [e],
        t.flags |= 16) : h.push(e)),
        t.child = n,
        t.memoizedState = null,
        n)
    }
    function fs(e, t) {
        return t = Xi({
            mode: "visible",
            children: t
        }, e.mode),
        t.return = e,
        e.child = t
    }
    function Xi(e, t) {
        return e = gt(22, e, null, t),
        e.lanes = 0,
        e
    }
    function ds(e, t, n) {
        return In(t, e.child, null, n),
        e = fs(t, t.pendingProps.children),
        e.flags |= 2,
        t.memoizedState = null,
        e
    }
    function md(e, t, n) {
        e.lanes |= t;
        var l = e.alternate;
        l !== null && (l.lanes |= t),
        Tr(e.return, t, n)
    }
    function hs(e, t, n, l, i, s) {
        var h = e.memoizedState;
        h === null ? e.memoizedState = {
            isBackwards: t,
            rendering: null,
            renderingStartTime: 0,
            last: l,
            tail: n,
            tailMode: i,
            treeForkCount: s
        } : (h.isBackwards = t,
        h.rendering = null,
        h.renderingStartTime = 0,
        h.last = l,
        h.tail = n,
        h.tailMode = i,
        h.treeForkCount = s)
    }
    function gd(e, t, n) {
        var l = t.pendingProps
          , i = l.revealOrder
          , s = l.tail;
        l = l.children;
        var h = Be.current
          , y = (h & 2) !== 0;
        if (y ? (h = h & 1 | 2,
        t.flags |= 128) : h &= 1,
        Z(Be, h),
        Ie(e, t, l, n),
        l = ye ? ra : 0,
        !y && e !== null && (e.flags & 128) !== 0)
            e: for (e = t.child; e !== null; ) {
                if (e.tag === 13)
                    e.memoizedState !== null && md(e, n, t);
                else if (e.tag === 19)
                    md(e, n, t);
                else if (e.child !== null) {
                    e.child.return = e,
                    e = e.child;
                    continue
                }
                if (e === t)
                    break e;
                for (; e.sibling === null; ) {
                    if (e.return === null || e.return === t)
                        break e;
                    e = e.return
                }
                e.sibling.return = e.return,
                e = e.sibling
            }
        switch (i) {
        case "forwards":
            for (n = t.child,
            i = null; n !== null; )
                e = n.alternate,
                e !== null && zi(e) === null && (i = n),
                n = n.sibling;
            n = i,
            n === null ? (i = t.child,
            t.child = null) : (i = n.sibling,
            n.sibling = null),
            hs(t, !1, i, n, s, l);
            break;
        case "backwards":
        case "unstable_legacy-backwards":
            for (n = null,
            i = t.child,
            t.child = null; i !== null; ) {
                if (e = i.alternate,
                e !== null && zi(e) === null) {
                    t.child = i;
                    break
                }
                e = i.sibling,
                i.sibling = n,
                n = i,
                i = e
            }
            hs(t, !0, n, null, s, l);
            break;
        case "together":
            hs(t, !1, null, null, void 0, l);
            break;
        default:
            t.memoizedState = null
        }
        return t.child
    }
    function Pt(e, t, n) {
        if (e !== null && (t.dependencies = e.dependencies),
        Tn |= t.lanes,
        (n & t.childLanes) === 0)
            if (e !== null) {
                if (xl(e, t, n, !1),
                (n & t.childLanes) === 0)
                    return null
            } else
                return null;
        if (e !== null && t.child !== e.child)
            throw Error(o(153));
        if (t.child !== null) {
            for (e = t.child,
            n = Kt(e, e.pendingProps),
            t.child = n,
            n.return = t; e.sibling !== null; )
                e = e.sibling,
                n = n.sibling = Kt(e, e.pendingProps),
                n.return = t;
            n.sibling = null
        }
        return t.child
    }
    function ms(e, t) {
        return (e.lanes & t) !== 0 ? !0 : (e = e.dependencies,
        !!(e !== null && wi(e)))
    }
    function my(e, t, n) {
        switch (t.tag) {
        case 3:
            nt(t, t.stateNode.containerInfo),
            bn(t, Ge, e.memoizedState.cache),
            Zn();
            break;
        case 27:
        case 5:
            Zl(t);
            break;
        case 4:
            nt(t, t.stateNode.containerInfo);
            break;
        case 10:
            bn(t, t.type, t.memoizedProps.value);
            break;
        case 31:
            if (t.memoizedState !== null)
                return t.flags |= 128,
                qr(t),
                null;
            break;
        case 13:
            var l = t.memoizedState;
            if (l !== null)
                return l.dehydrated !== null ? (_n(t),
                t.flags |= 128,
                null) : (n & t.child.childLanes) !== 0 ? hd(e, t, n) : (_n(t),
                e = Pt(e, t, n),
                e !== null ? e.sibling : null);
            _n(t);
            break;
        case 19:
            var i = (e.flags & 128) !== 0;
            if (l = (n & t.childLanes) !== 0,
            l || (xl(e, t, n, !1),
            l = (n & t.childLanes) !== 0),
            i) {
                if (l)
                    return gd(e, t, n);
                t.flags |= 128
            }
            if (i = t.memoizedState,
            i !== null && (i.rendering = null,
            i.tail = null,
            i.lastEffect = null),
            Z(Be, Be.current),
            l)
                break;
            return null;
        case 22:
            return t.lanes = 0,
            rd(e, t, n, t.pendingProps);
        case 24:
            bn(t, Ge, e.memoizedState.cache)
        }
        return Pt(e, t, n)
    }
    function pd(e, t, n) {
        if (e !== null)
            if (e.memoizedProps !== t.pendingProps)
                Ve = !0;
            else {
                if (!ms(e, n) && (t.flags & 128) === 0)
                    return Ve = !1,
                    my(e, t, n);
                Ve = (e.flags & 131072) !== 0
            }
        else
            Ve = !1,
            ye && (t.flags & 1048576) !== 0 && Kc(t, ra, t.index);
        switch (t.lanes = 0,
        t.tag) {
        case 16:
            e: {
                var l = t.pendingProps;
                if (e = Fn(t.elementType),
                t.type = e,
                typeof e == "function")
                    br(e) ? (l = el(e, l),
                    t.tag = 1,
                    t = fd(null, t, e, l, n)) : (t.tag = 0,
                    t = rs(null, t, e, l, n));
                else {
                    if (e != null) {
                        var i = e.$$typeof;
                        if (i === J) {
                            t.tag = 11,
                            t = ad(null, t, e, l, n);
                            break e
                        } else if (i === I) {
                            t.tag = 14,
                            t = id(null, t, e, l, n);
                            break e
                        }
                    }
                    throw t = ce(e) || e,
                    Error(o(306, t, ""))
                }
            }
            return t;
        case 0:
            return rs(e, t, t.type, t.pendingProps, n);
        case 1:
            return l = t.type,
            i = el(l, t.pendingProps),
            fd(e, t, l, i, n);
        case 3:
            e: {
                if (nt(t, t.stateNode.containerInfo),
                e === null)
                    throw Error(o(387));
                l = t.pendingProps;
                var s = t.memoizedState;
                i = s.element,
                Dr(e, t),
                ga(t, l, null, n);
                var h = t.memoizedState;
                if (l = h.cache,
                bn(t, Ge, l),
                l !== s.cache && Ar(t, [Ge], n, !0),
                ma(),
                l = h.element,
                s.isDehydrated)
                    if (s = {
                        element: l,
                        isDehydrated: !1,
                        cache: h.cache
                    },
                    t.updateQueue.baseState = s,
                    t.memoizedState = s,
                    t.flags & 256) {
                        t = dd(e, t, l, n);
                        break e
                    } else if (l !== i) {
                        i = wt(Error(o(424)), t),
                        sa(i),
                        t = dd(e, t, l, n);
                        break e
                    } else
                        for (e = t.stateNode.containerInfo,
                        e.nodeType === 9 ? e = e.body : e = e.nodeName === "HTML" ? e.ownerDocument.body : e,
                        ze = Rt(e.firstChild),
                        Fe = t,
                        ye = !0,
                        yn = null,
                        Tt = !0,
                        n = rf(t, null, l, n),
                        t.child = n; n; )
                            n.flags = n.flags & -3 | 4096,
                            n = n.sibling;
                else {
                    if (Zn(),
                    l === i) {
                        t = Pt(e, t, n);
                        break e
                    }
                    Ie(e, t, l, n)
                }
                t = t.child
            }
            return t;
        case 26:
            return Qi(e, t),
            e === null ? (n = Th(t.type, null, t.pendingProps, null)) ? t.memoizedState = n : ye || (n = t.type,
            e = t.pendingProps,
            l = uu(fe.current).createElement(n),
            l[$e] = t,
            l[at] = e,
            Pe(l, n, e),
            Ze(l),
            t.stateNode = l) : t.memoizedState = Th(t.type, e.memoizedProps, t.pendingProps, e.memoizedState),
            null;
        case 27:
            return Zl(t),
            e === null && ye && (l = t.stateNode = wh(t.type, t.pendingProps, fe.current),
            Fe = t,
            Tt = !0,
            i = ze,
            zn(t.type) ? (Ks = i,
            ze = Rt(l.firstChild)) : ze = i),
            Ie(e, t, t.pendingProps.children, n),
            Qi(e, t),
            e === null && (t.flags |= 4194304),
            t.child;
        case 5:
            return e === null && ye && ((i = l = ze) && (l = Xy(l, t.type, t.pendingProps, Tt),
            l !== null ? (t.stateNode = l,
            Fe = t,
            ze = Rt(l.firstChild),
            Tt = !1,
            i = !0) : i = !1),
            i || vn(t)),
            Zl(t),
            i = t.type,
            s = t.pendingProps,
            h = e !== null ? e.memoizedProps : null,
            l = s.children,
            Vs(i, s) ? l = null : h !== null && Vs(i, h) && (t.flags |= 32),
            t.memoizedState !== null && (i = Yr(e, t, iy, null, null, n),
            ja._currentValue = i),
            Qi(e, t),
            Ie(e, t, l, n),
            t.child;
        case 6:
            return e === null && ye && ((e = n = ze) && (n = ky(n, t.pendingProps, Tt),
            n !== null ? (t.stateNode = n,
            Fe = t,
            ze = null,
            e = !0) : e = !1),
            e || vn(t)),
            null;
        case 13:
            return hd(e, t, n);
        case 4:
            return nt(t, t.stateNode.containerInfo),
            l = t.pendingProps,
            e === null ? t.child = In(t, null, l, n) : Ie(e, t, l, n),
            t.child;
        case 11:
            return ad(e, t, t.type, t.pendingProps, n);
        case 7:
            return Ie(e, t, t.pendingProps, n),
            t.child;
        case 8:
            return Ie(e, t, t.pendingProps.children, n),
            t.child;
        case 12:
            return Ie(e, t, t.pendingProps.children, n),
            t.child;
        case 10:
            return l = t.pendingProps,
            bn(t, t.type, l.value),
            Ie(e, t, l.children, n),
            t.child;
        case 9:
            return i = t.type._context,
            l = t.pendingProps.children,
            Jn(t),
            i = We(i),
            l = l(i),
            t.flags |= 1,
            Ie(e, t, l, n),
            t.child;
        case 14:
            return id(e, t, t.type, t.pendingProps, n);
        case 15:
            return ud(e, t, t.type, t.pendingProps, n);
        case 19:
            return gd(e, t, n);
        case 31:
            return hy(e, t, n);
        case 22:
            return rd(e, t, n, t.pendingProps);
        case 24:
            return Jn(t),
            l = We(Ge),
            e === null ? (i = Mr(),
            i === null && (i = Me,
            s = Rr(),
            i.pooledCache = s,
            s.refCount++,
            s !== null && (i.pooledCacheLanes |= n),
            i = s),
            t.memoizedState = {
                parent: l,
                cache: i
            },
            Lr(t),
            bn(t, Ge, i)) : ((e.lanes & n) !== 0 && (Dr(e, t),
            ga(t, null, null, n),
            ma()),
            i = e.memoizedState,
            s = t.memoizedState,
            i.parent !== l ? (i = {
                parent: l,
                cache: l
            },
            t.memoizedState = i,
            t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = i),
            bn(t, Ge, l)) : (l = s.cache,
            bn(t, Ge, l),
            l !== i.cache && Ar(t, [Ge], n, !0))),
            Ie(e, t, t.pendingProps.children, n),
            t.child;
        case 29:
            throw t.pendingProps
        }
        throw Error(o(156, t.tag))
    }
    function en(e) {
        e.flags |= 4
    }
    function gs(e, t, n, l, i) {
        if ((t = (e.mode & 32) !== 0) && (t = !1),
        t) {
            if (e.flags |= 16777216,
            (i & 335544128) === i)
                if (e.stateNode.complete)
                    e.flags |= 8192;
                else if (Qd())
                    e.flags |= 8192;
                else
                    throw Wn = Ai,
                    zr
        } else
            e.flags &= -16777217
    }
    function yd(e, t) {
        if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
            e.flags &= -16777217;
        else if (e.flags |= 16777216,
        !zh(t))
            if (Qd())
                e.flags |= 8192;
            else
                throw Wn = Ai,
                zr
    }
    function ki(e, t) {
        t !== null && (e.flags |= 4),
        e.flags & 16384 && (t = e.tag !== 22 ? $o() : 536870912,
        e.lanes |= t,
        zl |= t)
    }
    function Sa(e, t) {
        if (!ye)
            switch (e.tailMode) {
            case "hidden":
                t = e.tail;
                for (var n = null; t !== null; )
                    t.alternate !== null && (n = t),
                    t = t.sibling;
                n === null ? e.tail = null : n.sibling = null;
                break;
            case "collapsed":
                n = e.tail;
                for (var l = null; n !== null; )
                    n.alternate !== null && (l = n),
                    n = n.sibling;
                l === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : l.sibling = null
            }
    }
    function Le(e) {
        var t = e.alternate !== null && e.alternate.child === e.child
          , n = 0
          , l = 0;
        if (t)
            for (var i = e.child; i !== null; )
                n |= i.lanes | i.childLanes,
                l |= i.subtreeFlags & 65011712,
                l |= i.flags & 65011712,
                i.return = e,
                i = i.sibling;
        else
            for (i = e.child; i !== null; )
                n |= i.lanes | i.childLanes,
                l |= i.subtreeFlags,
                l |= i.flags,
                i.return = e,
                i = i.sibling;
        return e.subtreeFlags |= l,
        e.childLanes = n,
        t
    }
    function gy(e, t, n) {
        var l = t.pendingProps;
        switch (_r(t),
        t.tag) {
        case 16:
        case 15:
        case 0:
        case 11:
        case 7:
        case 8:
        case 12:
        case 9:
        case 14:
            return Le(t),
            null;
        case 1:
            return Le(t),
            null;
        case 3:
            return n = t.stateNode,
            l = null,
            e !== null && (l = e.memoizedState.cache),
            t.memoizedState.cache !== l && (t.flags |= 2048),
            Ft(Ge),
            He(),
            n.pendingContext && (n.context = n.pendingContext,
            n.pendingContext = null),
            (e === null || e.child === null) && (bl(t) ? en(t) : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024,
            Cr())),
            Le(t),
            null;
        case 26:
            var i = t.type
              , s = t.memoizedState;
            return e === null ? (en(t),
            s !== null ? (Le(t),
            yd(t, s)) : (Le(t),
            gs(t, i, null, l, n))) : s ? s !== e.memoizedState ? (en(t),
            Le(t),
            yd(t, s)) : (Le(t),
            t.flags &= -16777217) : (e = e.memoizedProps,
            e !== l && en(t),
            Le(t),
            gs(t, i, e, l, n)),
            null;
        case 27:
            if (ni(t),
            n = fe.current,
            i = t.type,
            e !== null && t.stateNode != null)
                e.memoizedProps !== l && en(t);
            else {
                if (!l) {
                    if (t.stateNode === null)
                        throw Error(o(166));
                    return Le(t),
                    null
                }
                e = $.current,
                bl(t) ? $c(t) : (e = wh(i, l, n),
                t.stateNode = e,
                en(t))
            }
            return Le(t),
            null;
        case 5:
            if (ni(t),
            i = t.type,
            e !== null && t.stateNode != null)
                e.memoizedProps !== l && en(t);
            else {
                if (!l) {
                    if (t.stateNode === null)
                        throw Error(o(166));
                    return Le(t),
                    null
                }
                if (s = $.current,
                bl(t))
                    $c(t);
                else {
                    var h = uu(fe.current);
                    switch (s) {
                    case 1:
                        s = h.createElementNS("http://www.w3.org/2000/svg", i);
                        break;
                    case 2:
                        s = h.createElementNS("http://www.w3.org/1998/Math/MathML", i);
                        break;
                    default:
                        switch (i) {
                        case "svg":
                            s = h.createElementNS("http://www.w3.org/2000/svg", i);
                            break;
                        case "math":
                            s = h.createElementNS("http://www.w3.org/1998/Math/MathML", i);
                            break;
                        case "script":
                            s = h.createElement("div"),
                            s.innerHTML = "<script><\/script>",
                            s = s.removeChild(s.firstChild);
                            break;
                        case "select":
                            s = typeof l.is == "string" ? h.createElement("select", {
                                is: l.is
                            }) : h.createElement("select"),
                            l.multiple ? s.multiple = !0 : l.size && (s.size = l.size);
                            break;
                        default:
                            s = typeof l.is == "string" ? h.createElement(i, {
                                is: l.is
                            }) : h.createElement(i)
                        }
                    }
                    s[$e] = t,
                    s[at] = l;
                    e: for (h = t.child; h !== null; ) {
                        if (h.tag === 5 || h.tag === 6)
                            s.appendChild(h.stateNode);
                        else if (h.tag !== 4 && h.tag !== 27 && h.child !== null) {
                            h.child.return = h,
                            h = h.child;
                            continue
                        }
                        if (h === t)
                            break e;
                        for (; h.sibling === null; ) {
                            if (h.return === null || h.return === t)
                                break e;
                            h = h.return
                        }
                        h.sibling.return = h.return,
                        h = h.sibling
                    }
                    t.stateNode = s;
                    e: switch (Pe(s, i, l),
                    i) {
                    case "button":
                    case "input":
                    case "select":
                    case "textarea":
                        l = !!l.autoFocus;
                        break e;
                    case "img":
                        l = !0;
                        break e;
                    default:
                        l = !1
                    }
                    l && en(t)
                }
            }
            return Le(t),
            gs(t, t.type, e === null ? null : e.memoizedProps, t.pendingProps, n),
            null;
        case 6:
            if (e && t.stateNode != null)
                e.memoizedProps !== l && en(t);
            else {
                if (typeof l != "string" && t.stateNode === null)
                    throw Error(o(166));
                if (e = fe.current,
                bl(t)) {
                    if (e = t.stateNode,
                    n = t.memoizedProps,
                    l = null,
                    i = Fe,
                    i !== null)
                        switch (i.tag) {
                        case 27:
                        case 5:
                            l = i.memoizedProps
                        }
                    e[$e] = t,
                    e = !!(e.nodeValue === n || l !== null && l.suppressHydrationWarning === !0 || hh(e.nodeValue, n)),
                    e || vn(t, !0)
                } else
                    e = uu(e).createTextNode(l),
                    e[$e] = t,
                    t.stateNode = e
            }
            return Le(t),
            null;
        case 31:
            if (n = t.memoizedState,
            e === null || e.memoizedState !== null) {
                if (l = bl(t),
                n !== null) {
                    if (e === null) {
                        if (!l)
                            throw Error(o(318));
                        if (e = t.memoizedState,
                        e = e !== null ? e.dehydrated : null,
                        !e)
                            throw Error(o(557));
                        e[$e] = t
                    } else
                        Zn(),
                        (t.flags & 128) === 0 && (t.memoizedState = null),
                        t.flags |= 4;
                    Le(t),
                    e = !1
                } else
                    n = Cr(),
                    e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = n),
                    e = !0;
                if (!e)
                    return t.flags & 256 ? (yt(t),
                    t) : (yt(t),
                    null);
                if ((t.flags & 128) !== 0)
                    throw Error(o(558))
            }
            return Le(t),
            null;
        case 13:
            if (l = t.memoizedState,
            e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
                if (i = bl(t),
                l !== null && l.dehydrated !== null) {
                    if (e === null) {
                        if (!i)
                            throw Error(o(318));
                        if (i = t.memoizedState,
                        i = i !== null ? i.dehydrated : null,
                        !i)
                            throw Error(o(317));
                        i[$e] = t
                    } else
                        Zn(),
                        (t.flags & 128) === 0 && (t.memoizedState = null),
                        t.flags |= 4;
                    Le(t),
                    i = !1
                } else
                    i = Cr(),
                    e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = i),
                    i = !0;
                if (!i)
                    return t.flags & 256 ? (yt(t),
                    t) : (yt(t),
                    null)
            }
            return yt(t),
            (t.flags & 128) !== 0 ? (t.lanes = n,
            t) : (n = l !== null,
            e = e !== null && e.memoizedState !== null,
            n && (l = t.child,
            i = null,
            l.alternate !== null && l.alternate.memoizedState !== null && l.alternate.memoizedState.cachePool !== null && (i = l.alternate.memoizedState.cachePool.pool),
            s = null,
            l.memoizedState !== null && l.memoizedState.cachePool !== null && (s = l.memoizedState.cachePool.pool),
            s !== i && (l.flags |= 2048)),
            n !== e && n && (t.child.flags |= 8192),
            ki(t, t.updateQueue),
            Le(t),
            null);
        case 4:
            return He(),
            e === null && Hs(t.stateNode.containerInfo),
            Le(t),
            null;
        case 10:
            return Ft(t.type),
            Le(t),
            null;
        case 19:
            if (q(Be),
            l = t.memoizedState,
            l === null)
                return Le(t),
                null;
            if (i = (t.flags & 128) !== 0,
            s = l.rendering,
            s === null)
                if (i)
                    Sa(l, !1);
                else {
                    if (Ue !== 0 || e !== null && (e.flags & 128) !== 0)
                        for (e = t.child; e !== null; ) {
                            if (s = zi(e),
                            s !== null) {
                                for (t.flags |= 128,
                                Sa(l, !1),
                                e = s.updateQueue,
                                t.updateQueue = e,
                                ki(t, e),
                                t.subtreeFlags = 0,
                                e = n,
                                n = t.child; n !== null; )
                                    Xc(n, e),
                                    n = n.sibling;
                                return Z(Be, Be.current & 1 | 2),
                                ye && Jt(t, l.treeForkCount),
                                t.child
                            }
                            e = e.sibling
                        }
                    l.tail !== null && ft() > Fi && (t.flags |= 128,
                    i = !0,
                    Sa(l, !1),
                    t.lanes = 4194304)
                }
            else {
                if (!i)
                    if (e = zi(s),
                    e !== null) {
                        if (t.flags |= 128,
                        i = !0,
                        e = e.updateQueue,
                        t.updateQueue = e,
                        ki(t, e),
                        Sa(l, !0),
                        l.tail === null && l.tailMode === "hidden" && !s.alternate && !ye)
                            return Le(t),
                            null
                    } else
                        2 * ft() - l.renderingStartTime > Fi && n !== 536870912 && (t.flags |= 128,
                        i = !0,
                        Sa(l, !1),
                        t.lanes = 4194304);
                l.isBackwards ? (s.sibling = t.child,
                t.child = s) : (e = l.last,
                e !== null ? e.sibling = s : t.child = s,
                l.last = s)
            }
            return l.tail !== null ? (e = l.tail,
            l.rendering = e,
            l.tail = e.sibling,
            l.renderingStartTime = ft(),
            e.sibling = null,
            n = Be.current,
            Z(Be, i ? n & 1 | 2 : n & 1),
            ye && Jt(t, l.treeForkCount),
            e) : (Le(t),
            null);
        case 22:
        case 23:
            return yt(t),
            Br(),
            l = t.memoizedState !== null,
            e !== null ? e.memoizedState !== null !== l && (t.flags |= 8192) : l && (t.flags |= 8192),
            l ? (n & 536870912) !== 0 && (t.flags & 128) === 0 && (Le(t),
            t.subtreeFlags & 6 && (t.flags |= 8192)) : Le(t),
            n = t.updateQueue,
            n !== null && ki(t, n.retryQueue),
            n = null,
            e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool),
            l = null,
            t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool),
            l !== n && (t.flags |= 2048),
            e !== null && q($n),
            null;
        case 24:
            return n = null,
            e !== null && (n = e.memoizedState.cache),
            t.memoizedState.cache !== n && (t.flags |= 2048),
            Ft(Ge),
            Le(t),
            null;
        case 25:
            return null;
        case 30:
            return null
        }
        throw Error(o(156, t.tag))
    }
    function py(e, t) {
        switch (_r(t),
        t.tag) {
        case 1:
            return e = t.flags,
            e & 65536 ? (t.flags = e & -65537 | 128,
            t) : null;
        case 3:
            return Ft(Ge),
            He(),
            e = t.flags,
            (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128,
            t) : null;
        case 26:
        case 27:
        case 5:
            return ni(t),
            null;
        case 31:
            if (t.memoizedState !== null) {
                if (yt(t),
                t.alternate === null)
                    throw Error(o(340));
                Zn()
            }
            return e = t.flags,
            e & 65536 ? (t.flags = e & -65537 | 128,
            t) : null;
        case 13:
            if (yt(t),
            e = t.memoizedState,
            e !== null && e.dehydrated !== null) {
                if (t.alternate === null)
                    throw Error(o(340));
                Zn()
            }
            return e = t.flags,
            e & 65536 ? (t.flags = e & -65537 | 128,
            t) : null;
        case 19:
            return q(Be),
            null;
        case 4:
            return He(),
            null;
        case 10:
            return Ft(t.type),
            null;
        case 22:
        case 23:
            return yt(t),
            Br(),
            e !== null && q($n),
            e = t.flags,
            e & 65536 ? (t.flags = e & -65537 | 128,
            t) : null;
        case 24:
            return Ft(Ge),
            null;
        case 25:
            return null;
        default:
            return null
        }
    }
    function vd(e, t) {
        switch (_r(t),
        t.tag) {
        case 3:
            Ft(Ge),
            He();
            break;
        case 26:
        case 27:
        case 5:
            ni(t);
            break;
        case 4:
            He();
            break;
        case 31:
            t.memoizedState !== null && yt(t);
            break;
        case 13:
            yt(t);
            break;
        case 19:
            q(Be);
            break;
        case 10:
            Ft(t.type);
            break;
        case 22:
        case 23:
            yt(t),
            Br(),
            e !== null && q($n);
            break;
        case 24:
            Ft(Ge)
        }
    }
    function Ea(e, t) {
        try {
            var n = t.updateQueue
              , l = n !== null ? n.lastEffect : null;
            if (l !== null) {
                var i = l.next;
                n = i;
                do {
                    if ((n.tag & e) === e) {
                        l = void 0;
                        var s = n.create
                          , h = n.inst;
                        l = s(),
                        h.destroy = l
                    }
                    n = n.next
                } while (n !== i)
            }
        } catch (y) {
            Te(t, t.return, y)
        }
    }
    function Cn(e, t, n) {
        try {
            var l = t.updateQueue
              , i = l !== null ? l.lastEffect : null;
            if (i !== null) {
                var s = i.next;
                l = s;
                do {
                    if ((l.tag & e) === e) {
                        var h = l.inst
                          , y = h.destroy;
                        if (y !== void 0) {
                            h.destroy = void 0,
                            i = t;
                            var _ = n
                              , M = y;
                            try {
                                M()
                            } catch (H) {
                                Te(i, _, H)
                            }
                        }
                    }
                    l = l.next
                } while (l !== s)
            }
        } catch (H) {
            Te(t, t.return, H)
        }
    }
    function bd(e) {
        var t = e.updateQueue;
        if (t !== null) {
            var n = e.stateNode;
            try {
                of(t, n)
            } catch (l) {
                Te(e, e.return, l)
            }
        }
    }
    function xd(e, t, n) {
        n.props = el(e.type, e.memoizedProps),
        n.state = e.memoizedState;
        try {
            n.componentWillUnmount()
        } catch (l) {
            Te(e, t, l)
        }
    }
    function _a(e, t) {
        try {
            var n = e.ref;
            if (n !== null) {
                switch (e.tag) {
                case 26:
                case 27:
                case 5:
                    var l = e.stateNode;
                    break;
                case 30:
                    l = e.stateNode;
                    break;
                default:
                    l = e.stateNode
                }
                typeof n == "function" ? e.refCleanup = n(l) : n.current = l
            }
        } catch (i) {
            Te(e, t, i)
        }
    }
    function qt(e, t) {
        var n = e.ref
          , l = e.refCleanup;
        if (n !== null)
            if (typeof l == "function")
                try {
                    l()
                } catch (i) {
                    Te(e, t, i)
                } finally {
                    e.refCleanup = null,
                    e = e.alternate,
                    e != null && (e.refCleanup = null)
                }
            else if (typeof n == "function")
                try {
                    n(null)
                } catch (i) {
                    Te(e, t, i)
                }
            else
                n.current = null
    }
    function Sd(e) {
        var t = e.type
          , n = e.memoizedProps
          , l = e.stateNode;
        try {
            e: switch (t) {
            case "button":
            case "input":
            case "select":
            case "textarea":
                n.autoFocus && l.focus();
                break e;
            case "img":
                n.src ? l.src = n.src : n.srcSet && (l.srcset = n.srcSet)
            }
        } catch (i) {
            Te(e, e.return, i)
        }
    }
    function ps(e, t, n) {
        try {
            var l = e.stateNode;
            By(l, e.type, n, t),
            l[at] = t
        } catch (i) {
            Te(e, e.return, i)
        }
    }
    function Ed(e) {
        return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && zn(e.type) || e.tag === 4
    }
    function ys(e) {
        e: for (; ; ) {
            for (; e.sibling === null; ) {
                if (e.return === null || Ed(e.return))
                    return null;
                e = e.return
            }
            for (e.sibling.return = e.return,
            e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
                if (e.tag === 27 && zn(e.type) || e.flags & 2 || e.child === null || e.tag === 4)
                    continue e;
                e.child.return = e,
                e = e.child
            }
            if (!(e.flags & 2))
                return e.stateNode
        }
    }
    function vs(e, t, n) {
        var l = e.tag;
        if (l === 5 || l === 6)
            e = e.stateNode,
            t ? (n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n).insertBefore(e, t) : (t = n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n,
            t.appendChild(e),
            n = n._reactRootContainer,
            n != null || t.onclick !== null || (t.onclick = kt));
        else if (l !== 4 && (l === 27 && zn(e.type) && (n = e.stateNode,
        t = null),
        e = e.child,
        e !== null))
            for (vs(e, t, n),
            e = e.sibling; e !== null; )
                vs(e, t, n),
                e = e.sibling
    }
    function Zi(e, t, n) {
        var l = e.tag;
        if (l === 5 || l === 6)
            e = e.stateNode,
            t ? n.insertBefore(e, t) : n.appendChild(e);
        else if (l !== 4 && (l === 27 && zn(e.type) && (n = e.stateNode),
        e = e.child,
        e !== null))
            for (Zi(e, t, n),
            e = e.sibling; e !== null; )
                Zi(e, t, n),
                e = e.sibling
    }
    function _d(e) {
        var t = e.stateNode
          , n = e.memoizedProps;
        try {
            for (var l = e.type, i = t.attributes; i.length; )
                t.removeAttributeNode(i[0]);
            Pe(t, l, n),
            t[$e] = e,
            t[at] = n
        } catch (s) {
            Te(e, e.return, s)
        }
    }
    var tn = !1
      , Qe = !1
      , bs = !1
      , wd = typeof WeakSet == "function" ? WeakSet : Set
      , Ke = null;
    function yy(e, t) {
        if (e = e.containerInfo,
        Gs = hu,
        e = jc(e),
        dr(e)) {
            if ("selectionStart"in e)
                var n = {
                    start: e.selectionStart,
                    end: e.selectionEnd
                };
            else
                e: {
                    n = (n = e.ownerDocument) && n.defaultView || window;
                    var l = n.getSelection && n.getSelection();
                    if (l && l.rangeCount !== 0) {
                        n = l.anchorNode;
                        var i = l.anchorOffset
                          , s = l.focusNode;
                        l = l.focusOffset;
                        try {
                            n.nodeType,
                            s.nodeType
                        } catch {
                            n = null;
                            break e
                        }
                        var h = 0
                          , y = -1
                          , _ = -1
                          , M = 0
                          , H = 0
                          , Y = e
                          , z = null;
                        t: for (; ; ) {
                            for (var D; Y !== n || i !== 0 && Y.nodeType !== 3 || (y = h + i),
                            Y !== s || l !== 0 && Y.nodeType !== 3 || (_ = h + l),
                            Y.nodeType === 3 && (h += Y.nodeValue.length),
                            (D = Y.firstChild) !== null; )
                                z = Y,
                                Y = D;
                            for (; ; ) {
                                if (Y === e)
                                    break t;
                                if (z === n && ++M === i && (y = h),
                                z === s && ++H === l && (_ = h),
                                (D = Y.nextSibling) !== null)
                                    break;
                                Y = z,
                                z = Y.parentNode
                            }
                            Y = D
                        }
                        n = y === -1 || _ === -1 ? null : {
                            start: y,
                            end: _
                        }
                    } else
                        n = null
                }
            n = n || {
                start: 0,
                end: 0
            }
        } else
            n = null;
        for (Ys = {
            focusedElem: e,
            selectionRange: n
        },
        hu = !1,
        Ke = t; Ke !== null; )
            if (t = Ke,
            e = t.child,
            (t.subtreeFlags & 1028) !== 0 && e !== null)
                e.return = t,
                Ke = e;
            else
                for (; Ke !== null; ) {
                    switch (t = Ke,
                    s = t.alternate,
                    e = t.flags,
                    t.tag) {
                    case 0:
                        if ((e & 4) !== 0 && (e = t.updateQueue,
                        e = e !== null ? e.events : null,
                        e !== null))
                            for (n = 0; n < e.length; n++)
                                i = e[n],
                                i.ref.impl = i.nextImpl;
                        break;
                    case 11:
                    case 15:
                        break;
                    case 1:
                        if ((e & 1024) !== 0 && s !== null) {
                            e = void 0,
                            n = t,
                            i = s.memoizedProps,
                            s = s.memoizedState,
                            l = n.stateNode;
                            try {
                                var F = el(n.type, i);
                                e = l.getSnapshotBeforeUpdate(F, s),
                                l.__reactInternalSnapshotBeforeUpdate = e
                            } catch (ne) {
                                Te(n, n.return, ne)
                            }
                        }
                        break;
                    case 3:
                        if ((e & 1024) !== 0) {
                            if (e = t.stateNode.containerInfo,
                            n = e.nodeType,
                            n === 9)
                                Xs(e);
                            else if (n === 1)
                                switch (e.nodeName) {
                                case "HEAD":
                                case "HTML":
                                case "BODY":
                                    Xs(e);
                                    break;
                                default:
                                    e.textContent = ""
                                }
                        }
                        break;
                    case 5:
                    case 26:
                    case 27:
                    case 6:
                    case 4:
                    case 17:
                        break;
                    default:
                        if ((e & 1024) !== 0)
                            throw Error(o(163))
                    }
                    if (e = t.sibling,
                    e !== null) {
                        e.return = t.return,
                        Ke = e;
                        break
                    }
                    Ke = t.return
                }
    }
    function Cd(e, t, n) {
        var l = n.flags;
        switch (n.tag) {
        case 0:
        case 11:
        case 15:
            ln(e, n),
            l & 4 && Ea(5, n);
            break;
        case 1:
            if (ln(e, n),
            l & 4)
                if (e = n.stateNode,
                t === null)
                    try {
                        e.componentDidMount()
                    } catch (h) {
                        Te(n, n.return, h)
                    }
                else {
                    var i = el(n.type, t.memoizedProps);
                    t = t.memoizedState;
                    try {
                        e.componentDidUpdate(i, t, e.__reactInternalSnapshotBeforeUpdate)
                    } catch (h) {
                        Te(n, n.return, h)
                    }
                }
            l & 64 && bd(n),
            l & 512 && _a(n, n.return);
            break;
        case 3:
            if (ln(e, n),
            l & 64 && (e = n.updateQueue,
            e !== null)) {
                if (t = null,
                n.child !== null)
                    switch (n.child.tag) {
                    case 27:
                    case 5:
                        t = n.child.stateNode;
                        break;
                    case 1:
                        t = n.child.stateNode
                    }
                try {
                    of(e, t)
                } catch (h) {
                    Te(n, n.return, h)
                }
            }
            break;
        case 27:
            t === null && l & 4 && _d(n);
        case 26:
        case 5:
            ln(e, n),
            t === null && l & 4 && Sd(n),
            l & 512 && _a(n, n.return);
            break;
        case 12:
            ln(e, n);
            break;
        case 31:
            ln(e, n),
            l & 4 && Ad(e, n);
            break;
        case 13:
            ln(e, n),
            l & 4 && Rd(e, n),
            l & 64 && (e = n.memoizedState,
            e !== null && (e = e.dehydrated,
            e !== null && (n = Oy.bind(null, n),
            Zy(e, n))));
            break;
        case 22:
            if (l = n.memoizedState !== null || tn,
            !l) {
                t = t !== null && t.memoizedState !== null || Qe,
                i = tn;
                var s = Qe;
                tn = l,
                (Qe = t) && !s ? an(e, n, (n.subtreeFlags & 8772) !== 0) : ln(e, n),
                tn = i,
                Qe = s
            }
            break;
        case 30:
            break;
        default:
            ln(e, n)
        }
    }
    function Od(e) {
        var t = e.alternate;
        t !== null && (e.alternate = null,
        Od(t)),
        e.child = null,
        e.deletions = null,
        e.sibling = null,
        e.tag === 5 && (t = e.stateNode,
        t !== null && $u(t)),
        e.stateNode = null,
        e.return = null,
        e.dependencies = null,
        e.memoizedProps = null,
        e.memoizedState = null,
        e.pendingProps = null,
        e.stateNode = null,
        e.updateQueue = null
    }
    var De = null
      , ut = !1;
    function nn(e, t, n) {
        for (n = n.child; n !== null; )
            Td(e, t, n),
            n = n.sibling
    }
    function Td(e, t, n) {
        if (dt && typeof dt.onCommitFiberUnmount == "function")
            try {
                dt.onCommitFiberUnmount(Kl, n)
            } catch {}
        switch (n.tag) {
        case 26:
            Qe || qt(n, t),
            nn(e, t, n),
            n.memoizedState ? n.memoizedState.count-- : n.stateNode && (n = n.stateNode,
            n.parentNode.removeChild(n));
            break;
        case 27:
            Qe || qt(n, t);
            var l = De
              , i = ut;
            zn(n.type) && (De = n.stateNode,
            ut = !1),
            nn(e, t, n),
            za(n.stateNode),
            De = l,
            ut = i;
            break;
        case 5:
            Qe || qt(n, t);
        case 6:
            if (l = De,
            i = ut,
            De = null,
            nn(e, t, n),
            De = l,
            ut = i,
            De !== null)
                if (ut)
                    try {
                        (De.nodeType === 9 ? De.body : De.nodeName === "HTML" ? De.ownerDocument.body : De).removeChild(n.stateNode)
                    } catch (s) {
                        Te(n, t, s)
                    }
                else
                    try {
                        De.removeChild(n.stateNode)
                    } catch (s) {
                        Te(n, t, s)
                    }
            break;
        case 18:
            De !== null && (ut ? (e = De,
            bh(e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, n.stateNode),
            Gl(e)) : bh(De, n.stateNode));
            break;
        case 4:
            l = De,
            i = ut,
            De = n.stateNode.containerInfo,
            ut = !0,
            nn(e, t, n),
            De = l,
            ut = i;
            break;
        case 0:
        case 11:
        case 14:
        case 15:
            Cn(2, n, t),
            Qe || Cn(4, n, t),
            nn(e, t, n);
            break;
        case 1:
            Qe || (qt(n, t),
            l = n.stateNode,
            typeof l.componentWillUnmount == "function" && xd(n, t, l)),
            nn(e, t, n);
            break;
        case 21:
            nn(e, t, n);
            break;
        case 22:
            Qe = (l = Qe) || n.memoizedState !== null,
            nn(e, t, n),
            Qe = l;
            break;
        default:
            nn(e, t, n)
        }
    }
    function Ad(e, t) {
        if (t.memoizedState === null && (e = t.alternate,
        e !== null && (e = e.memoizedState,
        e !== null))) {
            e = e.dehydrated;
            try {
                Gl(e)
            } catch (n) {
                Te(t, t.return, n)
            }
        }
    }
    function Rd(e, t) {
        if (t.memoizedState === null && (e = t.alternate,
        e !== null && (e = e.memoizedState,
        e !== null && (e = e.dehydrated,
        e !== null))))
            try {
                Gl(e)
            } catch (n) {
                Te(t, t.return, n)
            }
    }
    function vy(e) {
        switch (e.tag) {
        case 31:
        case 13:
        case 19:
            var t = e.stateNode;
            return t === null && (t = e.stateNode = new wd),
            t;
        case 22:
            return e = e.stateNode,
            t = e._retryCache,
            t === null && (t = e._retryCache = new wd),
            t;
        default:
            throw Error(o(435, e.tag))
        }
    }
    function Ki(e, t) {
        var n = vy(e);
        t.forEach(function(l) {
            if (!n.has(l)) {
                n.add(l);
                var i = Ty.bind(null, e, l);
                l.then(i, i)
            }
        })
    }
    function rt(e, t) {
        var n = t.deletions;
        if (n !== null)
            for (var l = 0; l < n.length; l++) {
                var i = n[l]
                  , s = e
                  , h = t
                  , y = h;
                e: for (; y !== null; ) {
                    switch (y.tag) {
                    case 27:
                        if (zn(y.type)) {
                            De = y.stateNode,
                            ut = !1;
                            break e
                        }
                        break;
                    case 5:
                        De = y.stateNode,
                        ut = !1;
                        break e;
                    case 3:
                    case 4:
                        De = y.stateNode.containerInfo,
                        ut = !0;
                        break e
                    }
                    y = y.return
                }
                if (De === null)
                    throw Error(o(160));
                Td(s, h, i),
                De = null,
                ut = !1,
                s = i.alternate,
                s !== null && (s.return = null),
                i.return = null
            }
        if (t.subtreeFlags & 13886)
            for (t = t.child; t !== null; )
                Nd(t, e),
                t = t.sibling
    }
    var Dt = null;
    function Nd(e, t) {
        var n = e.alternate
          , l = e.flags;
        switch (e.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
            rt(t, e),
            st(e),
            l & 4 && (Cn(3, e, e.return),
            Ea(3, e),
            Cn(5, e, e.return));
            break;
        case 1:
            rt(t, e),
            st(e),
            l & 512 && (Qe || n === null || qt(n, n.return)),
            l & 64 && tn && (e = e.updateQueue,
            e !== null && (l = e.callbacks,
            l !== null && (n = e.shared.hiddenCallbacks,
            e.shared.hiddenCallbacks = n === null ? l : n.concat(l))));
            break;
        case 26:
            var i = Dt;
            if (rt(t, e),
            st(e),
            l & 512 && (Qe || n === null || qt(n, n.return)),
            l & 4) {
                var s = n !== null ? n.memoizedState : null;
                if (l = e.memoizedState,
                n === null)
                    if (l === null)
                        if (e.stateNode === null) {
                            e: {
                                l = e.type,
                                n = e.memoizedProps,
                                i = i.ownerDocument || i;
                                t: switch (l) {
                                case "title":
                                    s = i.getElementsByTagName("title")[0],
                                    (!s || s[Fl] || s[$e] || s.namespaceURI === "http://www.w3.org/2000/svg" || s.hasAttribute("itemprop")) && (s = i.createElement(l),
                                    i.head.insertBefore(s, i.querySelector("head > title"))),
                                    Pe(s, l, n),
                                    s[$e] = e,
                                    Ze(s),
                                    l = s;
                                    break e;
                                case "link":
                                    var h = Nh("link", "href", i).get(l + (n.href || ""));
                                    if (h) {
                                        for (var y = 0; y < h.length; y++)
                                            if (s = h[y],
                                            s.getAttribute("href") === (n.href == null || n.href === "" ? null : n.href) && s.getAttribute("rel") === (n.rel == null ? null : n.rel) && s.getAttribute("title") === (n.title == null ? null : n.title) && s.getAttribute("crossorigin") === (n.crossOrigin == null ? null : n.crossOrigin)) {
                                                h.splice(y, 1);
                                                break t
                                            }
                                    }
                                    s = i.createElement(l),
                                    Pe(s, l, n),
                                    i.head.appendChild(s);
                                    break;
                                case "meta":
                                    if (h = Nh("meta", "content", i).get(l + (n.content || ""))) {
                                        for (y = 0; y < h.length; y++)
                                            if (s = h[y],
                                            s.getAttribute("content") === (n.content == null ? null : "" + n.content) && s.getAttribute("name") === (n.name == null ? null : n.name) && s.getAttribute("property") === (n.property == null ? null : n.property) && s.getAttribute("http-equiv") === (n.httpEquiv == null ? null : n.httpEquiv) && s.getAttribute("charset") === (n.charSet == null ? null : n.charSet)) {
                                                h.splice(y, 1);
                                                break t
                                            }
                                    }
                                    s = i.createElement(l),
                                    Pe(s, l, n),
                                    i.head.appendChild(s);
                                    break;
                                default:
                                    throw Error(o(468, l))
                                }
                                s[$e] = e,
                                Ze(s),
                                l = s
                            }
                            e.stateNode = l
                        } else
                            Mh(i, e.type, e.stateNode);
                    else
                        e.stateNode = Rh(i, l, e.memoizedProps);
                else
                    s !== l ? (s === null ? n.stateNode !== null && (n = n.stateNode,
                    n.parentNode.removeChild(n)) : s.count--,
                    l === null ? Mh(i, e.type, e.stateNode) : Rh(i, l, e.memoizedProps)) : l === null && e.stateNode !== null && ps(e, e.memoizedProps, n.memoizedProps)
            }
            break;
        case 27:
            rt(t, e),
            st(e),
            l & 512 && (Qe || n === null || qt(n, n.return)),
            n !== null && l & 4 && ps(e, e.memoizedProps, n.memoizedProps);
            break;
        case 5:
            if (rt(t, e),
            st(e),
            l & 512 && (Qe || n === null || qt(n, n.return)),
            e.flags & 32) {
                i = e.stateNode;
                try {
                    ol(i, "")
                } catch (F) {
                    Te(e, e.return, F)
                }
            }
            l & 4 && e.stateNode != null && (i = e.memoizedProps,
            ps(e, i, n !== null ? n.memoizedProps : i)),
            l & 1024 && (bs = !0);
            break;
        case 6:
            if (rt(t, e),
            st(e),
            l & 4) {
                if (e.stateNode === null)
                    throw Error(o(162));
                l = e.memoizedProps,
                n = e.stateNode;
                try {
                    n.nodeValue = l
                } catch (F) {
                    Te(e, e.return, F)
                }
            }
            break;
        case 3:
            if (ou = null,
            i = Dt,
            Dt = ru(t.containerInfo),
            rt(t, e),
            Dt = i,
            st(e),
            l & 4 && n !== null && n.memoizedState.isDehydrated)
                try {
                    Gl(t.containerInfo)
                } catch (F) {
                    Te(e, e.return, F)
                }
            bs && (bs = !1,
            Md(e));
            break;
        case 4:
            l = Dt,
            Dt = ru(e.stateNode.containerInfo),
            rt(t, e),
            st(e),
            Dt = l;
            break;
        case 12:
            rt(t, e),
            st(e);
            break;
        case 31:
            rt(t, e),
            st(e),
            l & 4 && (l = e.updateQueue,
            l !== null && (e.updateQueue = null,
            Ki(e, l)));
            break;
        case 13:
            rt(t, e),
            st(e),
            e.child.flags & 8192 && e.memoizedState !== null != (n !== null && n.memoizedState !== null) && ($i = ft()),
            l & 4 && (l = e.updateQueue,
            l !== null && (e.updateQueue = null,
            Ki(e, l)));
            break;
        case 22:
            i = e.memoizedState !== null;
            var _ = n !== null && n.memoizedState !== null
              , M = tn
              , H = Qe;
            if (tn = M || i,
            Qe = H || _,
            rt(t, e),
            Qe = H,
            tn = M,
            st(e),
            l & 8192)
                e: for (t = e.stateNode,
                t._visibility = i ? t._visibility & -2 : t._visibility | 1,
                i && (n === null || _ || tn || Qe || tl(e)),
                n = null,
                t = e; ; ) {
                    if (t.tag === 5 || t.tag === 26) {
                        if (n === null) {
                            _ = n = t;
                            try {
                                if (s = _.stateNode,
                                i)
                                    h = s.style,
                                    typeof h.setProperty == "function" ? h.setProperty("display", "none", "important") : h.display = "none";
                                else {
                                    y = _.stateNode;
                                    var Y = _.memoizedProps.style
                                      , z = Y != null && Y.hasOwnProperty("display") ? Y.display : null;
                                    y.style.display = z == null || typeof z == "boolean" ? "" : ("" + z).trim()
                                }
                            } catch (F) {
                                Te(_, _.return, F)
                            }
                        }
                    } else if (t.tag === 6) {
                        if (n === null) {
                            _ = t;
                            try {
                                _.stateNode.nodeValue = i ? "" : _.memoizedProps
                            } catch (F) {
                                Te(_, _.return, F)
                            }
                        }
                    } else if (t.tag === 18) {
                        if (n === null) {
                            _ = t;
                            try {
                                var D = _.stateNode;
                                i ? xh(D, !0) : xh(_.stateNode, !1)
                            } catch (F) {
                                Te(_, _.return, F)
                            }
                        }
                    } else if ((t.tag !== 22 && t.tag !== 23 || t.memoizedState === null || t === e) && t.child !== null) {
                        t.child.return = t,
                        t = t.child;
                        continue
                    }
                    if (t === e)
                        break e;
                    for (; t.sibling === null; ) {
                        if (t.return === null || t.return === e)
                            break e;
                        n === t && (n = null),
                        t = t.return
                    }
                    n === t && (n = null),
                    t.sibling.return = t.return,
                    t = t.sibling
                }
            l & 4 && (l = e.updateQueue,
            l !== null && (n = l.retryQueue,
            n !== null && (l.retryQueue = null,
            Ki(e, n))));
            break;
        case 19:
            rt(t, e),
            st(e),
            l & 4 && (l = e.updateQueue,
            l !== null && (e.updateQueue = null,
            Ki(e, l)));
            break;
        case 30:
            break;
        case 21:
            break;
        default:
            rt(t, e),
            st(e)
        }
    }
    function st(e) {
        var t = e.flags;
        if (t & 2) {
            try {
                for (var n, l = e.return; l !== null; ) {
                    if (Ed(l)) {
                        n = l;
                        break
                    }
                    l = l.return
                }
                if (n == null)
                    throw Error(o(160));
                switch (n.tag) {
                case 27:
                    var i = n.stateNode
                      , s = ys(e);
                    Zi(e, s, i);
                    break;
                case 5:
                    var h = n.stateNode;
                    n.flags & 32 && (ol(h, ""),
                    n.flags &= -33);
                    var y = ys(e);
                    Zi(e, y, h);
                    break;
                case 3:
                case 4:
                    var _ = n.stateNode.containerInfo
                      , M = ys(e);
                    vs(e, M, _);
                    break;
                default:
                    throw Error(o(161))
                }
            } catch (H) {
                Te(e, e.return, H)
            }
            e.flags &= -3
        }
        t & 4096 && (e.flags &= -4097)
    }
    function Md(e) {
        if (e.subtreeFlags & 1024)
            for (e = e.child; e !== null; ) {
                var t = e;
                Md(t),
                t.tag === 5 && t.flags & 1024 && t.stateNode.reset(),
                e = e.sibling
            }
    }
    function ln(e, t) {
        if (t.subtreeFlags & 8772)
            for (t = t.child; t !== null; )
                Cd(e, t.alternate, t),
                t = t.sibling
    }
    function tl(e) {
        for (e = e.child; e !== null; ) {
            var t = e;
            switch (t.tag) {
            case 0:
            case 11:
            case 14:
            case 15:
                Cn(4, t, t.return),
                tl(t);
                break;
            case 1:
                qt(t, t.return);
                var n = t.stateNode;
                typeof n.componentWillUnmount == "function" && xd(t, t.return, n),
                tl(t);
                break;
            case 27:
                za(t.stateNode);
            case 26:
            case 5:
                qt(t, t.return),
                tl(t);
                break;
            case 22:
                t.memoizedState === null && tl(t);
                break;
            case 30:
                tl(t);
                break;
            default:
                tl(t)
            }
            e = e.sibling
        }
    }
    function an(e, t, n) {
        for (n = n && (t.subtreeFlags & 8772) !== 0,
        t = t.child; t !== null; ) {
            var l = t.alternate
              , i = e
              , s = t
              , h = s.flags;
            switch (s.tag) {
            case 0:
            case 11:
            case 15:
                an(i, s, n),
                Ea(4, s);
                break;
            case 1:
                if (an(i, s, n),
                l = s,
                i = l.stateNode,
                typeof i.componentDidMount == "function")
                    try {
                        i.componentDidMount()
                    } catch (M) {
                        Te(l, l.return, M)
                    }
                if (l = s,
                i = l.updateQueue,
                i !== null) {
                    var y = l.stateNode;
                    try {
                        var _ = i.shared.hiddenCallbacks;
                        if (_ !== null)
                            for (i.shared.hiddenCallbacks = null,
                            i = 0; i < _.length; i++)
                                sf(_[i], y)
                    } catch (M) {
                        Te(l, l.return, M)
                    }
                }
                n && h & 64 && bd(s),
                _a(s, s.return);
                break;
            case 27:
                _d(s);
            case 26:
            case 5:
                an(i, s, n),
                n && l === null && h & 4 && Sd(s),
                _a(s, s.return);
                break;
            case 12:
                an(i, s, n);
                break;
            case 31:
                an(i, s, n),
                n && h & 4 && Ad(i, s);
                break;
            case 13:
                an(i, s, n),
                n && h & 4 && Rd(i, s);
                break;
            case 22:
                s.memoizedState === null && an(i, s, n),
                _a(s, s.return);
                break;
            case 30:
                break;
            default:
                an(i, s, n)
            }
            t = t.sibling
        }
    }
    function xs(e, t) {
        var n = null;
        e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool),
        e = null,
        t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool),
        e !== n && (e != null && e.refCount++,
        n != null && oa(n))
    }
    function Ss(e, t) {
        e = null,
        t.alternate !== null && (e = t.alternate.memoizedState.cache),
        t = t.memoizedState.cache,
        t !== e && (t.refCount++,
        e != null && oa(e))
    }
    function jt(e, t, n, l) {
        if (t.subtreeFlags & 10256)
            for (t = t.child; t !== null; )
                zd(e, t, n, l),
                t = t.sibling
    }
    function zd(e, t, n, l) {
        var i = t.flags;
        switch (t.tag) {
        case 0:
        case 11:
        case 15:
            jt(e, t, n, l),
            i & 2048 && Ea(9, t);
            break;
        case 1:
            jt(e, t, n, l);
            break;
        case 3:
            jt(e, t, n, l),
            i & 2048 && (e = null,
            t.alternate !== null && (e = t.alternate.memoizedState.cache),
            t = t.memoizedState.cache,
            t !== e && (t.refCount++,
            e != null && oa(e)));
            break;
        case 12:
            if (i & 2048) {
                jt(e, t, n, l),
                e = t.stateNode;
                try {
                    var s = t.memoizedProps
                      , h = s.id
                      , y = s.onPostCommit;
                    typeof y == "function" && y(h, t.alternate === null ? "mount" : "update", e.passiveEffectDuration, -0)
                } catch (_) {
                    Te(t, t.return, _)
                }
            } else
                jt(e, t, n, l);
            break;
        case 31:
            jt(e, t, n, l);
            break;
        case 13:
            jt(e, t, n, l);
            break;
        case 23:
            break;
        case 22:
            s = t.stateNode,
            h = t.alternate,
            t.memoizedState !== null ? s._visibility & 2 ? jt(e, t, n, l) : wa(e, t) : s._visibility & 2 ? jt(e, t, n, l) : (s._visibility |= 2,
            Rl(e, t, n, l, (t.subtreeFlags & 10256) !== 0 || !1)),
            i & 2048 && xs(h, t);
            break;
        case 24:
            jt(e, t, n, l),
            i & 2048 && Ss(t.alternate, t);
            break;
        default:
            jt(e, t, n, l)
        }
    }
    function Rl(e, t, n, l, i) {
        for (i = i && ((t.subtreeFlags & 10256) !== 0 || !1),
        t = t.child; t !== null; ) {
            var s = e
              , h = t
              , y = n
              , _ = l
              , M = h.flags;
            switch (h.tag) {
            case 0:
            case 11:
            case 15:
                Rl(s, h, y, _, i),
                Ea(8, h);
                break;
            case 23:
                break;
            case 22:
                var H = h.stateNode;
                h.memoizedState !== null ? H._visibility & 2 ? Rl(s, h, y, _, i) : wa(s, h) : (H._visibility |= 2,
                Rl(s, h, y, _, i)),
                i && M & 2048 && xs(h.alternate, h);
                break;
            case 24:
                Rl(s, h, y, _, i),
                i && M & 2048 && Ss(h.alternate, h);
                break;
            default:
                Rl(s, h, y, _, i)
            }
            t = t.sibling
        }
    }
    function wa(e, t) {
        if (t.subtreeFlags & 10256)
            for (t = t.child; t !== null; ) {
                var n = e
                  , l = t
                  , i = l.flags;
                switch (l.tag) {
                case 22:
                    wa(n, l),
                    i & 2048 && xs(l.alternate, l);
                    break;
                case 24:
                    wa(n, l),
                    i & 2048 && Ss(l.alternate, l);
                    break;
                default:
                    wa(n, l)
                }
                t = t.sibling
            }
    }
    var Ca = 8192;
    function Nl(e, t, n) {
        if (e.subtreeFlags & Ca)
            for (e = e.child; e !== null; )
                Ld(e, t, n),
                e = e.sibling
    }
    function Ld(e, t, n) {
        switch (e.tag) {
        case 26:
            Nl(e, t, n),
            e.flags & Ca && e.memoizedState !== null && a0(n, Dt, e.memoizedState, e.memoizedProps);
            break;
        case 5:
            Nl(e, t, n);
            break;
        case 3:
        case 4:
            var l = Dt;
            Dt = ru(e.stateNode.containerInfo),
            Nl(e, t, n),
            Dt = l;
            break;
        case 22:
            e.memoizedState === null && (l = e.alternate,
            l !== null && l.memoizedState !== null ? (l = Ca,
            Ca = 16777216,
            Nl(e, t, n),
            Ca = l) : Nl(e, t, n));
            break;
        default:
            Nl(e, t, n)
        }
    }
    function Dd(e) {
        var t = e.alternate;
        if (t !== null && (e = t.child,
        e !== null)) {
            t.child = null;
            do
                t = e.sibling,
                e.sibling = null,
                e = t;
            while (e !== null)
        }
    }
    function Oa(e) {
        var t = e.deletions;
        if ((e.flags & 16) !== 0) {
            if (t !== null)
                for (var n = 0; n < t.length; n++) {
                    var l = t[n];
                    Ke = l,
                    Ud(l, e)
                }
            Dd(e)
        }
        if (e.subtreeFlags & 10256)
            for (e = e.child; e !== null; )
                jd(e),
                e = e.sibling
    }
    function jd(e) {
        switch (e.tag) {
        case 0:
        case 11:
        case 15:
            Oa(e),
            e.flags & 2048 && Cn(9, e, e.return);
            break;
        case 3:
            Oa(e);
            break;
        case 12:
            Oa(e);
            break;
        case 22:
            var t = e.stateNode;
            e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3,
            Ji(e)) : Oa(e);
            break;
        default:
            Oa(e)
        }
    }
    function Ji(e) {
        var t = e.deletions;
        if ((e.flags & 16) !== 0) {
            if (t !== null)
                for (var n = 0; n < t.length; n++) {
                    var l = t[n];
                    Ke = l,
                    Ud(l, e)
                }
            Dd(e)
        }
        for (e = e.child; e !== null; ) {
            switch (t = e,
            t.tag) {
            case 0:
            case 11:
            case 15:
                Cn(8, t, t.return),
                Ji(t);
                break;
            case 22:
                n = t.stateNode,
                n._visibility & 2 && (n._visibility &= -3,
                Ji(t));
                break;
            default:
                Ji(t)
            }
            e = e.sibling
        }
    }
    function Ud(e, t) {
        for (; Ke !== null; ) {
            var n = Ke;
            switch (n.tag) {
            case 0:
            case 11:
            case 15:
                Cn(8, n, t);
                break;
            case 23:
            case 22:
                if (n.memoizedState !== null && n.memoizedState.cachePool !== null) {
                    var l = n.memoizedState.cachePool.pool;
                    l != null && l.refCount++
                }
                break;
            case 24:
                oa(n.memoizedState.cache)
            }
            if (l = n.child,
            l !== null)
                l.return = n,
                Ke = l;
            else
                e: for (n = e; Ke !== null; ) {
                    l = Ke;
                    var i = l.sibling
                      , s = l.return;
                    if (Od(l),
                    l === n) {
                        Ke = null;
                        break e
                    }
                    if (i !== null) {
                        i.return = s,
                        Ke = i;
                        break e
                    }
                    Ke = s
                }
        }
    }
    var by = {
        getCacheForType: function(e) {
            var t = We(Ge)
              , n = t.data.get(e);
            return n === void 0 && (n = e(),
            t.data.set(e, n)),
            n
        },
        cacheSignal: function() {
            return We(Ge).controller.signal
        }
    }
      , xy = typeof WeakMap == "function" ? WeakMap : Map
      , Se = 0
      , Me = null
      , de = null
      , me = 0
      , Oe = 0
      , vt = null
      , On = !1
      , Ml = !1
      , Es = !1
      , un = 0
      , Ue = 0
      , Tn = 0
      , nl = 0
      , _s = 0
      , bt = 0
      , zl = 0
      , Ta = null
      , ot = null
      , ws = !1
      , $i = 0
      , Hd = 0
      , Fi = 1 / 0
      , Wi = null
      , An = null
      , Xe = 0
      , Rn = null
      , Ll = null
      , rn = 0
      , Cs = 0
      , Os = null
      , Bd = null
      , Aa = 0
      , Ts = null;
    function xt() {
        return (Se & 2) !== 0 && me !== 0 ? me & -me : j.T !== null ? Ls() : Po()
    }
    function qd() {
        if (bt === 0)
            if ((me & 536870912) === 0 || ye) {
                var e = ii;
                ii <<= 1,
                (ii & 3932160) === 0 && (ii = 262144),
                bt = e
            } else
                bt = 536870912;
        return e = pt.current,
        e !== null && (e.flags |= 32),
        bt
    }
    function ct(e, t, n) {
        (e === Me && (Oe === 2 || Oe === 9) || e.cancelPendingCommit !== null) && (Dl(e, 0),
        Nn(e, me, bt, !1)),
        $l(e, n),
        ((Se & 2) === 0 || e !== Me) && (e === Me && ((Se & 2) === 0 && (nl |= n),
        Ue === 4 && Nn(e, me, bt, !1)),
        Gt(e))
    }
    function Gd(e, t, n) {
        if ((Se & 6) !== 0)
            throw Error(o(327));
        var l = !n && (t & 127) === 0 && (t & e.expiredLanes) === 0 || Jl(e, t)
          , i = l ? _y(e, t) : Rs(e, t, !0)
          , s = l;
        do {
            if (i === 0) {
                Ml && !l && Nn(e, t, 0, !1);
                break
            } else {
                if (n = e.current.alternate,
                s && !Sy(n)) {
                    i = Rs(e, t, !1),
                    s = !1;
                    continue
                }
                if (i === 2) {
                    if (s = t,
                    e.errorRecoveryDisabledLanes & s)
                        var h = 0;
                    else
                        h = e.pendingLanes & -536870913,
                        h = h !== 0 ? h : h & 536870912 ? 536870912 : 0;
                    if (h !== 0) {
                        t = h;
                        e: {
                            var y = e;
                            i = Ta;
                            var _ = y.current.memoizedState.isDehydrated;
                            if (_ && (Dl(y, h).flags |= 256),
                            h = Rs(y, h, !1),
                            h !== 2) {
                                if (Es && !_) {
                                    y.errorRecoveryDisabledLanes |= s,
                                    nl |= s,
                                    i = 4;
                                    break e
                                }
                                s = ot,
                                ot = i,
                                s !== null && (ot === null ? ot = s : ot.push.apply(ot, s))
                            }
                            i = h
                        }
                        if (s = !1,
                        i !== 2)
                            continue
                    }
                }
                if (i === 1) {
                    Dl(e, 0),
                    Nn(e, t, 0, !0);
                    break
                }
                e: {
                    switch (l = e,
                    s = i,
                    s) {
                    case 0:
                    case 1:
                        throw Error(o(345));
                    case 4:
                        if ((t & 4194048) !== t)
                            break;
                    case 6:
                        Nn(l, t, bt, !On);
                        break e;
                    case 2:
                        ot = null;
                        break;
                    case 3:
                    case 5:
                        break;
                    default:
                        throw Error(o(329))
                    }
                    if ((t & 62914560) === t && (i = $i + 300 - ft(),
                    10 < i)) {
                        if (Nn(l, t, bt, !On),
                        ri(l, 0, !0) !== 0)
                            break e;
                        rn = t,
                        l.timeoutHandle = yh(Yd.bind(null, l, n, ot, Wi, ws, t, bt, nl, zl, On, s, "Throttled", -0, 0), i);
                        break e
                    }
                    Yd(l, n, ot, Wi, ws, t, bt, nl, zl, On, s, null, -0, 0)
                }
            }
            break
        } while (!0);
        Gt(e)
    }
    function Yd(e, t, n, l, i, s, h, y, _, M, H, Y, z, D) {
        if (e.timeoutHandle = -1,
        Y = t.subtreeFlags,
        Y & 8192 || (Y & 16785408) === 16785408) {
            Y = {
                stylesheets: null,
                count: 0,
                imgCount: 0,
                imgBytes: 0,
                suspenseyImages: [],
                waitingForImages: !0,
                waitingForViewTransition: !1,
                unsuspend: kt
            },
            Ld(t, s, Y);
            var F = (s & 62914560) === s ? $i - ft() : (s & 4194048) === s ? Hd - ft() : 0;
            if (F = i0(Y, F),
            F !== null) {
                rn = s,
                e.cancelPendingCommit = F($d.bind(null, e, t, s, n, l, i, h, y, _, H, Y, null, z, D)),
                Nn(e, s, h, !M);
                return
            }
        }
        $d(e, t, s, n, l, i, h, y, _)
    }
    function Sy(e) {
        for (var t = e; ; ) {
            var n = t.tag;
            if ((n === 0 || n === 11 || n === 15) && t.flags & 16384 && (n = t.updateQueue,
            n !== null && (n = n.stores,
            n !== null)))
                for (var l = 0; l < n.length; l++) {
                    var i = n[l]
                      , s = i.getSnapshot;
                    i = i.value;
                    try {
                        if (!mt(s(), i))
                            return !1
                    } catch {
                        return !1
                    }
                }
            if (n = t.child,
            t.subtreeFlags & 16384 && n !== null)
                n.return = t,
                t = n;
            else {
                if (t === e)
                    break;
                for (; t.sibling === null; ) {
                    if (t.return === null || t.return === e)
                        return !0;
                    t = t.return
                }
                t.sibling.return = t.return,
                t = t.sibling
            }
        }
        return !0
    }
    function Nn(e, t, n, l) {
        t &= ~_s,
        t &= ~nl,
        e.suspendedLanes |= t,
        e.pingedLanes &= ~t,
        l && (e.warmLanes |= t),
        l = e.expirationTimes;
        for (var i = t; 0 < i; ) {
            var s = 31 - ht(i)
              , h = 1 << s;
            l[s] = -1,
            i &= ~h
        }
        n !== 0 && Fo(e, n, t)
    }
    function Ii() {
        return (Se & 6) === 0 ? (Ra(0),
        !1) : !0
    }
    function As() {
        if (de !== null) {
            if (Oe === 0)
                var e = de.return;
            else
                e = de,
                $t = Kn = null,
                Xr(e),
                wl = null,
                fa = 0,
                e = de;
            for (; e !== null; )
                vd(e.alternate, e),
                e = e.return;
            de = null
        }
    }
    function Dl(e, t) {
        var n = e.timeoutHandle;
        n !== -1 && (e.timeoutHandle = -1,
        Yy(n)),
        n = e.cancelPendingCommit,
        n !== null && (e.cancelPendingCommit = null,
        n()),
        rn = 0,
        As(),
        Me = e,
        de = n = Kt(e.current, null),
        me = t,
        Oe = 0,
        vt = null,
        On = !1,
        Ml = Jl(e, t),
        Es = !1,
        zl = bt = _s = nl = Tn = Ue = 0,
        ot = Ta = null,
        ws = !1,
        (t & 8) !== 0 && (t |= t & 32);
        var l = e.entangledLanes;
        if (l !== 0)
            for (e = e.entanglements,
            l &= t; 0 < l; ) {
                var i = 31 - ht(l)
                  , s = 1 << i;
                t |= e[i],
                l &= ~s
            }
        return un = t,
        bi(),
        n
    }
    function Vd(e, t) {
        re = null,
        j.H = ba,
        t === _l || t === Ti ? (t = lf(),
        Oe = 3) : t === zr ? (t = lf(),
        Oe = 4) : Oe = t === us ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1,
        vt = t,
        de === null && (Ue = 1,
        Yi(e, wt(t, e.current)))
    }
    function Qd() {
        var e = pt.current;
        return e === null ? !0 : (me & 4194048) === me ? At === null : (me & 62914560) === me || (me & 536870912) !== 0 ? e === At : !1
    }
    function Xd() {
        var e = j.H;
        return j.H = ba,
        e === null ? ba : e
    }
    function kd() {
        var e = j.A;
        return j.A = by,
        e
    }
    function Pi() {
        Ue = 4,
        On || (me & 4194048) !== me && pt.current !== null || (Ml = !0),
        (Tn & 134217727) === 0 && (nl & 134217727) === 0 || Me === null || Nn(Me, me, bt, !1)
    }
    function Rs(e, t, n) {
        var l = Se;
        Se |= 2;
        var i = Xd()
          , s = kd();
        (Me !== e || me !== t) && (Wi = null,
        Dl(e, t)),
        t = !1;
        var h = Ue;
        e: do
            try {
                if (Oe !== 0 && de !== null) {
                    var y = de
                      , _ = vt;
                    switch (Oe) {
                    case 8:
                        As(),
                        h = 6;
                        break e;
                    case 3:
                    case 2:
                    case 9:
                    case 6:
                        pt.current === null && (t = !0);
                        var M = Oe;
                        if (Oe = 0,
                        vt = null,
                        jl(e, y, _, M),
                        n && Ml) {
                            h = 0;
                            break e
                        }
                        break;
                    default:
                        M = Oe,
                        Oe = 0,
                        vt = null,
                        jl(e, y, _, M)
                    }
                }
                Ey(),
                h = Ue;
                break
            } catch (H) {
                Vd(e, H)
            }
        while (!0);
        return t && e.shellSuspendCounter++,
        $t = Kn = null,
        Se = l,
        j.H = i,
        j.A = s,
        de === null && (Me = null,
        me = 0,
        bi()),
        h
    }
    function Ey() {
        for (; de !== null; )
            Zd(de)
    }
    function _y(e, t) {
        var n = Se;
        Se |= 2;
        var l = Xd()
          , i = kd();
        Me !== e || me !== t ? (Wi = null,
        Fi = ft() + 500,
        Dl(e, t)) : Ml = Jl(e, t);
        e: do
            try {
                if (Oe !== 0 && de !== null) {
                    t = de;
                    var s = vt;
                    t: switch (Oe) {
                    case 1:
                        Oe = 0,
                        vt = null,
                        jl(e, t, s, 1);
                        break;
                    case 2:
                    case 9:
                        if (tf(s)) {
                            Oe = 0,
                            vt = null,
                            Kd(t);
                            break
                        }
                        t = function() {
                            Oe !== 2 && Oe !== 9 || Me !== e || (Oe = 7),
                            Gt(e)
                        }
                        ,
                        s.then(t, t);
                        break e;
                    case 3:
                        Oe = 7;
                        break e;
                    case 4:
                        Oe = 5;
                        break e;
                    case 7:
                        tf(s) ? (Oe = 0,
                        vt = null,
                        Kd(t)) : (Oe = 0,
                        vt = null,
                        jl(e, t, s, 7));
                        break;
                    case 5:
                        var h = null;
                        switch (de.tag) {
                        case 26:
                            h = de.memoizedState;
                        case 5:
                        case 27:
                            var y = de;
                            if (h ? zh(h) : y.stateNode.complete) {
                                Oe = 0,
                                vt = null;
                                var _ = y.sibling;
                                if (_ !== null)
                                    de = _;
                                else {
                                    var M = y.return;
                                    M !== null ? (de = M,
                                    eu(M)) : de = null
                                }
                                break t
                            }
                        }
                        Oe = 0,
                        vt = null,
                        jl(e, t, s, 5);
                        break;
                    case 6:
                        Oe = 0,
                        vt = null,
                        jl(e, t, s, 6);
                        break;
                    case 8:
                        As(),
                        Ue = 6;
                        break e;
                    default:
                        throw Error(o(462))
                    }
                }
                wy();
                break
            } catch (H) {
                Vd(e, H)
            }
        while (!0);
        return $t = Kn = null,
        j.H = l,
        j.A = i,
        Se = n,
        de !== null ? 0 : (Me = null,
        me = 0,
        bi(),
        Ue)
    }
    function wy() {
        for (; de !== null && !Kg(); )
            Zd(de)
    }
    function Zd(e) {
        var t = pd(e.alternate, e, un);
        e.memoizedProps = e.pendingProps,
        t === null ? eu(e) : de = t
    }
    function Kd(e) {
        var t = e
          , n = t.alternate;
        switch (t.tag) {
        case 15:
        case 0:
            t = cd(n, t, t.pendingProps, t.type, void 0, me);
            break;
        case 11:
            t = cd(n, t, t.pendingProps, t.type.render, t.ref, me);
            break;
        case 5:
            Xr(t);
        default:
            vd(n, t),
            t = de = Xc(t, un),
            t = pd(n, t, un)
        }
        e.memoizedProps = e.pendingProps,
        t === null ? eu(e) : de = t
    }
    function jl(e, t, n, l) {
        $t = Kn = null,
        Xr(t),
        wl = null,
        fa = 0;
        var i = t.return;
        try {
            if (dy(e, i, t, n, me)) {
                Ue = 1,
                Yi(e, wt(n, e.current)),
                de = null;
                return
            }
        } catch (s) {
            if (i !== null)
                throw de = i,
                s;
            Ue = 1,
            Yi(e, wt(n, e.current)),
            de = null;
            return
        }
        t.flags & 32768 ? (ye || l === 1 ? e = !0 : Ml || (me & 536870912) !== 0 ? e = !1 : (On = e = !0,
        (l === 2 || l === 9 || l === 3 || l === 6) && (l = pt.current,
        l !== null && l.tag === 13 && (l.flags |= 16384))),
        Jd(t, e)) : eu(t)
    }
    function eu(e) {
        var t = e;
        do {
            if ((t.flags & 32768) !== 0) {
                Jd(t, On);
                return
            }
            e = t.return;
            var n = gy(t.alternate, t, un);
            if (n !== null) {
                de = n;
                return
            }
            if (t = t.sibling,
            t !== null) {
                de = t;
                return
            }
            de = t = e
        } while (t !== null);
        Ue === 0 && (Ue = 5)
    }
    function Jd(e, t) {
        do {
            var n = py(e.alternate, e);
            if (n !== null) {
                n.flags &= 32767,
                de = n;
                return
            }
            if (n = e.return,
            n !== null && (n.flags |= 32768,
            n.subtreeFlags = 0,
            n.deletions = null),
            !t && (e = e.sibling,
            e !== null)) {
                de = e;
                return
            }
            de = e = n
        } while (e !== null);
        Ue = 6,
        de = null
    }
    function $d(e, t, n, l, i, s, h, y, _) {
        e.cancelPendingCommit = null;
        do
            tu();
        while (Xe !== 0);
        if ((Se & 6) !== 0)
            throw Error(o(327));
        if (t !== null) {
            if (t === e.current)
                throw Error(o(177));
            if (s = t.lanes | t.childLanes,
            s |= yr,
            lp(e, n, s, h, y, _),
            e === Me && (de = Me = null,
            me = 0),
            Ll = t,
            Rn = e,
            rn = n,
            Cs = s,
            Os = i,
            Bd = l,
            (t.subtreeFlags & 10256) !== 0 || (t.flags & 10256) !== 0 ? (e.callbackNode = null,
            e.callbackPriority = 0,
            Ay(li, function() {
                return eh(),
                null
            })) : (e.callbackNode = null,
            e.callbackPriority = 0),
            l = (t.flags & 13878) !== 0,
            (t.subtreeFlags & 13878) !== 0 || l) {
                l = j.T,
                j.T = null,
                i = X.p,
                X.p = 2,
                h = Se,
                Se |= 4;
                try {
                    yy(e, t, n)
                } finally {
                    Se = h,
                    X.p = i,
                    j.T = l
                }
            }
            Xe = 1,
            Fd(),
            Wd(),
            Id()
        }
    }
    function Fd() {
        if (Xe === 1) {
            Xe = 0;
            var e = Rn
              , t = Ll
              , n = (t.flags & 13878) !== 0;
            if ((t.subtreeFlags & 13878) !== 0 || n) {
                n = j.T,
                j.T = null;
                var l = X.p;
                X.p = 2;
                var i = Se;
                Se |= 4;
                try {
                    Nd(t, e);
                    var s = Ys
                      , h = jc(e.containerInfo)
                      , y = s.focusedElem
                      , _ = s.selectionRange;
                    if (h !== y && y && y.ownerDocument && Dc(y.ownerDocument.documentElement, y)) {
                        if (_ !== null && dr(y)) {
                            var M = _.start
                              , H = _.end;
                            if (H === void 0 && (H = M),
                            "selectionStart"in y)
                                y.selectionStart = M,
                                y.selectionEnd = Math.min(H, y.value.length);
                            else {
                                var Y = y.ownerDocument || document
                                  , z = Y && Y.defaultView || window;
                                if (z.getSelection) {
                                    var D = z.getSelection()
                                      , F = y.textContent.length
                                      , ne = Math.min(_.start, F)
                                      , Ne = _.end === void 0 ? ne : Math.min(_.end, F);
                                    !D.extend && ne > Ne && (h = Ne,
                                    Ne = ne,
                                    ne = h);
                                    var R = Lc(y, ne)
                                      , O = Lc(y, Ne);
                                    if (R && O && (D.rangeCount !== 1 || D.anchorNode !== R.node || D.anchorOffset !== R.offset || D.focusNode !== O.node || D.focusOffset !== O.offset)) {
                                        var N = Y.createRange();
                                        N.setStart(R.node, R.offset),
                                        D.removeAllRanges(),
                                        ne > Ne ? (D.addRange(N),
                                        D.extend(O.node, O.offset)) : (N.setEnd(O.node, O.offset),
                                        D.addRange(N))
                                    }
                                }
                            }
                        }
                        for (Y = [],
                        D = y; D = D.parentNode; )
                            D.nodeType === 1 && Y.push({
                                element: D,
                                left: D.scrollLeft,
                                top: D.scrollTop
                            });
                        for (typeof y.focus == "function" && y.focus(),
                        y = 0; y < Y.length; y++) {
                            var G = Y[y];
                            G.element.scrollLeft = G.left,
                            G.element.scrollTop = G.top
                        }
                    }
                    hu = !!Gs,
                    Ys = Gs = null
                } finally {
                    Se = i,
                    X.p = l,
                    j.T = n
                }
            }
            e.current = t,
            Xe = 2
        }
    }
    function Wd() {
        if (Xe === 2) {
            Xe = 0;
            var e = Rn
              , t = Ll
              , n = (t.flags & 8772) !== 0;
            if ((t.subtreeFlags & 8772) !== 0 || n) {
                n = j.T,
                j.T = null;
                var l = X.p;
                X.p = 2;
                var i = Se;
                Se |= 4;
                try {
                    Cd(e, t.alternate, t)
                } finally {
                    Se = i,
                    X.p = l,
                    j.T = n
                }
            }
            Xe = 3
        }
    }
    function Id() {
        if (Xe === 4 || Xe === 3) {
            Xe = 0,
            Jg();
            var e = Rn
              , t = Ll
              , n = rn
              , l = Bd;
            (t.subtreeFlags & 10256) !== 0 || (t.flags & 10256) !== 0 ? Xe = 5 : (Xe = 0,
            Ll = Rn = null,
            Pd(e, e.pendingLanes));
            var i = e.pendingLanes;
            if (i === 0 && (An = null),
            Ku(n),
            t = t.stateNode,
            dt && typeof dt.onCommitFiberRoot == "function")
                try {
                    dt.onCommitFiberRoot(Kl, t, void 0, (t.current.flags & 128) === 128)
                } catch {}
            if (l !== null) {
                t = j.T,
                i = X.p,
                X.p = 2,
                j.T = null;
                try {
                    for (var s = e.onRecoverableError, h = 0; h < l.length; h++) {
                        var y = l[h];
                        s(y.value, {
                            componentStack: y.stack
                        })
                    }
                } finally {
                    j.T = t,
                    X.p = i
                }
            }
            (rn & 3) !== 0 && tu(),
            Gt(e),
            i = e.pendingLanes,
            (n & 261930) !== 0 && (i & 42) !== 0 ? e === Ts ? Aa++ : (Aa = 0,
            Ts = e) : Aa = 0,
            Ra(0)
        }
    }
    function Pd(e, t) {
        (e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache,
        t != null && (e.pooledCache = null,
        oa(t)))
    }
    function tu() {
        return Fd(),
        Wd(),
        Id(),
        eh()
    }
    function eh() {
        if (Xe !== 5)
            return !1;
        var e = Rn
          , t = Cs;
        Cs = 0;
        var n = Ku(rn)
          , l = j.T
          , i = X.p;
        try {
            X.p = 32 > n ? 32 : n,
            j.T = null,
            n = Os,
            Os = null;
            var s = Rn
              , h = rn;
            if (Xe = 0,
            Ll = Rn = null,
            rn = 0,
            (Se & 6) !== 0)
                throw Error(o(331));
            var y = Se;
            if (Se |= 4,
            jd(s.current),
            zd(s, s.current, h, n),
            Se = y,
            Ra(0, !1),
            dt && typeof dt.onPostCommitFiberRoot == "function")
                try {
                    dt.onPostCommitFiberRoot(Kl, s)
                } catch {}
            return !0
        } finally {
            X.p = i,
            j.T = l,
            Pd(e, t)
        }
    }
    function th(e, t, n) {
        t = wt(n, t),
        t = is(e.stateNode, t, 2),
        e = En(e, t, 2),
        e !== null && ($l(e, 2),
        Gt(e))
    }
    function Te(e, t, n) {
        if (e.tag === 3)
            th(e, e, n);
        else
            for (; t !== null; ) {
                if (t.tag === 3) {
                    th(t, e, n);
                    break
                } else if (t.tag === 1) {
                    var l = t.stateNode;
                    if (typeof t.type.getDerivedStateFromError == "function" || typeof l.componentDidCatch == "function" && (An === null || !An.has(l))) {
                        e = wt(n, e),
                        n = nd(2),
                        l = En(t, n, 2),
                        l !== null && (ld(n, l, t, e),
                        $l(l, 2),
                        Gt(l));
                        break
                    }
                }
                t = t.return
            }
    }
    function Ns(e, t, n) {
        var l = e.pingCache;
        if (l === null) {
            l = e.pingCache = new xy;
            var i = new Set;
            l.set(t, i)
        } else
            i = l.get(t),
            i === void 0 && (i = new Set,
            l.set(t, i));
        i.has(n) || (Es = !0,
        i.add(n),
        e = Cy.bind(null, e, t, n),
        t.then(e, e))
    }
    function Cy(e, t, n) {
        var l = e.pingCache;
        l !== null && l.delete(t),
        e.pingedLanes |= e.suspendedLanes & n,
        e.warmLanes &= ~n,
        Me === e && (me & n) === n && (Ue === 4 || Ue === 3 && (me & 62914560) === me && 300 > ft() - $i ? (Se & 2) === 0 && Dl(e, 0) : _s |= n,
        zl === me && (zl = 0)),
        Gt(e)
    }
    function nh(e, t) {
        t === 0 && (t = $o()),
        e = Xn(e, t),
        e !== null && ($l(e, t),
        Gt(e))
    }
    function Oy(e) {
        var t = e.memoizedState
          , n = 0;
        t !== null && (n = t.retryLane),
        nh(e, n)
    }
    function Ty(e, t) {
        var n = 0;
        switch (e.tag) {
        case 31:
        case 13:
            var l = e.stateNode
              , i = e.memoizedState;
            i !== null && (n = i.retryLane);
            break;
        case 19:
            l = e.stateNode;
            break;
        case 22:
            l = e.stateNode._retryCache;
            break;
        default:
            throw Error(o(314))
        }
        l !== null && l.delete(t),
        nh(e, n)
    }
    function Ay(e, t) {
        return Qu(e, t)
    }
    var nu = null
      , Ul = null
      , Ms = !1
      , lu = !1
      , zs = !1
      , Mn = 0;
    function Gt(e) {
        e !== Ul && e.next === null && (Ul === null ? nu = Ul = e : Ul = Ul.next = e),
        lu = !0,
        Ms || (Ms = !0,
        Ny())
    }
    function Ra(e, t) {
        if (!zs && lu) {
            zs = !0;
            do
                for (var n = !1, l = nu; l !== null; ) {
                    if (e !== 0) {
                        var i = l.pendingLanes;
                        if (i === 0)
                            var s = 0;
                        else {
                            var h = l.suspendedLanes
                              , y = l.pingedLanes;
                            s = (1 << 31 - ht(42 | e) + 1) - 1,
                            s &= i & ~(h & ~y),
                            s = s & 201326741 ? s & 201326741 | 1 : s ? s | 2 : 0
                        }
                        s !== 0 && (n = !0,
                        uh(l, s))
                    } else
                        s = me,
                        s = ri(l, l === Me ? s : 0, l.cancelPendingCommit !== null || l.timeoutHandle !== -1),
                        (s & 3) === 0 || Jl(l, s) || (n = !0,
                        uh(l, s));
                    l = l.next
                }
            while (n);
            zs = !1
        }
    }
    function Ry() {
        lh()
    }
    function lh() {
        lu = Ms = !1;
        var e = 0;
        Mn !== 0 && Gy() && (e = Mn);
        for (var t = ft(), n = null, l = nu; l !== null; ) {
            var i = l.next
              , s = ah(l, t);
            s === 0 ? (l.next = null,
            n === null ? nu = i : n.next = i,
            i === null && (Ul = n)) : (n = l,
            (e !== 0 || (s & 3) !== 0) && (lu = !0)),
            l = i
        }
        Xe !== 0 && Xe !== 5 || Ra(e),
        Mn !== 0 && (Mn = 0)
    }
    function ah(e, t) {
        for (var n = e.suspendedLanes, l = e.pingedLanes, i = e.expirationTimes, s = e.pendingLanes & -62914561; 0 < s; ) {
            var h = 31 - ht(s)
              , y = 1 << h
              , _ = i[h];
            _ === -1 ? ((y & n) === 0 || (y & l) !== 0) && (i[h] = np(y, t)) : _ <= t && (e.expiredLanes |= y),
            s &= ~y
        }
        if (t = Me,
        n = me,
        n = ri(e, e === t ? n : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1),
        l = e.callbackNode,
        n === 0 || e === t && (Oe === 2 || Oe === 9) || e.cancelPendingCommit !== null)
            return l !== null && l !== null && Xu(l),
            e.callbackNode = null,
            e.callbackPriority = 0;
        if ((n & 3) === 0 || Jl(e, n)) {
            if (t = n & -n,
            t === e.callbackPriority)
                return t;
            switch (l !== null && Xu(l),
            Ku(n)) {
            case 2:
            case 8:
                n = Ko;
                break;
            case 32:
                n = li;
                break;
            case 268435456:
                n = Jo;
                break;
            default:
                n = li
            }
            return l = ih.bind(null, e),
            n = Qu(n, l),
            e.callbackPriority = t,
            e.callbackNode = n,
            t
        }
        return l !== null && l !== null && Xu(l),
        e.callbackPriority = 2,
        e.callbackNode = null,
        2
    }
    function ih(e, t) {
        if (Xe !== 0 && Xe !== 5)
            return e.callbackNode = null,
            e.callbackPriority = 0,
            null;
        var n = e.callbackNode;
        if (tu() && e.callbackNode !== n)
            return null;
        var l = me;
        return l = ri(e, e === Me ? l : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1),
        l === 0 ? null : (Gd(e, l, t),
        ah(e, ft()),
        e.callbackNode != null && e.callbackNode === n ? ih.bind(null, e) : null)
    }
    function uh(e, t) {
        if (tu())
            return null;
        Gd(e, t, !0)
    }
    function Ny() {
        Vy(function() {
            (Se & 6) !== 0 ? Qu(Zo, Ry) : lh()
        })
    }
    function Ls() {
        if (Mn === 0) {
            var e = Sl;
            e === 0 && (e = ai,
            ai <<= 1,
            (ai & 261888) === 0 && (ai = 256)),
            Mn = e
        }
        return Mn
    }
    function rh(e) {
        return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : fi("" + e)
    }
    function sh(e, t) {
        var n = t.ownerDocument.createElement("input");
        return n.name = t.name,
        n.value = t.value,
        e.id && n.setAttribute("form", e.id),
        t.parentNode.insertBefore(n, t),
        e = new FormData(e),
        n.parentNode.removeChild(n),
        e
    }
    function My(e, t, n, l, i) {
        if (t === "submit" && n && n.stateNode === i) {
            var s = rh((i[at] || null).action)
              , h = l.submitter;
            h && (t = (t = h[at] || null) ? rh(t.formAction) : h.getAttribute("formAction"),
            t !== null && (s = t,
            h = null));
            var y = new gi("action","action",null,l,i);
            e.push({
                event: y,
                listeners: [{
                    instance: null,
                    listener: function() {
                        if (l.defaultPrevented) {
                            if (Mn !== 0) {
                                var _ = h ? sh(i, h) : new FormData(i);
                                Pr(n, {
                                    pending: !0,
                                    data: _,
                                    method: i.method,
                                    action: s
                                }, null, _)
                            }
                        } else
                            typeof s == "function" && (y.preventDefault(),
                            _ = h ? sh(i, h) : new FormData(i),
                            Pr(n, {
                                pending: !0,
                                data: _,
                                method: i.method,
                                action: s
                            }, s, _))
                    },
                    currentTarget: i
                }]
            })
        }
    }
    for (var Ds = 0; Ds < pr.length; Ds++) {
        var js = pr[Ds]
          , zy = js.toLowerCase()
          , Ly = js[0].toUpperCase() + js.slice(1);
        Lt(zy, "on" + Ly)
    }
    Lt(Bc, "onAnimationEnd"),
    Lt(qc, "onAnimationIteration"),
    Lt(Gc, "onAnimationStart"),
    Lt("dblclick", "onDoubleClick"),
    Lt("focusin", "onFocus"),
    Lt("focusout", "onBlur"),
    Lt($p, "onTransitionRun"),
    Lt(Fp, "onTransitionStart"),
    Lt(Wp, "onTransitionCancel"),
    Lt(Yc, "onTransitionEnd"),
    rl("onMouseEnter", ["mouseout", "mouseover"]),
    rl("onMouseLeave", ["mouseout", "mouseover"]),
    rl("onPointerEnter", ["pointerout", "pointerover"]),
    rl("onPointerLeave", ["pointerout", "pointerover"]),
    Gn("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")),
    Gn("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),
    Gn("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]),
    Gn("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")),
    Gn("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")),
    Gn("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
    var Na = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" ")
      , Dy = new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Na));
    function oh(e, t) {
        t = (t & 4) !== 0;
        for (var n = 0; n < e.length; n++) {
            var l = e[n]
              , i = l.event;
            l = l.listeners;
            e: {
                var s = void 0;
                if (t)
                    for (var h = l.length - 1; 0 <= h; h--) {
                        var y = l[h]
                          , _ = y.instance
                          , M = y.currentTarget;
                        if (y = y.listener,
                        _ !== s && i.isPropagationStopped())
                            break e;
                        s = y,
                        i.currentTarget = M;
                        try {
                            s(i)
                        } catch (H) {
                            vi(H)
                        }
                        i.currentTarget = null,
                        s = _
                    }
                else
                    for (h = 0; h < l.length; h++) {
                        if (y = l[h],
                        _ = y.instance,
                        M = y.currentTarget,
                        y = y.listener,
                        _ !== s && i.isPropagationStopped())
                            break e;
                        s = y,
                        i.currentTarget = M;
                        try {
                            s(i)
                        } catch (H) {
                            vi(H)
                        }
                        i.currentTarget = null,
                        s = _
                    }
            }
        }
    }
    function he(e, t) {
        var n = t[Ju];
        n === void 0 && (n = t[Ju] = new Set);
        var l = e + "__bubble";
        n.has(l) || (ch(t, e, 2, !1),
        n.add(l))
    }
    function Us(e, t, n) {
        var l = 0;
        t && (l |= 4),
        ch(n, e, l, t)
    }
    var au = "_reactListening" + Math.random().toString(36).slice(2);
    function Hs(e) {
        if (!e[au]) {
            e[au] = !0,
            nc.forEach(function(n) {
                n !== "selectionchange" && (Dy.has(n) || Us(n, !1, e),
                Us(n, !0, e))
            });
            var t = e.nodeType === 9 ? e : e.ownerDocument;
            t === null || t[au] || (t[au] = !0,
            Us("selectionchange", !1, t))
        }
    }
    function ch(e, t, n, l) {
        switch (qh(t)) {
        case 2:
            var i = s0;
            break;
        case 8:
            i = o0;
            break;
        default:
            i = Is
        }
        n = i.bind(null, t, n, e),
        i = void 0,
        !lr || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (i = !0),
        l ? i !== void 0 ? e.addEventListener(t, n, {
            capture: !0,
            passive: i
        }) : e.addEventListener(t, n, !0) : i !== void 0 ? e.addEventListener(t, n, {
            passive: i
        }) : e.addEventListener(t, n, !1)
    }
    function Bs(e, t, n, l, i) {
        var s = l;
        if ((t & 1) === 0 && (t & 2) === 0 && l !== null)
            e: for (; ; ) {
                if (l === null)
                    return;
                var h = l.tag;
                if (h === 3 || h === 4) {
                    var y = l.stateNode.containerInfo;
                    if (y === i)
                        break;
                    if (h === 4)
                        for (h = l.return; h !== null; ) {
                            var _ = h.tag;
                            if ((_ === 3 || _ === 4) && h.stateNode.containerInfo === i)
                                return;
                            h = h.return
                        }
                    for (; y !== null; ) {
                        if (h = al(y),
                        h === null)
                            return;
                        if (_ = h.tag,
                        _ === 5 || _ === 6 || _ === 26 || _ === 27) {
                            l = s = h;
                            continue e
                        }
                        y = y.parentNode
                    }
                }
                l = l.return
            }
        mc(function() {
            var M = s
              , H = tr(n)
              , Y = [];
            e: {
                var z = Vc.get(e);
                if (z !== void 0) {
                    var D = gi
                      , F = e;
                    switch (e) {
                    case "keypress":
                        if (hi(n) === 0)
                            break e;
                    case "keydown":
                    case "keyup":
                        D = Tp;
                        break;
                    case "focusin":
                        F = "focus",
                        D = rr;
                        break;
                    case "focusout":
                        F = "blur",
                        D = rr;
                        break;
                    case "beforeblur":
                    case "afterblur":
                        D = rr;
                        break;
                    case "click":
                        if (n.button === 2)
                            break e;
                    case "auxclick":
                    case "dblclick":
                    case "mousedown":
                    case "mousemove":
                    case "mouseup":
                    case "mouseout":
                    case "mouseover":
                    case "contextmenu":
                        D = yc;
                        break;
                    case "drag":
                    case "dragend":
                    case "dragenter":
                    case "dragexit":
                    case "dragleave":
                    case "dragover":
                    case "dragstart":
                    case "drop":
                        D = gp;
                        break;
                    case "touchcancel":
                    case "touchend":
                    case "touchmove":
                    case "touchstart":
                        D = Np;
                        break;
                    case Bc:
                    case qc:
                    case Gc:
                        D = vp;
                        break;
                    case Yc:
                        D = zp;
                        break;
                    case "scroll":
                    case "scrollend":
                        D = hp;
                        break;
                    case "wheel":
                        D = Dp;
                        break;
                    case "copy":
                    case "cut":
                    case "paste":
                        D = xp;
                        break;
                    case "gotpointercapture":
                    case "lostpointercapture":
                    case "pointercancel":
                    case "pointerdown":
                    case "pointermove":
                    case "pointerout":
                    case "pointerover":
                    case "pointerup":
                        D = bc;
                        break;
                    case "toggle":
                    case "beforetoggle":
                        D = Up
                    }
                    var ne = (t & 4) !== 0
                      , Ne = !ne && (e === "scroll" || e === "scrollend")
                      , R = ne ? z !== null ? z + "Capture" : null : z;
                    ne = [];
                    for (var O = M, N; O !== null; ) {
                        var G = O;
                        if (N = G.stateNode,
                        G = G.tag,
                        G !== 5 && G !== 26 && G !== 27 || N === null || R === null || (G = Il(O, R),
                        G != null && ne.push(Ma(O, G, N))),
                        Ne)
                            break;
                        O = O.return
                    }
                    0 < ne.length && (z = new D(z,F,null,n,H),
                    Y.push({
                        event: z,
                        listeners: ne
                    }))
                }
            }
            if ((t & 7) === 0) {
                e: {
                    if (z = e === "mouseover" || e === "pointerover",
                    D = e === "mouseout" || e === "pointerout",
                    z && n !== er && (F = n.relatedTarget || n.fromElement) && (al(F) || F[ll]))
                        break e;
                    if ((D || z) && (z = H.window === H ? H : (z = H.ownerDocument) ? z.defaultView || z.parentWindow : window,
                    D ? (F = n.relatedTarget || n.toElement,
                    D = M,
                    F = F ? al(F) : null,
                    F !== null && (Ne = f(F),
                    ne = F.tag,
                    F !== Ne || ne !== 5 && ne !== 27 && ne !== 6) && (F = null)) : (D = null,
                    F = M),
                    D !== F)) {
                        if (ne = yc,
                        G = "onMouseLeave",
                        R = "onMouseEnter",
                        O = "mouse",
                        (e === "pointerout" || e === "pointerover") && (ne = bc,
                        G = "onPointerLeave",
                        R = "onPointerEnter",
                        O = "pointer"),
                        Ne = D == null ? z : Wl(D),
                        N = F == null ? z : Wl(F),
                        z = new ne(G,O + "leave",D,n,H),
                        z.target = Ne,
                        z.relatedTarget = N,
                        G = null,
                        al(H) === M && (ne = new ne(R,O + "enter",F,n,H),
                        ne.target = N,
                        ne.relatedTarget = Ne,
                        G = ne),
                        Ne = G,
                        D && F)
                            t: {
                                for (ne = jy,
                                R = D,
                                O = F,
                                N = 0,
                                G = R; G; G = ne(G))
                                    N++;
                                G = 0;
                                for (var ee = O; ee; ee = ne(ee))
                                    G++;
                                for (; 0 < N - G; )
                                    R = ne(R),
                                    N--;
                                for (; 0 < G - N; )
                                    O = ne(O),
                                    G--;
                                for (; N--; ) {
                                    if (R === O || O !== null && R === O.alternate) {
                                        ne = R;
                                        break t
                                    }
                                    R = ne(R),
                                    O = ne(O)
                                }
                                ne = null
                            }
                        else
                            ne = null;
                        D !== null && fh(Y, z, D, ne, !1),
                        F !== null && Ne !== null && fh(Y, Ne, F, ne, !0)
                    }
                }
                e: {
                    if (z = M ? Wl(M) : window,
                    D = z.nodeName && z.nodeName.toLowerCase(),
                    D === "select" || D === "input" && z.type === "file")
                        var be = Tc;
                    else if (Cc(z))
                        if (Ac)
                            be = Zp;
                        else {
                            be = Xp;
                            var P = Qp
                        }
                    else
                        D = z.nodeName,
                        !D || D.toLowerCase() !== "input" || z.type !== "checkbox" && z.type !== "radio" ? M && Pu(M.elementType) && (be = Tc) : be = kp;
                    if (be && (be = be(e, M))) {
                        Oc(Y, be, n, H);
                        break e
                    }
                    P && P(e, z, M),
                    e === "focusout" && M && z.type === "number" && M.memoizedProps.value != null && Iu(z, "number", z.value)
                }
                switch (P = M ? Wl(M) : window,
                e) {
                case "focusin":
                    (Cc(P) || P.contentEditable === "true") && (hl = P,
                    hr = M,
                    ua = null);
                    break;
                case "focusout":
                    ua = hr = hl = null;
                    break;
                case "mousedown":
                    mr = !0;
                    break;
                case "contextmenu":
                case "mouseup":
                case "dragend":
                    mr = !1,
                    Uc(Y, n, H);
                    break;
                case "selectionchange":
                    if (Jp)
                        break;
                case "keydown":
                case "keyup":
                    Uc(Y, n, H)
                }
                var se;
                if (or)
                    e: {
                        switch (e) {
                        case "compositionstart":
                            var ge = "onCompositionStart";
                            break e;
                        case "compositionend":
                            ge = "onCompositionEnd";
                            break e;
                        case "compositionupdate":
                            ge = "onCompositionUpdate";
                            break e
                        }
                        ge = void 0
                    }
                else
                    dl ? _c(e, n) && (ge = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (ge = "onCompositionStart");
                ge && (xc && n.locale !== "ko" && (dl || ge !== "onCompositionStart" ? ge === "onCompositionEnd" && dl && (se = gc()) : (gn = H,
                ar = "value"in gn ? gn.value : gn.textContent,
                dl = !0)),
                P = iu(M, ge),
                0 < P.length && (ge = new vc(ge,e,null,n,H),
                Y.push({
                    event: ge,
                    listeners: P
                }),
                se ? ge.data = se : (se = wc(n),
                se !== null && (ge.data = se)))),
                (se = Bp ? qp(e, n) : Gp(e, n)) && (ge = iu(M, "onBeforeInput"),
                0 < ge.length && (P = new vc("onBeforeInput","beforeinput",null,n,H),
                Y.push({
                    event: P,
                    listeners: ge
                }),
                P.data = se)),
                My(Y, e, M, n, H)
            }
            oh(Y, t)
        })
    }
    function Ma(e, t, n) {
        return {
            instance: e,
            listener: t,
            currentTarget: n
        }
    }
    function iu(e, t) {
        for (var n = t + "Capture", l = []; e !== null; ) {
            var i = e
              , s = i.stateNode;
            if (i = i.tag,
            i !== 5 && i !== 26 && i !== 27 || s === null || (i = Il(e, n),
            i != null && l.unshift(Ma(e, i, s)),
            i = Il(e, t),
            i != null && l.push(Ma(e, i, s))),
            e.tag === 3)
                return l;
            e = e.return
        }
        return []
    }
    function jy(e) {
        if (e === null)
            return null;
        do
            e = e.return;
        while (e && e.tag !== 5 && e.tag !== 27);
        return e || null
    }
    function fh(e, t, n, l, i) {
        for (var s = t._reactName, h = []; n !== null && n !== l; ) {
            var y = n
              , _ = y.alternate
              , M = y.stateNode;
            if (y = y.tag,
            _ !== null && _ === l)
                break;
            y !== 5 && y !== 26 && y !== 27 || M === null || (_ = M,
            i ? (M = Il(n, s),
            M != null && h.unshift(Ma(n, M, _))) : i || (M = Il(n, s),
            M != null && h.push(Ma(n, M, _)))),
            n = n.return
        }
        h.length !== 0 && e.push({
            event: t,
            listeners: h
        })
    }
    var Uy = /\r\n?/g
      , Hy = /\u0000|\uFFFD/g;
    function dh(e) {
        return (typeof e == "string" ? e : "" + e).replace(Uy, `
`).replace(Hy, "")
    }
    function hh(e, t) {
        return t = dh(t),
        dh(e) === t
    }
    function Re(e, t, n, l, i, s) {
        switch (n) {
        case "children":
            typeof l == "string" ? t === "body" || t === "textarea" && l === "" || ol(e, l) : (typeof l == "number" || typeof l == "bigint") && t !== "body" && ol(e, "" + l);
            break;
        case "className":
            oi(e, "class", l);
            break;
        case "tabIndex":
            oi(e, "tabindex", l);
            break;
        case "dir":
        case "role":
        case "viewBox":
        case "width":
        case "height":
            oi(e, n, l);
            break;
        case "style":
            dc(e, l, s);
            break;
        case "data":
            if (t !== "object") {
                oi(e, "data", l);
                break
            }
        case "src":
        case "href":
            if (l === "" && (t !== "a" || n !== "href")) {
                e.removeAttribute(n);
                break
            }
            if (l == null || typeof l == "function" || typeof l == "symbol" || typeof l == "boolean") {
                e.removeAttribute(n);
                break
            }
            l = fi("" + l),
            e.setAttribute(n, l);
            break;
        case "action":
        case "formAction":
            if (typeof l == "function") {
                e.setAttribute(n, "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");
                break
            } else
                typeof s == "function" && (n === "formAction" ? (t !== "input" && Re(e, t, "name", i.name, i, null),
                Re(e, t, "formEncType", i.formEncType, i, null),
                Re(e, t, "formMethod", i.formMethod, i, null),
                Re(e, t, "formTarget", i.formTarget, i, null)) : (Re(e, t, "encType", i.encType, i, null),
                Re(e, t, "method", i.method, i, null),
                Re(e, t, "target", i.target, i, null)));
            if (l == null || typeof l == "symbol" || typeof l == "boolean") {
                e.removeAttribute(n);
                break
            }
            l = fi("" + l),
            e.setAttribute(n, l);
            break;
        case "onClick":
            l != null && (e.onclick = kt);
            break;
        case "onScroll":
            l != null && he("scroll", e);
            break;
        case "onScrollEnd":
            l != null && he("scrollend", e);
            break;
        case "dangerouslySetInnerHTML":
            if (l != null) {
                if (typeof l != "object" || !("__html"in l))
                    throw Error(o(61));
                if (n = l.__html,
                n != null) {
                    if (i.children != null)
                        throw Error(o(60));
                    e.innerHTML = n
                }
            }
            break;
        case "multiple":
            e.multiple = l && typeof l != "function" && typeof l != "symbol";
            break;
        case "muted":
            e.muted = l && typeof l != "function" && typeof l != "symbol";
            break;
        case "suppressContentEditableWarning":
        case "suppressHydrationWarning":
        case "defaultValue":
        case "defaultChecked":
        case "innerHTML":
        case "ref":
            break;
        case "autoFocus":
            break;
        case "xlinkHref":
            if (l == null || typeof l == "function" || typeof l == "boolean" || typeof l == "symbol") {
                e.removeAttribute("xlink:href");
                break
            }
            n = fi("" + l),
            e.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", n);
            break;
        case "contentEditable":
        case "spellCheck":
        case "draggable":
        case "value":
        case "autoReverse":
        case "externalResourcesRequired":
        case "focusable":
        case "preserveAlpha":
            l != null && typeof l != "function" && typeof l != "symbol" ? e.setAttribute(n, "" + l) : e.removeAttribute(n);
            break;
        case "inert":
        case "allowFullScreen":
        case "async":
        case "autoPlay":
        case "controls":
        case "default":
        case "defer":
        case "disabled":
        case "disablePictureInPicture":
        case "disableRemotePlayback":
        case "formNoValidate":
        case "hidden":
        case "loop":
        case "noModule":
        case "noValidate":
        case "open":
        case "playsInline":
        case "readOnly":
        case "required":
        case "reversed":
        case "scoped":
        case "seamless":
        case "itemScope":
            l && typeof l != "function" && typeof l != "symbol" ? e.setAttribute(n, "") : e.removeAttribute(n);
            break;
        case "capture":
        case "download":
            l === !0 ? e.setAttribute(n, "") : l !== !1 && l != null && typeof l != "function" && typeof l != "symbol" ? e.setAttribute(n, l) : e.removeAttribute(n);
            break;
        case "cols":
        case "rows":
        case "size":
        case "span":
            l != null && typeof l != "function" && typeof l != "symbol" && !isNaN(l) && 1 <= l ? e.setAttribute(n, l) : e.removeAttribute(n);
            break;
        case "rowSpan":
        case "start":
            l == null || typeof l == "function" || typeof l == "symbol" || isNaN(l) ? e.removeAttribute(n) : e.setAttribute(n, l);
            break;
        case "popover":
            he("beforetoggle", e),
            he("toggle", e),
            si(e, "popover", l);
            break;
        case "xlinkActuate":
            Xt(e, "http://www.w3.org/1999/xlink", "xlink:actuate", l);
            break;
        case "xlinkArcrole":
            Xt(e, "http://www.w3.org/1999/xlink", "xlink:arcrole", l);
            break;
        case "xlinkRole":
            Xt(e, "http://www.w3.org/1999/xlink", "xlink:role", l);
            break;
        case "xlinkShow":
            Xt(e, "http://www.w3.org/1999/xlink", "xlink:show", l);
            break;
        case "xlinkTitle":
            Xt(e, "http://www.w3.org/1999/xlink", "xlink:title", l);
            break;
        case "xlinkType":
            Xt(e, "http://www.w3.org/1999/xlink", "xlink:type", l);
            break;
        case "xmlBase":
            Xt(e, "http://www.w3.org/XML/1998/namespace", "xml:base", l);
            break;
        case "xmlLang":
            Xt(e, "http://www.w3.org/XML/1998/namespace", "xml:lang", l);
            break;
        case "xmlSpace":
            Xt(e, "http://www.w3.org/XML/1998/namespace", "xml:space", l);
            break;
        case "is":
            si(e, "is", l);
            break;
        case "innerText":
        case "textContent":
            break;
        default:
            (!(2 < n.length) || n[0] !== "o" && n[0] !== "O" || n[1] !== "n" && n[1] !== "N") && (n = fp.get(n) || n,
            si(e, n, l))
        }
    }
    function qs(e, t, n, l, i, s) {
        switch (n) {
        case "style":
            dc(e, l, s);
            break;
        case "dangerouslySetInnerHTML":
            if (l != null) {
                if (typeof l != "object" || !("__html"in l))
                    throw Error(o(61));
                if (n = l.__html,
                n != null) {
                    if (i.children != null)
                        throw Error(o(60));
                    e.innerHTML = n
                }
            }
            break;
        case "children":
            typeof l == "string" ? ol(e, l) : (typeof l == "number" || typeof l == "bigint") && ol(e, "" + l);
            break;
        case "onScroll":
            l != null && he("scroll", e);
            break;
        case "onScrollEnd":
            l != null && he("scrollend", e);
            break;
        case "onClick":
            l != null && (e.onclick = kt);
            break;
        case "suppressContentEditableWarning":
        case "suppressHydrationWarning":
        case "innerHTML":
        case "ref":
            break;
        case "innerText":
        case "textContent":
            break;
        default:
            if (!lc.hasOwnProperty(n))
                e: {
                    if (n[0] === "o" && n[1] === "n" && (i = n.endsWith("Capture"),
                    t = n.slice(2, i ? n.length - 7 : void 0),
                    s = e[at] || null,
                    s = s != null ? s[n] : null,
                    typeof s == "function" && e.removeEventListener(t, s, i),
                    typeof l == "function")) {
                        typeof s != "function" && s !== null && (n in e ? e[n] = null : e.hasAttribute(n) && e.removeAttribute(n)),
                        e.addEventListener(t, l, i);
                        break e
                    }
                    n in e ? e[n] = l : l === !0 ? e.setAttribute(n, "") : si(e, n, l)
                }
        }
    }
    function Pe(e, t, n) {
        switch (t) {
        case "div":
        case "span":
        case "svg":
        case "path":
        case "a":
        case "g":
        case "p":
        case "li":
            break;
        case "img":
            he("error", e),
            he("load", e);
            var l = !1, i = !1, s;
            for (s in n)
                if (n.hasOwnProperty(s)) {
                    var h = n[s];
                    if (h != null)
                        switch (s) {
                        case "src":
                            l = !0;
                            break;
                        case "srcSet":
                            i = !0;
                            break;
                        case "children":
                        case "dangerouslySetInnerHTML":
                            throw Error(o(137, t));
                        default:
                            Re(e, t, s, h, n, null)
                        }
                }
            i && Re(e, t, "srcSet", n.srcSet, n, null),
            l && Re(e, t, "src", n.src, n, null);
            return;
        case "input":
            he("invalid", e);
            var y = s = h = i = null
              , _ = null
              , M = null;
            for (l in n)
                if (n.hasOwnProperty(l)) {
                    var H = n[l];
                    if (H != null)
                        switch (l) {
                        case "name":
                            i = H;
                            break;
                        case "type":
                            h = H;
                            break;
                        case "checked":
                            _ = H;
                            break;
                        case "defaultChecked":
                            M = H;
                            break;
                        case "value":
                            s = H;
                            break;
                        case "defaultValue":
                            y = H;
                            break;
                        case "children":
                        case "dangerouslySetInnerHTML":
                            if (H != null)
                                throw Error(o(137, t));
                            break;
                        default:
                            Re(e, t, l, H, n, null)
                        }
                }
            sc(e, s, y, _, M, h, i, !1);
            return;
        case "select":
            he("invalid", e),
            l = h = s = null;
            for (i in n)
                if (n.hasOwnProperty(i) && (y = n[i],
                y != null))
                    switch (i) {
                    case "value":
                        s = y;
                        break;
                    case "defaultValue":
                        h = y;
                        break;
                    case "multiple":
                        l = y;
                    default:
                        Re(e, t, i, y, n, null)
                    }
            t = s,
            n = h,
            e.multiple = !!l,
            t != null ? sl(e, !!l, t, !1) : n != null && sl(e, !!l, n, !0);
            return;
        case "textarea":
            he("invalid", e),
            s = i = l = null;
            for (h in n)
                if (n.hasOwnProperty(h) && (y = n[h],
                y != null))
                    switch (h) {
                    case "value":
                        l = y;
                        break;
                    case "defaultValue":
                        i = y;
                        break;
                    case "children":
                        s = y;
                        break;
                    case "dangerouslySetInnerHTML":
                        if (y != null)
                            throw Error(o(91));
                        break;
                    default:
                        Re(e, t, h, y, n, null)
                    }
            cc(e, l, i, s);
            return;
        case "option":
            for (_ in n)
                n.hasOwnProperty(_) && (l = n[_],
                l != null) && (_ === "selected" ? e.selected = l && typeof l != "function" && typeof l != "symbol" : Re(e, t, _, l, n, null));
            return;
        case "dialog":
            he("beforetoggle", e),
            he("toggle", e),
            he("cancel", e),
            he("close", e);
            break;
        case "iframe":
        case "object":
            he("load", e);
            break;
        case "video":
        case "audio":
            for (l = 0; l < Na.length; l++)
                he(Na[l], e);
            break;
        case "image":
            he("error", e),
            he("load", e);
            break;
        case "details":
            he("toggle", e);
            break;
        case "embed":
        case "source":
        case "link":
            he("error", e),
            he("load", e);
        case "area":
        case "base":
        case "br":
        case "col":
        case "hr":
        case "keygen":
        case "meta":
        case "param":
        case "track":
        case "wbr":
        case "menuitem":
            for (M in n)
                if (n.hasOwnProperty(M) && (l = n[M],
                l != null))
                    switch (M) {
                    case "children":
                    case "dangerouslySetInnerHTML":
                        throw Error(o(137, t));
                    default:
                        Re(e, t, M, l, n, null)
                    }
            return;
        default:
            if (Pu(t)) {
                for (H in n)
                    n.hasOwnProperty(H) && (l = n[H],
                    l !== void 0 && qs(e, t, H, l, n, void 0));
                return
            }
        }
        for (y in n)
            n.hasOwnProperty(y) && (l = n[y],
            l != null && Re(e, t, y, l, n, null))
    }
    function By(e, t, n, l) {
        switch (t) {
        case "div":
        case "span":
        case "svg":
        case "path":
        case "a":
        case "g":
        case "p":
        case "li":
            break;
        case "input":
            var i = null
              , s = null
              , h = null
              , y = null
              , _ = null
              , M = null
              , H = null;
            for (D in n) {
                var Y = n[D];
                if (n.hasOwnProperty(D) && Y != null)
                    switch (D) {
                    case "checked":
                        break;
                    case "value":
                        break;
                    case "defaultValue":
                        _ = Y;
                    default:
                        l.hasOwnProperty(D) || Re(e, t, D, null, l, Y)
                    }
            }
            for (var z in l) {
                var D = l[z];
                if (Y = n[z],
                l.hasOwnProperty(z) && (D != null || Y != null))
                    switch (z) {
                    case "type":
                        s = D;
                        break;
                    case "name":
                        i = D;
                        break;
                    case "checked":
                        M = D;
                        break;
                    case "defaultChecked":
                        H = D;
                        break;
                    case "value":
                        h = D;
                        break;
                    case "defaultValue":
                        y = D;
                        break;
                    case "children":
                    case "dangerouslySetInnerHTML":
                        if (D != null)
                            throw Error(o(137, t));
                        break;
                    default:
                        D !== Y && Re(e, t, z, D, l, Y)
                    }
            }
            Wu(e, h, y, _, M, H, s, i);
            return;
        case "select":
            D = h = y = z = null;
            for (s in n)
                if (_ = n[s],
                n.hasOwnProperty(s) && _ != null)
                    switch (s) {
                    case "value":
                        break;
                    case "multiple":
                        D = _;
                    default:
                        l.hasOwnProperty(s) || Re(e, t, s, null, l, _)
                    }
            for (i in l)
                if (s = l[i],
                _ = n[i],
                l.hasOwnProperty(i) && (s != null || _ != null))
                    switch (i) {
                    case "value":
                        z = s;
                        break;
                    case "defaultValue":
                        y = s;
                        break;
                    case "multiple":
                        h = s;
                    default:
                        s !== _ && Re(e, t, i, s, l, _)
                    }
            t = y,
            n = h,
            l = D,
            z != null ? sl(e, !!n, z, !1) : !!l != !!n && (t != null ? sl(e, !!n, t, !0) : sl(e, !!n, n ? [] : "", !1));
            return;
        case "textarea":
            D = z = null;
            for (y in n)
                if (i = n[y],
                n.hasOwnProperty(y) && i != null && !l.hasOwnProperty(y))
                    switch (y) {
                    case "value":
                        break;
                    case "children":
                        break;
                    default:
                        Re(e, t, y, null, l, i)
                    }
            for (h in l)
                if (i = l[h],
                s = n[h],
                l.hasOwnProperty(h) && (i != null || s != null))
                    switch (h) {
                    case "value":
                        z = i;
                        break;
                    case "defaultValue":
                        D = i;
                        break;
                    case "children":
                        break;
                    case "dangerouslySetInnerHTML":
                        if (i != null)
                            throw Error(o(91));
                        break;
                    default:
                        i !== s && Re(e, t, h, i, l, s)
                    }
            oc(e, z, D);
            return;
        case "option":
            for (var F in n)
                z = n[F],
                n.hasOwnProperty(F) && z != null && !l.hasOwnProperty(F) && (F === "selected" ? e.selected = !1 : Re(e, t, F, null, l, z));
            for (_ in l)
                z = l[_],
                D = n[_],
                l.hasOwnProperty(_) && z !== D && (z != null || D != null) && (_ === "selected" ? e.selected = z && typeof z != "function" && typeof z != "symbol" : Re(e, t, _, z, l, D));
            return;
        case "img":
        case "link":
        case "area":
        case "base":
        case "br":
        case "col":
        case "embed":
        case "hr":
        case "keygen":
        case "meta":
        case "param":
        case "source":
        case "track":
        case "wbr":
        case "menuitem":
            for (var ne in n)
                z = n[ne],
                n.hasOwnProperty(ne) && z != null && !l.hasOwnProperty(ne) && Re(e, t, ne, null, l, z);
            for (M in l)
                if (z = l[M],
                D = n[M],
                l.hasOwnProperty(M) && z !== D && (z != null || D != null))
                    switch (M) {
                    case "children":
                    case "dangerouslySetInnerHTML":
                        if (z != null)
                            throw Error(o(137, t));
                        break;
                    default:
                        Re(e, t, M, z, l, D)
                    }
            return;
        default:
            if (Pu(t)) {
                for (var Ne in n)
                    z = n[Ne],
                    n.hasOwnProperty(Ne) && z !== void 0 && !l.hasOwnProperty(Ne) && qs(e, t, Ne, void 0, l, z);
                for (H in l)
                    z = l[H],
                    D = n[H],
                    !l.hasOwnProperty(H) || z === D || z === void 0 && D === void 0 || qs(e, t, H, z, l, D);
                return
            }
        }
        for (var R in n)
            z = n[R],
            n.hasOwnProperty(R) && z != null && !l.hasOwnProperty(R) && Re(e, t, R, null, l, z);
        for (Y in l)
            z = l[Y],
            D = n[Y],
            !l.hasOwnProperty(Y) || z === D || z == null && D == null || Re(e, t, Y, z, l, D)
    }
    function mh(e) {
        switch (e) {
        case "css":
        case "script":
        case "font":
        case "img":
        case "image":
        case "input":
        case "link":
            return !0;
        default:
            return !1
        }
    }
    function qy() {
        if (typeof performance.getEntriesByType == "function") {
            for (var e = 0, t = 0, n = performance.getEntriesByType("resource"), l = 0; l < n.length; l++) {
                var i = n[l]
                  , s = i.transferSize
                  , h = i.initiatorType
                  , y = i.duration;
                if (s && y && mh(h)) {
                    for (h = 0,
                    y = i.responseEnd,
                    l += 1; l < n.length; l++) {
                        var _ = n[l]
                          , M = _.startTime;
                        if (M > y)
                            break;
                        var H = _.transferSize
                          , Y = _.initiatorType;
                        H && mh(Y) && (_ = _.responseEnd,
                        h += H * (_ < y ? 1 : (y - M) / (_ - M)))
                    }
                    if (--l,
                    t += 8 * (s + h) / (i.duration / 1e3),
                    e++,
                    10 < e)
                        break
                }
            }
            if (0 < e)
                return t / e / 1e6
        }
        return navigator.connection && (e = navigator.connection.downlink,
        typeof e == "number") ? e : 5
    }
    var Gs = null
      , Ys = null;
    function uu(e) {
        return e.nodeType === 9 ? e : e.ownerDocument
    }
    function gh(e) {
        switch (e) {
        case "http://www.w3.org/2000/svg":
            return 1;
        case "http://www.w3.org/1998/Math/MathML":
            return 2;
        default:
            return 0
        }
    }
    function ph(e, t) {
        if (e === 0)
            switch (t) {
            case "svg":
                return 1;
            case "math":
                return 2;
            default:
                return 0
            }
        return e === 1 && t === "foreignObject" ? 0 : e
    }
    function Vs(e, t) {
        return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null
    }
    var Qs = null;
    function Gy() {
        var e = window.event;
        return e && e.type === "popstate" ? e === Qs ? !1 : (Qs = e,
        !0) : (Qs = null,
        !1)
    }
    var yh = typeof setTimeout == "function" ? setTimeout : void 0
      , Yy = typeof clearTimeout == "function" ? clearTimeout : void 0
      , vh = typeof Promise == "function" ? Promise : void 0
      , Vy = typeof queueMicrotask == "function" ? queueMicrotask : typeof vh < "u" ? function(e) {
        return vh.resolve(null).then(e).catch(Qy)
    }
    : yh;
    function Qy(e) {
        setTimeout(function() {
            throw e
        })
    }
    function zn(e) {
        return e === "head"
    }
    function bh(e, t) {
        var n = t
          , l = 0;
        do {
            var i = n.nextSibling;
            if (e.removeChild(n),
            i && i.nodeType === 8)
                if (n = i.data,
                n === "/$" || n === "/&") {
                    if (l === 0) {
                        e.removeChild(i),
                        Gl(t);
                        return
                    }
                    l--
                } else if (n === "$" || n === "$?" || n === "$~" || n === "$!" || n === "&")
                    l++;
                else if (n === "html")
                    za(e.ownerDocument.documentElement);
                else if (n === "head") {
                    n = e.ownerDocument.head,
                    za(n);
                    for (var s = n.firstChild; s; ) {
                        var h = s.nextSibling
                          , y = s.nodeName;
                        s[Fl] || y === "SCRIPT" || y === "STYLE" || y === "LINK" && s.rel.toLowerCase() === "stylesheet" || n.removeChild(s),
                        s = h
                    }
                } else
                    n === "body" && za(e.ownerDocument.body);
            n = i
        } while (n);
        Gl(t)
    }
    function xh(e, t) {
        var n = e;
        e = 0;
        do {
            var l = n.nextSibling;
            if (n.nodeType === 1 ? t ? (n._stashedDisplay = n.style.display,
            n.style.display = "none") : (n.style.display = n._stashedDisplay || "",
            n.getAttribute("style") === "" && n.removeAttribute("style")) : n.nodeType === 3 && (t ? (n._stashedText = n.nodeValue,
            n.nodeValue = "") : n.nodeValue = n._stashedText || ""),
            l && l.nodeType === 8)
                if (n = l.data,
                n === "/$") {
                    if (e === 0)
                        break;
                    e--
                } else
                    n !== "$" && n !== "$?" && n !== "$~" && n !== "$!" || e++;
            n = l
        } while (n)
    }
    function Xs(e) {
        var t = e.firstChild;
        for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
            var n = t;
            switch (t = t.nextSibling,
            n.nodeName) {
            case "HTML":
            case "HEAD":
            case "BODY":
                Xs(n),
                $u(n);
                continue;
            case "SCRIPT":
            case "STYLE":
                continue;
            case "LINK":
                if (n.rel.toLowerCase() === "stylesheet")
                    continue
            }
            e.removeChild(n)
        }
    }
    function Xy(e, t, n, l) {
        for (; e.nodeType === 1; ) {
            var i = n;
            if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
                if (!l && (e.nodeName !== "INPUT" || e.type !== "hidden"))
                    break
            } else if (l) {
                if (!e[Fl])
                    switch (t) {
                    case "meta":
                        if (!e.hasAttribute("itemprop"))
                            break;
                        return e;
                    case "link":
                        if (s = e.getAttribute("rel"),
                        s === "stylesheet" && e.hasAttribute("data-precedence"))
                            break;
                        if (s !== i.rel || e.getAttribute("href") !== (i.href == null || i.href === "" ? null : i.href) || e.getAttribute("crossorigin") !== (i.crossOrigin == null ? null : i.crossOrigin) || e.getAttribute("title") !== (i.title == null ? null : i.title))
                            break;
                        return e;
                    case "style":
                        if (e.hasAttribute("data-precedence"))
                            break;
                        return e;
                    case "script":
                        if (s = e.getAttribute("src"),
                        (s !== (i.src == null ? null : i.src) || e.getAttribute("type") !== (i.type == null ? null : i.type) || e.getAttribute("crossorigin") !== (i.crossOrigin == null ? null : i.crossOrigin)) && s && e.hasAttribute("async") && !e.hasAttribute("itemprop"))
                            break;
                        return e;
                    default:
                        return e
                    }
            } else if (t === "input" && e.type === "hidden") {
                var s = i.name == null ? null : "" + i.name;
                if (i.type === "hidden" && e.getAttribute("name") === s)
                    return e
            } else
                return e;
            if (e = Rt(e.nextSibling),
            e === null)
                break
        }
        return null
    }
    function ky(e, t, n) {
        if (t === "")
            return null;
        for (; e.nodeType !== 3; )
            if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !n || (e = Rt(e.nextSibling),
            e === null))
                return null;
        return e
    }
    function Sh(e, t) {
        for (; e.nodeType !== 8; )
            if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = Rt(e.nextSibling),
            e === null))
                return null;
        return e
    }
    function ks(e) {
        return e.data === "$?" || e.data === "$~"
    }
    function Zs(e) {
        return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading"
    }
    function Zy(e, t) {
        var n = e.ownerDocument;
        if (e.data === "$~")
            e._reactRetry = t;
        else if (e.data !== "$?" || n.readyState !== "loading")
            t();
        else {
            var l = function() {
                t(),
                n.removeEventListener("DOMContentLoaded", l)
            };
            n.addEventListener("DOMContentLoaded", l),
            e._reactRetry = l
        }
    }
    function Rt(e) {
        for (; e != null; e = e.nextSibling) {
            var t = e.nodeType;
            if (t === 1 || t === 3)
                break;
            if (t === 8) {
                if (t = e.data,
                t === "$" || t === "$!" || t === "$?" || t === "$~" || t === "&" || t === "F!" || t === "F")
                    break;
                if (t === "/$" || t === "/&")
                    return null
            }
        }
        return e
    }
    var Ks = null;
    function Eh(e) {
        e = e.nextSibling;
        for (var t = 0; e; ) {
            if (e.nodeType === 8) {
                var n = e.data;
                if (n === "/$" || n === "/&") {
                    if (t === 0)
                        return Rt(e.nextSibling);
                    t--
                } else
                    n !== "$" && n !== "$!" && n !== "$?" && n !== "$~" && n !== "&" || t++
            }
            e = e.nextSibling
        }
        return null
    }
    function _h(e) {
        e = e.previousSibling;
        for (var t = 0; e; ) {
            if (e.nodeType === 8) {
                var n = e.data;
                if (n === "$" || n === "$!" || n === "$?" || n === "$~" || n === "&") {
                    if (t === 0)
                        return e;
                    t--
                } else
                    n !== "/$" && n !== "/&" || t++
            }
            e = e.previousSibling
        }
        return null
    }
    function wh(e, t, n) {
        switch (t = uu(n),
        e) {
        case "html":
            if (e = t.documentElement,
            !e)
                throw Error(o(452));
            return e;
        case "head":
            if (e = t.head,
            !e)
                throw Error(o(453));
            return e;
        case "body":
            if (e = t.body,
            !e)
                throw Error(o(454));
            return e;
        default:
            throw Error(o(451))
        }
    }
    function za(e) {
        for (var t = e.attributes; t.length; )
            e.removeAttributeNode(t[0]);
        $u(e)
    }
    var Nt = new Map
      , Ch = new Set;
    function ru(e) {
        return typeof e.getRootNode == "function" ? e.getRootNode() : e.nodeType === 9 ? e : e.ownerDocument
    }
    var sn = X.d;
    X.d = {
        f: Ky,
        r: Jy,
        D: $y,
        C: Fy,
        L: Wy,
        m: Iy,
        X: e0,
        S: Py,
        M: t0
    };
    function Ky() {
        var e = sn.f()
          , t = Ii();
        return e || t
    }
    function Jy(e) {
        var t = il(e);
        t !== null && t.tag === 5 && t.type === "form" ? Vf(t) : sn.r(e)
    }
    var Hl = typeof document > "u" ? null : document;
    function Oh(e, t, n) {
        var l = Hl;
        if (l && typeof t == "string" && t) {
            var i = Et(t);
            i = 'link[rel="' + e + '"][href="' + i + '"]',
            typeof n == "string" && (i += '[crossorigin="' + n + '"]'),
            Ch.has(i) || (Ch.add(i),
            e = {
                rel: e,
                crossOrigin: n,
                href: t
            },
            l.querySelector(i) === null && (t = l.createElement("link"),
            Pe(t, "link", e),
            Ze(t),
            l.head.appendChild(t)))
        }
    }
    function $y(e) {
        sn.D(e),
        Oh("dns-prefetch", e, null)
    }
    function Fy(e, t) {
        sn.C(e, t),
        Oh("preconnect", e, t)
    }
    function Wy(e, t, n) {
        sn.L(e, t, n);
        var l = Hl;
        if (l && e && t) {
            var i = 'link[rel="preload"][as="' + Et(t) + '"]';
            t === "image" && n && n.imageSrcSet ? (i += '[imagesrcset="' + Et(n.imageSrcSet) + '"]',
            typeof n.imageSizes == "string" && (i += '[imagesizes="' + Et(n.imageSizes) + '"]')) : i += '[href="' + Et(e) + '"]';
            var s = i;
            switch (t) {
            case "style":
                s = Bl(e);
                break;
            case "script":
                s = ql(e)
            }
            Nt.has(s) || (e = v({
                rel: "preload",
                href: t === "image" && n && n.imageSrcSet ? void 0 : e,
                as: t
            }, n),
            Nt.set(s, e),
            l.querySelector(i) !== null || t === "style" && l.querySelector(La(s)) || t === "script" && l.querySelector(Da(s)) || (t = l.createElement("link"),
            Pe(t, "link", e),
            Ze(t),
            l.head.appendChild(t)))
        }
    }
    function Iy(e, t) {
        sn.m(e, t);
        var n = Hl;
        if (n && e) {
            var l = t && typeof t.as == "string" ? t.as : "script"
              , i = 'link[rel="modulepreload"][as="' + Et(l) + '"][href="' + Et(e) + '"]'
              , s = i;
            switch (l) {
            case "audioworklet":
            case "paintworklet":
            case "serviceworker":
            case "sharedworker":
            case "worker":
            case "script":
                s = ql(e)
            }
            if (!Nt.has(s) && (e = v({
                rel: "modulepreload",
                href: e
            }, t),
            Nt.set(s, e),
            n.querySelector(i) === null)) {
                switch (l) {
                case "audioworklet":
                case "paintworklet":
                case "serviceworker":
                case "sharedworker":
                case "worker":
                case "script":
                    if (n.querySelector(Da(s)))
                        return
                }
                l = n.createElement("link"),
                Pe(l, "link", e),
                Ze(l),
                n.head.appendChild(l)
            }
        }
    }
    function Py(e, t, n) {
        sn.S(e, t, n);
        var l = Hl;
        if (l && e) {
            var i = ul(l).hoistableStyles
              , s = Bl(e);
            t = t || "default";
            var h = i.get(s);
            if (!h) {
                var y = {
                    loading: 0,
                    preload: null
                };
                if (h = l.querySelector(La(s)))
                    y.loading = 5;
                else {
                    e = v({
                        rel: "stylesheet",
                        href: e,
                        "data-precedence": t
                    }, n),
                    (n = Nt.get(s)) && Js(e, n);
                    var _ = h = l.createElement("link");
                    Ze(_),
                    Pe(_, "link", e),
                    _._p = new Promise(function(M, H) {
                        _.onload = M,
                        _.onerror = H
                    }
                    ),
                    _.addEventListener("load", function() {
                        y.loading |= 1
                    }),
                    _.addEventListener("error", function() {
                        y.loading |= 2
                    }),
                    y.loading |= 4,
                    su(h, t, l)
                }
                h = {
                    type: "stylesheet",
                    instance: h,
                    count: 1,
                    state: y
                },
                i.set(s, h)
            }
        }
    }
    function e0(e, t) {
        sn.X(e, t);
        var n = Hl;
        if (n && e) {
            var l = ul(n).hoistableScripts
              , i = ql(e)
              , s = l.get(i);
            s || (s = n.querySelector(Da(i)),
            s || (e = v({
                src: e,
                async: !0
            }, t),
            (t = Nt.get(i)) && $s(e, t),
            s = n.createElement("script"),
            Ze(s),
            Pe(s, "link", e),
            n.head.appendChild(s)),
            s = {
                type: "script",
                instance: s,
                count: 1,
                state: null
            },
            l.set(i, s))
        }
    }
    function t0(e, t) {
        sn.M(e, t);
        var n = Hl;
        if (n && e) {
            var l = ul(n).hoistableScripts
              , i = ql(e)
              , s = l.get(i);
            s || (s = n.querySelector(Da(i)),
            s || (e = v({
                src: e,
                async: !0,
                type: "module"
            }, t),
            (t = Nt.get(i)) && $s(e, t),
            s = n.createElement("script"),
            Ze(s),
            Pe(s, "link", e),
            n.head.appendChild(s)),
            s = {
                type: "script",
                instance: s,
                count: 1,
                state: null
            },
            l.set(i, s))
        }
    }
    function Th(e, t, n, l) {
        var i = (i = fe.current) ? ru(i) : null;
        if (!i)
            throw Error(o(446));
        switch (e) {
        case "meta":
        case "title":
            return null;
        case "style":
            return typeof n.precedence == "string" && typeof n.href == "string" ? (t = Bl(n.href),
            n = ul(i).hoistableStyles,
            l = n.get(t),
            l || (l = {
                type: "style",
                instance: null,
                count: 0,
                state: null
            },
            n.set(t, l)),
            l) : {
                type: "void",
                instance: null,
                count: 0,
                state: null
            };
        case "link":
            if (n.rel === "stylesheet" && typeof n.href == "string" && typeof n.precedence == "string") {
                e = Bl(n.href);
                var s = ul(i).hoistableStyles
                  , h = s.get(e);
                if (h || (i = i.ownerDocument || i,
                h = {
                    type: "stylesheet",
                    instance: null,
                    count: 0,
                    state: {
                        loading: 0,
                        preload: null
                    }
                },
                s.set(e, h),
                (s = i.querySelector(La(e))) && !s._p && (h.instance = s,
                h.state.loading = 5),
                Nt.has(e) || (n = {
                    rel: "preload",
                    as: "style",
                    href: n.href,
                    crossOrigin: n.crossOrigin,
                    integrity: n.integrity,
                    media: n.media,
                    hrefLang: n.hrefLang,
                    referrerPolicy: n.referrerPolicy
                },
                Nt.set(e, n),
                s || n0(i, e, n, h.state))),
                t && l === null)
                    throw Error(o(528, ""));
                return h
            }
            if (t && l !== null)
                throw Error(o(529, ""));
            return null;
        case "script":
            return t = n.async,
            n = n.src,
            typeof n == "string" && t && typeof t != "function" && typeof t != "symbol" ? (t = ql(n),
            n = ul(i).hoistableScripts,
            l = n.get(t),
            l || (l = {
                type: "script",
                instance: null,
                count: 0,
                state: null
            },
            n.set(t, l)),
            l) : {
                type: "void",
                instance: null,
                count: 0,
                state: null
            };
        default:
            throw Error(o(444, e))
        }
    }
    function Bl(e) {
        return 'href="' + Et(e) + '"'
    }
    function La(e) {
        return 'link[rel="stylesheet"][' + e + "]"
    }
    function Ah(e) {
        return v({}, e, {
            "data-precedence": e.precedence,
            precedence: null
        })
    }
    function n0(e, t, n, l) {
        e.querySelector('link[rel="preload"][as="style"][' + t + "]") ? l.loading = 1 : (t = e.createElement("link"),
        l.preload = t,
        t.addEventListener("load", function() {
            return l.loading |= 1
        }),
        t.addEventListener("error", function() {
            return l.loading |= 2
        }),
        Pe(t, "link", n),
        Ze(t),
        e.head.appendChild(t))
    }
    function ql(e) {
        return '[src="' + Et(e) + '"]'
    }
    function Da(e) {
        return "script[async]" + e
    }
    function Rh(e, t, n) {
        if (t.count++,
        t.instance === null)
            switch (t.type) {
            case "style":
                var l = e.querySelector('style[data-href~="' + Et(n.href) + '"]');
                if (l)
                    return t.instance = l,
                    Ze(l),
                    l;
                var i = v({}, n, {
                    "data-href": n.href,
                    "data-precedence": n.precedence,
                    href: null,
                    precedence: null
                });
                return l = (e.ownerDocument || e).createElement("style"),
                Ze(l),
                Pe(l, "style", i),
                su(l, n.precedence, e),
                t.instance = l;
            case "stylesheet":
                i = Bl(n.href);
                var s = e.querySelector(La(i));
                if (s)
                    return t.state.loading |= 4,
                    t.instance = s,
                    Ze(s),
                    s;
                l = Ah(n),
                (i = Nt.get(i)) && Js(l, i),
                s = (e.ownerDocument || e).createElement("link"),
                Ze(s);
                var h = s;
                return h._p = new Promise(function(y, _) {
                    h.onload = y,
                    h.onerror = _
                }
                ),
                Pe(s, "link", l),
                t.state.loading |= 4,
                su(s, n.precedence, e),
                t.instance = s;
            case "script":
                return s = ql(n.src),
                (i = e.querySelector(Da(s))) ? (t.instance = i,
                Ze(i),
                i) : (l = n,
                (i = Nt.get(s)) && (l = v({}, n),
                $s(l, i)),
                e = e.ownerDocument || e,
                i = e.createElement("script"),
                Ze(i),
                Pe(i, "link", l),
                e.head.appendChild(i),
                t.instance = i);
            case "void":
                return null;
            default:
                throw Error(o(443, t.type))
            }
        else
            t.type === "stylesheet" && (t.state.loading & 4) === 0 && (l = t.instance,
            t.state.loading |= 4,
            su(l, n.precedence, e));
        return t.instance
    }
    function su(e, t, n) {
        for (var l = n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'), i = l.length ? l[l.length - 1] : null, s = i, h = 0; h < l.length; h++) {
            var y = l[h];
            if (y.dataset.precedence === t)
                s = y;
            else if (s !== i)
                break
        }
        s ? s.parentNode.insertBefore(e, s.nextSibling) : (t = n.nodeType === 9 ? n.head : n,
        t.insertBefore(e, t.firstChild))
    }
    function Js(e, t) {
        e.crossOrigin == null && (e.crossOrigin = t.crossOrigin),
        e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy),
        e.title == null && (e.title = t.title)
    }
    function $s(e, t) {
        e.crossOrigin == null && (e.crossOrigin = t.crossOrigin),
        e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy),
        e.integrity == null && (e.integrity = t.integrity)
    }
    var ou = null;
    function Nh(e, t, n) {
        if (ou === null) {
            var l = new Map
              , i = ou = new Map;
            i.set(n, l)
        } else
            i = ou,
            l = i.get(n),
            l || (l = new Map,
            i.set(n, l));
        if (l.has(e))
            return l;
        for (l.set(e, null),
        n = n.getElementsByTagName(e),
        i = 0; i < n.length; i++) {
            var s = n[i];
            if (!(s[Fl] || s[$e] || e === "link" && s.getAttribute("rel") === "stylesheet") && s.namespaceURI !== "http://www.w3.org/2000/svg") {
                var h = s.getAttribute(t) || "";
                h = e + h;
                var y = l.get(h);
                y ? y.push(s) : l.set(h, [s])
            }
        }
        return l
    }
    function Mh(e, t, n) {
        e = e.ownerDocument || e,
        e.head.insertBefore(n, t === "title" ? e.querySelector("head > title") : null)
    }
    function l0(e, t, n) {
        if (n === 1 || t.itemProp != null)
            return !1;
        switch (e) {
        case "meta":
        case "title":
            return !0;
        case "style":
            if (typeof t.precedence != "string" || typeof t.href != "string" || t.href === "")
                break;
            return !0;
        case "link":
            if (typeof t.rel != "string" || typeof t.href != "string" || t.href === "" || t.onLoad || t.onError)
                break;
            return t.rel === "stylesheet" ? (e = t.disabled,
            typeof t.precedence == "string" && e == null) : !0;
        case "script":
            if (t.async && typeof t.async != "function" && typeof t.async != "symbol" && !t.onLoad && !t.onError && t.src && typeof t.src == "string")
                return !0
        }
        return !1
    }
    function zh(e) {
        return !(e.type === "stylesheet" && (e.state.loading & 3) === 0)
    }
    function a0(e, t, n, l) {
        if (n.type === "stylesheet" && (typeof l.media != "string" || matchMedia(l.media).matches !== !1) && (n.state.loading & 4) === 0) {
            if (n.instance === null) {
                var i = Bl(l.href)
                  , s = t.querySelector(La(i));
                if (s) {
                    t = s._p,
                    t !== null && typeof t == "object" && typeof t.then == "function" && (e.count++,
                    e = cu.bind(e),
                    t.then(e, e)),
                    n.state.loading |= 4,
                    n.instance = s,
                    Ze(s);
                    return
                }
                s = t.ownerDocument || t,
                l = Ah(l),
                (i = Nt.get(i)) && Js(l, i),
                s = s.createElement("link"),
                Ze(s);
                var h = s;
                h._p = new Promise(function(y, _) {
                    h.onload = y,
                    h.onerror = _
                }
                ),
                Pe(s, "link", l),
                n.instance = s
            }
            e.stylesheets === null && (e.stylesheets = new Map),
            e.stylesheets.set(n, t),
            (t = n.state.preload) && (n.state.loading & 3) === 0 && (e.count++,
            n = cu.bind(e),
            t.addEventListener("load", n),
            t.addEventListener("error", n))
        }
    }
    var Fs = 0;
    function i0(e, t) {
        return e.stylesheets && e.count === 0 && du(e, e.stylesheets),
        0 < e.count || 0 < e.imgCount ? function(n) {
            var l = setTimeout(function() {
                if (e.stylesheets && du(e, e.stylesheets),
                e.unsuspend) {
                    var s = e.unsuspend;
                    e.unsuspend = null,
                    s()
                }
            }, 6e4 + t);
            0 < e.imgBytes && Fs === 0 && (Fs = 62500 * qy());
            var i = setTimeout(function() {
                if (e.waitingForImages = !1,
                e.count === 0 && (e.stylesheets && du(e, e.stylesheets),
                e.unsuspend)) {
                    var s = e.unsuspend;
                    e.unsuspend = null,
                    s()
                }
            }, (e.imgBytes > Fs ? 50 : 800) + t);
            return e.unsuspend = n,
            function() {
                e.unsuspend = null,
                clearTimeout(l),
                clearTimeout(i)
            }
        }
        : null
    }
    function cu() {
        if (this.count--,
        this.count === 0 && (this.imgCount === 0 || !this.waitingForImages)) {
            if (this.stylesheets)
                du(this, this.stylesheets);
            else if (this.unsuspend) {
                var e = this.unsuspend;
                this.unsuspend = null,
                e()
            }
        }
    }
    var fu = null;
    function du(e, t) {
        e.stylesheets = null,
        e.unsuspend !== null && (e.count++,
        fu = new Map,
        t.forEach(u0, e),
        fu = null,
        cu.call(e))
    }
    function u0(e, t) {
        if (!(t.state.loading & 4)) {
            var n = fu.get(e);
            if (n)
                var l = n.get(null);
            else {
                n = new Map,
                fu.set(e, n);
                for (var i = e.querySelectorAll("link[data-precedence],style[data-precedence]"), s = 0; s < i.length; s++) {
                    var h = i[s];
                    (h.nodeName === "LINK" || h.getAttribute("media") !== "not all") && (n.set(h.dataset.precedence, h),
                    l = h)
                }
                l && n.set(null, l)
            }
            i = t.instance,
            h = i.getAttribute("data-precedence"),
            s = n.get(h) || l,
            s === l && n.set(null, i),
            n.set(h, i),
            this.count++,
            l = cu.bind(this),
            i.addEventListener("load", l),
            i.addEventListener("error", l),
            s ? s.parentNode.insertBefore(i, s.nextSibling) : (e = e.nodeType === 9 ? e.head : e,
            e.insertBefore(i, e.firstChild)),
            t.state.loading |= 4
        }
    }
    var ja = {
        $$typeof: V,
        Provider: null,
        Consumer: null,
        _currentValue: te,
        _currentValue2: te,
        _threadCount: 0
    };
    function r0(e, t, n, l, i, s, h, y, _) {
        this.tag = 1,
        this.containerInfo = e,
        this.pingCache = this.current = this.pendingChildren = null,
        this.timeoutHandle = -1,
        this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null,
        this.callbackPriority = 0,
        this.expirationTimes = ku(-1),
        this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0,
        this.entanglements = ku(0),
        this.hiddenUpdates = ku(null),
        this.identifierPrefix = l,
        this.onUncaughtError = i,
        this.onCaughtError = s,
        this.onRecoverableError = h,
        this.pooledCache = null,
        this.pooledCacheLanes = 0,
        this.formState = _,
        this.incompleteTransitions = new Map
    }
    function Lh(e, t, n, l, i, s, h, y, _, M, H, Y) {
        return e = new r0(e,t,n,h,_,M,H,Y,y),
        t = 1,
        s === !0 && (t |= 24),
        s = gt(3, null, null, t),
        e.current = s,
        s.stateNode = e,
        t = Rr(),
        t.refCount++,
        e.pooledCache = t,
        t.refCount++,
        s.memoizedState = {
            element: l,
            isDehydrated: n,
            cache: t
        },
        Lr(s),
        e
    }
    function Dh(e) {
        return e ? (e = pl,
        e) : pl
    }
    function jh(e, t, n, l, i, s) {
        i = Dh(i),
        l.context === null ? l.context = i : l.pendingContext = i,
        l = Sn(t),
        l.payload = {
            element: n
        },
        s = s === void 0 ? null : s,
        s !== null && (l.callback = s),
        n = En(e, l, t),
        n !== null && (ct(n, e, t),
        ha(n, e, t))
    }
    function Uh(e, t) {
        if (e = e.memoizedState,
        e !== null && e.dehydrated !== null) {
            var n = e.retryLane;
            e.retryLane = n !== 0 && n < t ? n : t
        }
    }
    function Ws(e, t) {
        Uh(e, t),
        (e = e.alternate) && Uh(e, t)
    }
    function Hh(e) {
        if (e.tag === 13 || e.tag === 31) {
            var t = Xn(e, 67108864);
            t !== null && ct(t, e, 67108864),
            Ws(e, 67108864)
        }
    }
    function Bh(e) {
        if (e.tag === 13 || e.tag === 31) {
            var t = xt();
            t = Zu(t);
            var n = Xn(e, t);
            n !== null && ct(n, e, t),
            Ws(e, t)
        }
    }
    var hu = !0;
    function s0(e, t, n, l) {
        var i = j.T;
        j.T = null;
        var s = X.p;
        try {
            X.p = 2,
            Is(e, t, n, l)
        } finally {
            X.p = s,
            j.T = i
        }
    }
    function o0(e, t, n, l) {
        var i = j.T;
        j.T = null;
        var s = X.p;
        try {
            X.p = 8,
            Is(e, t, n, l)
        } finally {
            X.p = s,
            j.T = i
        }
    }
    function Is(e, t, n, l) {
        if (hu) {
            var i = Ps(l);
            if (i === null)
                Bs(e, t, l, mu, n),
                Gh(e, l);
            else if (f0(i, e, t, n, l))
                l.stopPropagation();
            else if (Gh(e, l),
            t & 4 && -1 < c0.indexOf(e)) {
                for (; i !== null; ) {
                    var s = il(i);
                    if (s !== null)
                        switch (s.tag) {
                        case 3:
                            if (s = s.stateNode,
                            s.current.memoizedState.isDehydrated) {
                                var h = qn(s.pendingLanes);
                                if (h !== 0) {
                                    var y = s;
                                    for (y.pendingLanes |= 2,
                                    y.entangledLanes |= 2; h; ) {
                                        var _ = 1 << 31 - ht(h);
                                        y.entanglements[1] |= _,
                                        h &= ~_
                                    }
                                    Gt(s),
                                    (Se & 6) === 0 && (Fi = ft() + 500,
                                    Ra(0))
                                }
                            }
                            break;
                        case 31:
                        case 13:
                            y = Xn(s, 2),
                            y !== null && ct(y, s, 2),
                            Ii(),
                            Ws(s, 2)
                        }
                    if (s = Ps(l),
                    s === null && Bs(e, t, l, mu, n),
                    s === i)
                        break;
                    i = s
                }
                i !== null && l.stopPropagation()
            } else
                Bs(e, t, l, null, n)
        }
    }
    function Ps(e) {
        return e = tr(e),
        eo(e)
    }
    var mu = null;
    function eo(e) {
        if (mu = null,
        e = al(e),
        e !== null) {
            var t = f(e);
            if (t === null)
                e = null;
            else {
                var n = t.tag;
                if (n === 13) {
                    if (e = d(t),
                    e !== null)
                        return e;
                    e = null
                } else if (n === 31) {
                    if (e = m(t),
                    e !== null)
                        return e;
                    e = null
                } else if (n === 3) {
                    if (t.stateNode.current.memoizedState.isDehydrated)
                        return t.tag === 3 ? t.stateNode.containerInfo : null;
                    e = null
                } else
                    t !== e && (e = null)
            }
        }
        return mu = e,
        null
    }
    function qh(e) {
        switch (e) {
        case "beforetoggle":
        case "cancel":
        case "click":
        case "close":
        case "contextmenu":
        case "copy":
        case "cut":
        case "auxclick":
        case "dblclick":
        case "dragend":
        case "dragstart":
        case "drop":
        case "focusin":
        case "focusout":
        case "input":
        case "invalid":
        case "keydown":
        case "keypress":
        case "keyup":
        case "mousedown":
        case "mouseup":
        case "paste":
        case "pause":
        case "play":
        case "pointercancel":
        case "pointerdown":
        case "pointerup":
        case "ratechange":
        case "reset":
        case "resize":
        case "seeked":
        case "submit":
        case "toggle":
        case "touchcancel":
        case "touchend":
        case "touchstart":
        case "volumechange":
        case "change":
        case "selectionchange":
        case "textInput":
        case "compositionstart":
        case "compositionend":
        case "compositionupdate":
        case "beforeblur":
        case "afterblur":
        case "beforeinput":
        case "blur":
        case "fullscreenchange":
        case "focus":
        case "hashchange":
        case "popstate":
        case "select":
        case "selectstart":
            return 2;
        case "drag":
        case "dragenter":
        case "dragexit":
        case "dragleave":
        case "dragover":
        case "mousemove":
        case "mouseout":
        case "mouseover":
        case "pointermove":
        case "pointerout":
        case "pointerover":
        case "scroll":
        case "touchmove":
        case "wheel":
        case "mouseenter":
        case "mouseleave":
        case "pointerenter":
        case "pointerleave":
            return 8;
        case "message":
            switch ($g()) {
            case Zo:
                return 2;
            case Ko:
                return 8;
            case li:
            case Fg:
                return 32;
            case Jo:
                return 268435456;
            default:
                return 32
            }
        default:
            return 32
        }
    }
    var to = !1
      , Ln = null
      , Dn = null
      , jn = null
      , Ua = new Map
      , Ha = new Map
      , Un = []
      , c0 = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");
    function Gh(e, t) {
        switch (e) {
        case "focusin":
        case "focusout":
            Ln = null;
            break;
        case "dragenter":
        case "dragleave":
            Dn = null;
            break;
        case "mouseover":
        case "mouseout":
            jn = null;
            break;
        case "pointerover":
        case "pointerout":
            Ua.delete(t.pointerId);
            break;
        case "gotpointercapture":
        case "lostpointercapture":
            Ha.delete(t.pointerId)
        }
    }
    function Ba(e, t, n, l, i, s) {
        return e === null || e.nativeEvent !== s ? (e = {
            blockedOn: t,
            domEventName: n,
            eventSystemFlags: l,
            nativeEvent: s,
            targetContainers: [i]
        },
        t !== null && (t = il(t),
        t !== null && Hh(t)),
        e) : (e.eventSystemFlags |= l,
        t = e.targetContainers,
        i !== null && t.indexOf(i) === -1 && t.push(i),
        e)
    }
    function f0(e, t, n, l, i) {
        switch (t) {
        case "focusin":
            return Ln = Ba(Ln, e, t, n, l, i),
            !0;
        case "dragenter":
            return Dn = Ba(Dn, e, t, n, l, i),
            !0;
        case "mouseover":
            return jn = Ba(jn, e, t, n, l, i),
            !0;
        case "pointerover":
            var s = i.pointerId;
            return Ua.set(s, Ba(Ua.get(s) || null, e, t, n, l, i)),
            !0;
        case "gotpointercapture":
            return s = i.pointerId,
            Ha.set(s, Ba(Ha.get(s) || null, e, t, n, l, i)),
            !0
        }
        return !1
    }
    function Yh(e) {
        var t = al(e.target);
        if (t !== null) {
            var n = f(t);
            if (n !== null) {
                if (t = n.tag,
                t === 13) {
                    if (t = d(n),
                    t !== null) {
                        e.blockedOn = t,
                        ec(e.priority, function() {
                            Bh(n)
                        });
                        return
                    }
                } else if (t === 31) {
                    if (t = m(n),
                    t !== null) {
                        e.blockedOn = t,
                        ec(e.priority, function() {
                            Bh(n)
                        });
                        return
                    }
                } else if (t === 3 && n.stateNode.current.memoizedState.isDehydrated) {
                    e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
                    return
                }
            }
        }
        e.blockedOn = null
    }
    function gu(e) {
        if (e.blockedOn !== null)
            return !1;
        for (var t = e.targetContainers; 0 < t.length; ) {
            var n = Ps(e.nativeEvent);
            if (n === null) {
                n = e.nativeEvent;
                var l = new n.constructor(n.type,n);
                er = l,
                n.target.dispatchEvent(l),
                er = null
            } else
                return t = il(n),
                t !== null && Hh(t),
                e.blockedOn = n,
                !1;
            t.shift()
        }
        return !0
    }
    function Vh(e, t, n) {
        gu(e) && n.delete(t)
    }
    function d0() {
        to = !1,
        Ln !== null && gu(Ln) && (Ln = null),
        Dn !== null && gu(Dn) && (Dn = null),
        jn !== null && gu(jn) && (jn = null),
        Ua.forEach(Vh),
        Ha.forEach(Vh)
    }
    function pu(e, t) {
        e.blockedOn === t && (e.blockedOn = null,
        to || (to = !0,
        u.unstable_scheduleCallback(u.unstable_NormalPriority, d0)))
    }
    var yu = null;
    function Qh(e) {
        yu !== e && (yu = e,
        u.unstable_scheduleCallback(u.unstable_NormalPriority, function() {
            yu === e && (yu = null);
            for (var t = 0; t < e.length; t += 3) {
                var n = e[t]
                  , l = e[t + 1]
                  , i = e[t + 2];
                if (typeof l != "function") {
                    if (eo(l || n) === null)
                        continue;
                    break
                }
                var s = il(n);
                s !== null && (e.splice(t, 3),
                t -= 3,
                Pr(s, {
                    pending: !0,
                    data: i,
                    method: n.method,
                    action: l
                }, l, i))
            }
        }))
    }
    function Gl(e) {
        function t(_) {
            return pu(_, e)
        }
        Ln !== null && pu(Ln, e),
        Dn !== null && pu(Dn, e),
        jn !== null && pu(jn, e),
        Ua.forEach(t),
        Ha.forEach(t);
        for (var n = 0; n < Un.length; n++) {
            var l = Un[n];
            l.blockedOn === e && (l.blockedOn = null)
        }
        for (; 0 < Un.length && (n = Un[0],
        n.blockedOn === null); )
            Yh(n),
            n.blockedOn === null && Un.shift();
        if (n = (e.ownerDocument || e).$$reactFormReplay,
        n != null)
            for (l = 0; l < n.length; l += 3) {
                var i = n[l]
                  , s = n[l + 1]
                  , h = i[at] || null;
                if (typeof s == "function")
                    h || Qh(n);
                else if (h) {
                    var y = null;
                    if (s && s.hasAttribute("formAction")) {
                        if (i = s,
                        h = s[at] || null)
                            y = h.formAction;
                        else if (eo(i) !== null)
                            continue
                    } else
                        y = h.action;
                    typeof y == "function" ? n[l + 1] = y : (n.splice(l, 3),
                    l -= 3),
                    Qh(n)
                }
            }
    }
    function Xh() {
        function e(s) {
            s.canIntercept && s.info === "react-transition" && s.intercept({
                handler: function() {
                    return new Promise(function(h) {
                        return i = h
                    }
                    )
                },
                focusReset: "manual",
                scroll: "manual"
            })
        }
        function t() {
            i !== null && (i(),
            i = null),
            l || setTimeout(n, 20)
        }
        function n() {
            if (!l && !navigation.transition) {
                var s = navigation.currentEntry;
                s && s.url != null && navigation.navigate(s.url, {
                    state: s.getState(),
                    info: "react-transition",
                    history: "replace"
                })
            }
        }
        if (typeof navigation == "object") {
            var l = !1
              , i = null;
            return navigation.addEventListener("navigate", e),
            navigation.addEventListener("navigatesuccess", t),
            navigation.addEventListener("navigateerror", t),
            setTimeout(n, 100),
            function() {
                l = !0,
                navigation.removeEventListener("navigate", e),
                navigation.removeEventListener("navigatesuccess", t),
                navigation.removeEventListener("navigateerror", t),
                i !== null && (i(),
                i = null)
            }
        }
    }
    function no(e) {
        this._internalRoot = e
    }
    vu.prototype.render = no.prototype.render = function(e) {
        var t = this._internalRoot;
        if (t === null)
            throw Error(o(409));
        var n = t.current
          , l = xt();
        jh(n, l, e, t, null, null)
    }
    ,
    vu.prototype.unmount = no.prototype.unmount = function() {
        var e = this._internalRoot;
        if (e !== null) {
            this._internalRoot = null;
            var t = e.containerInfo;
            jh(e.current, 2, null, e, null, null),
            Ii(),
            t[ll] = null
        }
    }
    ;
    function vu(e) {
        this._internalRoot = e
    }
    vu.prototype.unstable_scheduleHydration = function(e) {
        if (e) {
            var t = Po();
            e = {
                blockedOn: null,
                target: e,
                priority: t
            };
            for (var n = 0; n < Un.length && t !== 0 && t < Un[n].priority; n++)
                ;
            Un.splice(n, 0, e),
            n === 0 && Yh(e)
        }
    }
    ;
    var kh = a.version;
    if (kh !== "19.2.4")
        throw Error(o(527, kh, "19.2.4"));
    X.findDOMNode = function(e) {
        var t = e._reactInternals;
        if (t === void 0)
            throw typeof e.render == "function" ? Error(o(188)) : (e = Object.keys(e).join(","),
            Error(o(268, e)));
        return e = p(t),
        e = e !== null ? b(e) : null,
        e = e === null ? null : e.stateNode,
        e
    }
    ;
    var h0 = {
        bundleType: 0,
        version: "19.2.4",
        rendererPackageName: "react-dom",
        currentDispatcherRef: j,
        reconcilerVersion: "19.2.4"
    };
    if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
        var bu = __REACT_DEVTOOLS_GLOBAL_HOOK__;
        if (!bu.isDisabled && bu.supportsFiber)
            try {
                Kl = bu.inject(h0),
                dt = bu
            } catch {}
    }
    return Qa.createRoot = function(e, t) {
        if (!c(e))
            throw Error(o(299));
        var n = !1
          , l = ""
          , i = If
          , s = Pf
          , h = ed;
        return t != null && (t.unstable_strictMode === !0 && (n = !0),
        t.identifierPrefix !== void 0 && (l = t.identifierPrefix),
        t.onUncaughtError !== void 0 && (i = t.onUncaughtError),
        t.onCaughtError !== void 0 && (s = t.onCaughtError),
        t.onRecoverableError !== void 0 && (h = t.onRecoverableError)),
        t = Lh(e, 1, !1, null, null, n, l, null, i, s, h, Xh),
        e[ll] = t.current,
        Hs(e),
        new no(t)
    }
    ,
    Qa.hydrateRoot = function(e, t, n) {
        if (!c(e))
            throw Error(o(299));
        var l = !1
          , i = ""
          , s = If
          , h = Pf
          , y = ed
          , _ = null;
        return n != null && (n.unstable_strictMode === !0 && (l = !0),
        n.identifierPrefix !== void 0 && (i = n.identifierPrefix),
        n.onUncaughtError !== void 0 && (s = n.onUncaughtError),
        n.onCaughtError !== void 0 && (h = n.onCaughtError),
        n.onRecoverableError !== void 0 && (y = n.onRecoverableError),
        n.formState !== void 0 && (_ = n.formState)),
        t = Lh(e, 1, !0, t, n ?? null, l, i, _, s, h, y, Xh),
        t.context = Dh(null),
        n = t.current,
        l = xt(),
        l = Zu(l),
        i = Sn(l),
        i.callback = null,
        En(n, i, l),
        n = l,
        t.current.lanes = n,
        $l(t, n),
        Gt(t),
        e[ll] = t.current,
        Hs(e),
        new vu(t)
    }
    ,
    Qa.version = "19.2.4",
    Qa
}
var $m;
function hb() {
    if ($m)
        return _o.exports;
    $m = 1;
    function u() {
        if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
            try {
                __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(u)
            } catch (a) {
                console.error(a)
            }
    }
    return u(),
    _o.exports = db(),
    _o.exports
}
var mb = hb();
var Fm = "popstate";
function gb(u={}) {
    function a(o, c) {
        let {pathname: f, search: d, hash: m} = o.location;
        return Do("", {
            pathname: f,
            search: d,
            hash: m
        }, c.state && c.state.usr || null, c.state && c.state.key || "default")
    }
    function r(o, c) {
        return typeof c == "string" ? c : Wa(c)
    }
    return yb(a, r, null, u)
}
function ke(u, a) {
    if (u === !1 || u === null || typeof u > "u")
        throw new Error(a)
}
function Qt(u, a) {
    if (!u) {
        typeof console < "u" && console.warn(a);
        try {
            throw new Error(a)
        } catch {}
    }
}
function pb() {
    return Math.random().toString(36).substring(2, 10)
}
function Wm(u, a) {
    return {
        usr: u.state,
        key: u.key,
        idx: a
    }
}
function Do(u, a, r=null, o) {
    return {
        pathname: typeof u == "string" ? u : u.pathname,
        search: "",
        hash: "",
        ...typeof a == "string" ? Pa(a) : a,
        state: r,
        key: a && a.key || o || pb()
    }
}
function Wa({pathname: u="/", search: a="", hash: r=""}) {
    return a && a !== "?" && (u += a.charAt(0) === "?" ? a : "?" + a),
    r && r !== "#" && (u += r.charAt(0) === "#" ? r : "#" + r),
    u
}
function Pa(u) {
    let a = {};
    if (u) {
        let r = u.indexOf("#");
        r >= 0 && (a.hash = u.substring(r),
        u = u.substring(0, r));
        let o = u.indexOf("?");
        o >= 0 && (a.search = u.substring(o),
        u = u.substring(0, o)),
        u && (a.pathname = u)
    }
    return a
}
function yb(u, a, r, o={}) {
    let {window: c=document.defaultView, v5Compat: f=!1} = o
      , d = c.history
      , m = "POP"
      , g = null
      , p = b();
    p == null && (p = 0,
    d.replaceState({
        ...d.state,
        idx: p
    }, ""));
    function b() {
        return (d.state || {
            idx: null
        }).idx
    }
    function v() {
        m = "POP";
        let w = b()
          , L = w == null ? null : w - p;
        p = w,
        g && g({
            action: m,
            location: T.location,
            delta: L
        })
    }
    function S(w, L) {
        m = "PUSH";
        let U = Do(T.location, w, L);
        p = b() + 1;
        let V = Wm(U, p)
          , J = T.createHref(U);
        try {
            d.pushState(V, "", J)
        } catch (W) {
            if (W instanceof DOMException && W.name === "DataCloneError")
                throw W;
            c.location.assign(J)
        }
        f && g && g({
            action: m,
            location: T.location,
            delta: 1
        })
    }
    function x(w, L) {
        m = "REPLACE";
        let U = Do(T.location, w, L);
        p = b();
        let V = Wm(U, p)
          , J = T.createHref(U);
        d.replaceState(V, "", J),
        f && g && g({
            action: m,
            location: T.location,
            delta: 0
        })
    }
    function E(w) {
        return vb(w)
    }
    let T = {
        get action() {
            return m
        },
        get location() {
            return u(c, d)
        },
        listen(w) {
            if (g)
                throw new Error("A history only accepts one active listener");
            return c.addEventListener(Fm, v),
            g = w,
            () => {
                c.removeEventListener(Fm, v),
                g = null
            }
        },
        createHref(w) {
            return a(c, w)
        },
        createURL: E,
        encodeLocation(w) {
            let L = E(w);
            return {
                pathname: L.pathname,
                search: L.search,
                hash: L.hash
            }
        },
        push: S,
        replace: x,
        go(w) {
            return d.go(w)
        }
    };
    return T
}
function vb(u, a=!1) {
    let r = "http://localhost";
    typeof window < "u" && (r = window.location.origin !== "null" ? window.location.origin : window.location.href),
    ke(r, "No window.location.(origin|href) available to create URL");
    let o = typeof u == "string" ? u : Wa(u);
    return o = o.replace(/ $/, "%20"),
    !a && o.startsWith("//") && (o = r + o),
    new URL(o,r)
}
function _g(u, a, r="/") {
    return bb(u, a, r, !1)
}
function bb(u, a, r, o) {
    let c = typeof a == "string" ? Pa(a) : a
      , f = cn(c.pathname || "/", r);
    if (f == null)
        return null;
    let d = wg(u);
    xb(d);
    let m = null;
    for (let g = 0; m == null && g < d.length; ++g) {
        let p = Mb(f);
        m = Rb(d[g], p, o)
    }
    return m
}
function wg(u, a=[], r=[], o="", c=!1) {
    let f = (d, m, g=c, p) => {
        let b = {
            relativePath: p === void 0 ? d.path || "" : p,
            caseSensitive: d.caseSensitive === !0,
            childrenIndex: m,
            route: d
        };
        if (b.relativePath.startsWith("/")) {
            if (!b.relativePath.startsWith(o) && g)
                return;
            ke(b.relativePath.startsWith(o), `Absolute route path "${b.relativePath}" nested under path "${o}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`),
            b.relativePath = b.relativePath.slice(o.length)
        }
        let v = on([o, b.relativePath])
          , S = r.concat(b);
        d.children && d.children.length > 0 && (ke(d.index !== !0, `Index routes must not have child routes. Please remove all child routes from route path "${v}".`),
        wg(d.children, a, S, v, g)),
        !(d.path == null && !d.index) && a.push({
            path: v,
            score: Tb(v, d.index),
            routesMeta: S
        })
    }
    ;
    return u.forEach( (d, m) => {
        if (d.path === "" || !d.path?.includes("?"))
            f(d, m);
        else
            for (let g of Cg(d.path))
                f(d, m, !0, g)
    }
    ),
    a
}
function Cg(u) {
    let a = u.split("/");
    if (a.length === 0)
        return [];
    let[r,...o] = a
      , c = r.endsWith("?")
      , f = r.replace(/\?$/, "");
    if (o.length === 0)
        return c ? [f, ""] : [f];
    let d = Cg(o.join("/"))
      , m = [];
    return m.push(...d.map(g => g === "" ? f : [f, g].join("/"))),
    c && m.push(...d),
    m.map(g => u.startsWith("/") && g === "" ? "/" : g)
}
function xb(u) {
    u.sort( (a, r) => a.score !== r.score ? r.score - a.score : Ab(a.routesMeta.map(o => o.childrenIndex), r.routesMeta.map(o => o.childrenIndex)))
}
var Sb = /^:[\w-]+$/
  , Eb = 3
  , _b = 2
  , wb = 1
  , Cb = 10
  , Ob = -2
  , Im = u => u === "*";
function Tb(u, a) {
    let r = u.split("/")
      , o = r.length;
    return r.some(Im) && (o += Ob),
    a && (o += _b),
    r.filter(c => !Im(c)).reduce( (c, f) => c + (Sb.test(f) ? Eb : f === "" ? wb : Cb), o)
}
function Ab(u, a) {
    return u.length === a.length && u.slice(0, -1).every( (o, c) => o === a[c]) ? u[u.length - 1] - a[a.length - 1] : 0
}
function Rb(u, a, r=!1) {
    let {routesMeta: o} = u
      , c = {}
      , f = "/"
      , d = [];
    for (let m = 0; m < o.length; ++m) {
        let g = o[m]
          , p = m === o.length - 1
          , b = f === "/" ? a : a.slice(f.length) || "/"
          , v = Lu({
            path: g.relativePath,
            caseSensitive: g.caseSensitive,
            end: p
        }, b)
          , S = g.route;
        if (!v && p && r && !o[o.length - 1].route.index && (v = Lu({
            path: g.relativePath,
            caseSensitive: g.caseSensitive,
            end: !1
        }, b)),
        !v)
            return null;
        Object.assign(c, v.params),
        d.push({
            params: c,
            pathname: on([f, v.pathname]),
            pathnameBase: jb(on([f, v.pathnameBase])),
            route: S
        }),
        v.pathnameBase !== "/" && (f = on([f, v.pathnameBase]))
    }
    return d
}
function Lu(u, a) {
    typeof u == "string" && (u = {
        path: u,
        caseSensitive: !1,
        end: !0
    });
    let[r,o] = Nb(u.path, u.caseSensitive, u.end)
      , c = a.match(r);
    if (!c)
        return null;
    let f = c[0]
      , d = f.replace(/(.)\/+$/, "$1")
      , m = c.slice(1);
    return {
        params: o.reduce( (p, {paramName: b, isOptional: v}, S) => {
            if (b === "*") {
                let E = m[S] || "";
                d = f.slice(0, f.length - E.length).replace(/(.)\/+$/, "$1")
            }
            const x = m[S];
            return v && !x ? p[b] = void 0 : p[b] = (x || "").replace(/%2F/g, "/"),
            p
        }
        , {}),
        pathname: f,
        pathnameBase: d,
        pattern: u
    }
}
function Nb(u, a=!1, r=!0) {
    Qt(u === "*" || !u.endsWith("*") || u.endsWith("/*"), `Route path "${u}" will be treated as if it were "${u.replace(/\*$/, "/*")}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${u.replace(/\*$/, "/*")}".`);
    let o = []
      , c = "^" + u.replace(/\/*\*?$/, "").replace(/^\/*/, "/").replace(/[\\.*+^${}|()[\]]/g, "\\$&").replace(/\/:([\w-]+)(\?)?/g, (d, m, g) => (o.push({
        paramName: m,
        isOptional: g != null
    }),
    g ? "/?([^\\/]+)?" : "/([^\\/]+)")).replace(/\/([\w-]+)\?(\/|$)/g, "(/$1)?$2");
    return u.endsWith("*") ? (o.push({
        paramName: "*"
    }),
    c += u === "*" || u === "/*" ? "(.*)$" : "(?:\\/(.+)|\\/*)$") : r ? c += "\\/*$" : u !== "" && u !== "/" && (c += "(?:(?=\\/|$))"),
    [new RegExp(c,a ? void 0 : "i"), o]
}
function Mb(u) {
    try {
        return u.split("/").map(a => decodeURIComponent(a).replace(/\//g, "%2F")).join("/")
    } catch (a) {
        return Qt(!1, `The URL path "${u}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${a}).`),
        u
    }
}
function cn(u, a) {
    if (a === "/")
        return u;
    if (!u.toLowerCase().startsWith(a.toLowerCase()))
        return null;
    let r = a.endsWith("/") ? a.length - 1 : a.length
      , o = u.charAt(r);
    return o && o !== "/" ? null : u.slice(r) || "/"
}
var zb = /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i;
function Lb(u, a="/") {
    let {pathname: r, search: o="", hash: c=""} = typeof u == "string" ? Pa(u) : u, f;
    return r ? (r = r.replace(/\/\/+/g, "/"),
    r.startsWith("/") ? f = Pm(r.substring(1), "/") : f = Pm(r, a)) : f = a,
    {
        pathname: f,
        search: Ub(o),
        hash: Hb(c)
    }
}
function Pm(u, a) {
    let r = a.replace(/\/+$/, "").split("/");
    return u.split("/").forEach(c => {
        c === ".." ? r.length > 1 && r.pop() : c !== "." && r.push(c)
    }
    ),
    r.length > 1 ? r.join("/") : "/"
}
function To(u, a, r, o) {
    return `Cannot include a '${u}' character in a manually specified \`to.${a}\` field [${JSON.stringify(o)}].  Please separate it out to the \`to.${r}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`
}
function Db(u) {
    return u.filter( (a, r) => r === 0 || a.route.path && a.route.path.length > 0)
}
function Og(u) {
    let a = Db(u);
    return a.map( (r, o) => o === a.length - 1 ? r.pathname : r.pathnameBase)
}
function Tg(u, a, r, o=!1) {
    let c;
    typeof u == "string" ? c = Pa(u) : (c = {
        ...u
    },
    ke(!c.pathname || !c.pathname.includes("?"), To("?", "pathname", "search", c)),
    ke(!c.pathname || !c.pathname.includes("#"), To("#", "pathname", "hash", c)),
    ke(!c.search || !c.search.includes("#"), To("#", "search", "hash", c)));
    let f = u === "" || c.pathname === "", d = f ? "/" : c.pathname, m;
    if (d == null)
        m = r;
    else {
        let v = a.length - 1;
        if (!o && d.startsWith("..")) {
            let S = d.split("/");
            for (; S[0] === ".."; )
                S.shift(),
                v -= 1;
            c.pathname = S.join("/")
        }
        m = v >= 0 ? a[v] : "/"
    }
    let g = Lb(c, m)
      , p = d && d !== "/" && d.endsWith("/")
      , b = (f || d === ".") && r.endsWith("/");
    return !g.pathname.endsWith("/") && (p || b) && (g.pathname += "/"),
    g
}
var on = u => u.join("/").replace(/\/\/+/g, "/")
  , jb = u => u.replace(/\/+$/, "").replace(/^\/*/, "/")
  , Ub = u => !u || u === "?" ? "" : u.startsWith("?") ? u : "?" + u
  , Hb = u => !u || u === "#" ? "" : u.startsWith("#") ? u : "#" + u
  , Bb = class {
    constructor(u, a, r, o=!1) {
        this.status = u,
        this.statusText = a || "",
        this.internal = o,
        r instanceof Error ? (this.data = r.toString(),
        this.error = r) : this.data = r
    }
}
;
function qb(u) {
    return u != null && typeof u.status == "number" && typeof u.statusText == "string" && typeof u.internal == "boolean" && "data"in u
}
function Gb(u) {
    return u.map(a => a.route.path).filter(Boolean).join("/").replace(/\/\/*/g, "/") || "/"
}
var Ag = typeof window < "u" && typeof window.document < "u" && typeof window.document.createElement < "u";
function Rg(u, a) {
    let r = u;
    if (typeof r != "string" || !zb.test(r))
        return {
            absoluteURL: void 0,
            isExternal: !1,
            to: r
        };
    let o = r
      , c = !1;
    if (Ag)
        try {
            let f = new URL(window.location.href)
              , d = r.startsWith("//") ? new URL(f.protocol + r) : new URL(r)
              , m = cn(d.pathname, a);
            d.origin === f.origin && m != null ? r = m + d.search + d.hash : c = !0
        } catch {
            Qt(!1, `<Link to="${r}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`)
        }
    return {
        absoluteURL: o,
        isExternal: c,
        to: r
    }
}
Object.getOwnPropertyNames(Object.prototype).sort().join("\0");
var Ng = ["POST", "PUT", "PATCH", "DELETE"];
new Set(Ng);
var Yb = ["GET", ...Ng];
new Set(Yb);
var kl = B.createContext(null);
kl.displayName = "DataRouter";
var Uu = B.createContext(null);
Uu.displayName = "DataRouterState";
var Vb = B.createContext(!1)
  , Mg = B.createContext({
    isTransitioning: !1
});
Mg.displayName = "ViewTransition";
var Qb = B.createContext(new Map);
Qb.displayName = "Fetchers";
var Xb = B.createContext(null);
Xb.displayName = "Await";
var zt = B.createContext(null);
zt.displayName = "Navigation";
var Hu = B.createContext(null);
Hu.displayName = "Location";
var fn = B.createContext({
    outlet: null,
    matches: [],
    isDataRoute: !1
});
fn.displayName = "Route";
var qo = B.createContext(null);
qo.displayName = "RouteError";
var zg = "REACT_ROUTER_ERROR"
  , kb = "REDIRECT"
  , Zb = "ROUTE_ERROR_RESPONSE";
function Kb(u) {
    if (u.startsWith(`${zg}:${kb}:{`))
        try {
            let a = JSON.parse(u.slice(28));
            if (typeof a == "object" && a && typeof a.status == "number" && typeof a.statusText == "string" && typeof a.location == "string" && typeof a.reloadDocument == "boolean" && typeof a.replace == "boolean")
                return a
        } catch {}
}
function Jb(u) {
    if (u.startsWith(`${zg}:${Zb}:{`))
        try {
            let a = JSON.parse(u.slice(40));
            if (typeof a == "object" && a && typeof a.status == "number" && typeof a.statusText == "string")
                return new Bb(a.status,a.statusText,a.data)
        } catch {}
}
function $b(u, {relative: a}={}) {
    ke(ei(), "useHref() may be used only in the context of a <Router> component.");
    let {basename: r, navigator: o} = B.useContext(zt)
      , {hash: c, pathname: f, search: d} = ti(u, {
        relative: a
    })
      , m = f;
    return r !== "/" && (m = f === "/" ? r : on([r, f])),
    o.createHref({
        pathname: m,
        search: d,
        hash: c
    })
}
function ei() {
    return B.useContext(Hu) != null
}
function dn() {
    return ke(ei(), "useLocation() may be used only in the context of a <Router> component."),
    B.useContext(Hu).location
}
var Lg = "You should call navigate() in a React.useEffect(), not when your component is first rendered.";
function Dg(u) {
    B.useContext(zt).static || B.useLayoutEffect(u)
}
function jg() {
    let {isDataRoute: u} = B.useContext(fn);
    return u ? s1() : Fb()
}
function Fb() {
    ke(ei(), "useNavigate() may be used only in the context of a <Router> component.");
    let u = B.useContext(kl)
      , {basename: a, navigator: r} = B.useContext(zt)
      , {matches: o} = B.useContext(fn)
      , {pathname: c} = dn()
      , f = JSON.stringify(Og(o))
      , d = B.useRef(!1);
    return Dg( () => {
        d.current = !0
    }
    ),
    B.useCallback( (g, p={}) => {
        if (Qt(d.current, Lg),
        !d.current)
            return;
        if (typeof g == "number") {
            r.go(g);
            return
        }
        let b = Tg(g, JSON.parse(f), c, p.relative === "path");
        u == null && a !== "/" && (b.pathname = b.pathname === "/" ? a : on([a, b.pathname])),
        (p.replace ? r.replace : r.push)(b, p.state, p)
    }
    , [a, r, f, c, u])
}
B.createContext(null);
function ti(u, {relative: a}={}) {
    let {matches: r} = B.useContext(fn)
      , {pathname: o} = dn()
      , c = JSON.stringify(Og(r));
    return B.useMemo( () => Tg(u, JSON.parse(c), o, a === "path"), [u, c, o, a])
}
function Wb(u, a) {
    return Ug(u)
}
function Ug(u, a, r, o, c) {
    ke(ei(), "useRoutes() may be used only in the context of a <Router> component.");
    let {navigator: f} = B.useContext(zt)
      , {matches: d} = B.useContext(fn)
      , m = d[d.length - 1]
      , g = m ? m.params : {}
      , p = m ? m.pathname : "/"
      , b = m ? m.pathnameBase : "/"
      , v = m && m.route;
    {
        let U = v && v.path || "";
        Bg(p, !v || U.endsWith("*") || U.endsWith("*?"), `You rendered descendant <Routes> (or called \`useRoutes()\`) at "${p}" (under <Route path="${U}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${U}"> to <Route path="${U === "/" ? "*" : `${U}/*`}">.`)
    }
    let S = dn(), x;
    x = S;
    let E = x.pathname || "/"
      , T = E;
    if (b !== "/") {
        let U = b.replace(/^\//, "").split("/");
        T = "/" + E.replace(/^\//, "").split("/").slice(U.length).join("/")
    }
    let w = _g(u, {
        pathname: T
    });
    return Qt(v || w != null, `No routes matched location "${x.pathname}${x.search}${x.hash}" `),
    Qt(w == null || w[w.length - 1].route.element !== void 0 || w[w.length - 1].route.Component !== void 0 || w[w.length - 1].route.lazy !== void 0, `Matched leaf route at location "${x.pathname}${x.search}${x.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`),
    n1(w && w.map(U => Object.assign({}, U, {
        params: Object.assign({}, g, U.params),
        pathname: on([b, f.encodeLocation ? f.encodeLocation(U.pathname.replace(/\?/g, "%3F").replace(/#/g, "%23")).pathname : U.pathname]),
        pathnameBase: U.pathnameBase === "/" ? b : on([b, f.encodeLocation ? f.encodeLocation(U.pathnameBase.replace(/\?/g, "%3F").replace(/#/g, "%23")).pathname : U.pathnameBase])
    })), d, r, o, c)
}
function Ib() {
    let u = r1()
      , a = qb(u) ? `${u.status} ${u.statusText}` : u instanceof Error ? u.message : JSON.stringify(u)
      , r = u instanceof Error ? u.stack : null
      , o = "rgba(200,200,200, 0.5)"
      , c = {
        padding: "0.5rem",
        backgroundColor: o
    }
      , f = {
        padding: "2px 4px",
        backgroundColor: o
    }
      , d = null;
    return console.error("Error handled by React Router default ErrorBoundary:", u),
    d = B.createElement(B.Fragment, null, B.createElement("p", null, "💿 Hey developer 👋"), B.createElement("p", null, "You can provide a way better UX than this when your app throws errors by providing your own ", B.createElement("code", {
        style: f
    }, "ErrorBoundary"), " or", " ", B.createElement("code", {
        style: f
    }, "errorElement"), " prop on your route.")),
    B.createElement(B.Fragment, null, B.createElement("h2", null, "Unexpected Application Error!"), B.createElement("h3", {
        style: {
            fontStyle: "italic"
        }
    }, a), r ? B.createElement("pre", {
        style: c
    }, r) : null, d)
}
var Pb = B.createElement(Ib, null)
  , Hg = class extends B.Component {
    constructor(u) {
        super(u),
        this.state = {
            location: u.location,
            revalidation: u.revalidation,
            error: u.error
        }
    }
    static getDerivedStateFromError(u) {
        return {
            error: u
        }
    }
    static getDerivedStateFromProps(u, a) {
        return a.location !== u.location || a.revalidation !== "idle" && u.revalidation === "idle" ? {
            error: u.error,
            location: u.location,
            revalidation: u.revalidation
        } : {
            error: u.error !== void 0 ? u.error : a.error,
            location: a.location,
            revalidation: u.revalidation || a.revalidation
        }
    }
    componentDidCatch(u, a) {
        this.props.onError ? this.props.onError(u, a) : console.error("React Router caught the following error during render", u)
    }
    render() {
        let u = this.state.error;
        if (this.context && typeof u == "object" && u && "digest"in u && typeof u.digest == "string") {
            const r = Jb(u.digest);
            r && (u = r)
        }
        let a = u !== void 0 ? B.createElement(fn.Provider, {
            value: this.props.routeContext
        }, B.createElement(qo.Provider, {
            value: u,
            children: this.props.component
        })) : this.props.children;
        return this.context ? B.createElement(e1, {
            error: u
        }, a) : a
    }
}
;
Hg.contextType = Vb;
var Ao = new WeakMap;
function e1({children: u, error: a}) {
    let {basename: r} = B.useContext(zt);
    if (typeof a == "object" && a && "digest"in a && typeof a.digest == "string") {
        let o = Kb(a.digest);
        if (o) {
            let c = Ao.get(a);
            if (c)
                throw c;
            let f = Rg(o.location, r);
            if (Ag && !Ao.get(a))
                if (f.isExternal || o.reloadDocument)
                    window.location.href = f.absoluteURL || f.to;
                else {
                    const d = Promise.resolve().then( () => window.__reactRouterDataRouter.navigate(f.to, {
                        replace: o.replace
                    }));
                    throw Ao.set(a, d),
                    d
                }
            return B.createElement("meta", {
                httpEquiv: "refresh",
                content: `0;url=${f.absoluteURL || f.to}`
            })
        }
    }
    return u
}
function t1({routeContext: u, match: a, children: r}) {
    let o = B.useContext(kl);
    return o && o.static && o.staticContext && (a.route.errorElement || a.route.ErrorBoundary) && (o.staticContext._deepestRenderedBoundaryId = a.route.id),
    B.createElement(fn.Provider, {
        value: u
    }, r)
}
function n1(u, a=[], r=null, o=null, c=null) {
    if (u == null) {
        if (!r)
            return null;
        if (r.errors)
            u = r.matches;
        else if (a.length === 0 && !r.initialized && r.matches.length > 0)
            u = r.matches;
        else
            return null
    }
    let f = u
      , d = r?.errors;
    if (d != null) {
        let b = f.findIndex(v => v.route.id && d?.[v.route.id] !== void 0);
        ke(b >= 0, `Could not find a matching route for errors on route IDs: ${Object.keys(d).join(",")}`),
        f = f.slice(0, Math.min(f.length, b + 1))
    }
    let m = !1
      , g = -1;
    if (r)
        for (let b = 0; b < f.length; b++) {
            let v = f[b];
            if ((v.route.HydrateFallback || v.route.hydrateFallbackElement) && (g = b),
            v.route.id) {
                let {loaderData: S, errors: x} = r
                  , E = v.route.loader && !S.hasOwnProperty(v.route.id) && (!x || x[v.route.id] === void 0);
                if (v.route.lazy || E) {
                    m = !0,
                    g >= 0 ? f = f.slice(0, g + 1) : f = [f[0]];
                    break
                }
            }
        }
    let p = r && o ? (b, v) => {
        o(b, {
            location: r.location,
            params: r.matches?.[0]?.params ?? {},
            unstable_pattern: Gb(r.matches),
            errorInfo: v
        })
    }
    : void 0;
    return f.reduceRight( (b, v, S) => {
        let x, E = !1, T = null, w = null;
        r && (x = d && v.route.id ? d[v.route.id] : void 0,
        T = v.route.errorElement || Pb,
        m && (g < 0 && S === 0 ? (Bg("route-fallback", !1, "No `HydrateFallback` element provided to render during initial hydration"),
        E = !0,
        w = null) : g === S && (E = !0,
        w = v.route.hydrateFallbackElement || null)));
        let L = a.concat(f.slice(0, S + 1))
          , U = () => {
            let V;
            return x ? V = T : E ? V = w : v.route.Component ? V = B.createElement(v.route.Component, null) : v.route.element ? V = v.route.element : V = b,
            B.createElement(t1, {
                match: v,
                routeContext: {
                    outlet: b,
                    matches: L,
                    isDataRoute: r != null
                },
                children: V
            })
        }
        ;
        return r && (v.route.ErrorBoundary || v.route.errorElement || S === 0) ? B.createElement(Hg, {
            location: r.location,
            revalidation: r.revalidation,
            component: T,
            error: x,
            children: U(),
            routeContext: {
                outlet: null,
                matches: L,
                isDataRoute: !0
            },
            onError: p
        }) : U()
    }
    , null)
}
function Go(u) {
    return `${u} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`
}
function l1(u) {
    let a = B.useContext(kl);
    return ke(a, Go(u)),
    a
}
function a1(u) {
    let a = B.useContext(Uu);
    return ke(a, Go(u)),
    a
}
function i1(u) {
    let a = B.useContext(fn);
    return ke(a, Go(u)),
    a
}
function Yo(u) {
    let a = i1(u)
      , r = a.matches[a.matches.length - 1];
    return ke(r.route.id, `${u} can only be used on routes that contain a unique "id"`),
    r.route.id
}
function u1() {
    return Yo("useRouteId")
}
function r1() {
    let u = B.useContext(qo)
      , a = a1("useRouteError")
      , r = Yo("useRouteError");
    return u !== void 0 ? u : a.errors?.[r]
}
function s1() {
    let {router: u} = l1("useNavigate")
      , a = Yo("useNavigate")
      , r = B.useRef(!1);
    return Dg( () => {
        r.current = !0
    }
    ),
    B.useCallback(async (c, f={}) => {
        Qt(r.current, Lg),
        r.current && (typeof c == "number" ? await u.navigate(c) : await u.navigate(c, {
            fromRouteId: a,
            ...f
        }))
    }
    , [u, a])
}
var eg = {};
function Bg(u, a, r) {
    !a && !eg[u] && (eg[u] = !0,
    Qt(!1, r))
}
B.memo(o1);
function o1({routes: u, future: a, state: r, onError: o}) {
    return Ug(u, void 0, r, o, a)
}
function c1({basename: u="/", children: a=null, location: r, navigationType: o="POP", navigator: c, static: f=!1, unstable_useTransitions: d}) {
    ke(!ei(), "You cannot render a <Router> inside another <Router>. You should never have more than one in your app.");
    let m = u.replace(/^\/*/, "/")
      , g = B.useMemo( () => ({
        basename: m,
        navigator: c,
        static: f,
        unstable_useTransitions: d,
        future: {}
    }), [m, c, f, d]);
    typeof r == "string" && (r = Pa(r));
    let {pathname: p="/", search: b="", hash: v="", state: S=null, key: x="default"} = r
      , E = B.useMemo( () => {
        let T = cn(p, m);
        return T == null ? null : {
            location: {
                pathname: T,
                search: b,
                hash: v,
                state: S,
                key: x
            },
            navigationType: o
        }
    }
    , [m, p, b, v, S, x, o]);
    return Qt(E != null, `<Router basename="${m}"> is not able to match the URL "${p}${b}${v}" because it does not start with the basename, so the <Router> won't render anything.`),
    E == null ? null : B.createElement(zt.Provider, {
        value: g
    }, B.createElement(Hu.Provider, {
        children: a,
        value: E
    }))
}
var Tu = "get"
  , Au = "application/x-www-form-urlencoded";
function Bu(u) {
    return typeof HTMLElement < "u" && u instanceof HTMLElement
}
function f1(u) {
    return Bu(u) && u.tagName.toLowerCase() === "button"
}
function d1(u) {
    return Bu(u) && u.tagName.toLowerCase() === "form"
}
function h1(u) {
    return Bu(u) && u.tagName.toLowerCase() === "input"
}
function m1(u) {
    return !!(u.metaKey || u.altKey || u.ctrlKey || u.shiftKey)
}
function g1(u, a) {
    return u.button === 0 && (!a || a === "_self") && !m1(u)
}
var Ou = null;
function p1() {
    if (Ou === null)
        try {
            new FormData(document.createElement("form"),0),
            Ou = !1
        } catch {
            Ou = !0
        }
    return Ou
}
var y1 = new Set(["application/x-www-form-urlencoded", "multipart/form-data", "text/plain"]);
function Ro(u) {
    return u != null && !y1.has(u) ? (Qt(!1, `"${u}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${Au}"`),
    null) : u
}
function v1(u, a) {
    let r, o, c, f, d;
    if (d1(u)) {
        let m = u.getAttribute("action");
        o = m ? cn(m, a) : null,
        r = u.getAttribute("method") || Tu,
        c = Ro(u.getAttribute("enctype")) || Au,
        f = new FormData(u)
    } else if (f1(u) || h1(u) && (u.type === "submit" || u.type === "image")) {
        let m = u.form;
        if (m == null)
            throw new Error('Cannot submit a <button> or <input type="submit"> without a <form>');
        let g = u.getAttribute("formaction") || m.getAttribute("action");
        if (o = g ? cn(g, a) : null,
        r = u.getAttribute("formmethod") || m.getAttribute("method") || Tu,
        c = Ro(u.getAttribute("formenctype")) || Ro(m.getAttribute("enctype")) || Au,
        f = new FormData(m,u),
        !p1()) {
            let {name: p, type: b, value: v} = u;
            if (b === "image") {
                let S = p ? `${p}.` : "";
                f.append(`${S}x`, "0"),
                f.append(`${S}y`, "0")
            } else
                p && f.append(p, v)
        }
    } else {
        if (Bu(u))
            throw new Error('Cannot submit element that is not <form>, <button>, or <input type="submit|image">');
        r = Tu,
        o = null,
        c = Au,
        d = u
    }
    return f && c === "text/plain" && (d = f,
    f = void 0),
    {
        action: o,
        method: r.toLowerCase(),
        encType: c,
        formData: f,
        body: d
    }
}
Object.getOwnPropertyNames(Object.prototype).sort().join("\0");
function Vo(u, a) {
    if (u === !1 || u === null || typeof u > "u")
        throw new Error(a)
}
function b1(u, a, r, o) {
    let c = typeof u == "string" ? new URL(u,typeof window > "u" ? "server://singlefetch/" : window.location.origin) : u;
    return r ? c.pathname.endsWith("/") ? c.pathname = `${c.pathname}_.${o}` : c.pathname = `${c.pathname}.${o}` : c.pathname === "/" ? c.pathname = `_root.${o}` : a && cn(c.pathname, a) === "/" ? c.pathname = `${a.replace(/\/$/, "")}/_root.${o}` : c.pathname = `${c.pathname.replace(/\/$/, "")}.${o}`,
    c
}
async function x1(u, a) {
    if (u.id in a)
        return a[u.id];
    try {
        let r = await import(u.module);
        return a[u.id] = r,
        r
    } catch (r) {
        return console.error(`Error loading route module \`${u.module}\`, reloading page...`),
        console.error(r),
        window.__reactRouterContext && window.__reactRouterContext.isSpaMode,
        window.location.reload(),
        new Promise( () => {}
        )
    }
}
function S1(u) {
    return u == null ? !1 : u.href == null ? u.rel === "preload" && typeof u.imageSrcSet == "string" && typeof u.imageSizes == "string" : typeof u.rel == "string" && typeof u.href == "string"
}
async function E1(u, a, r) {
    let o = await Promise.all(u.map(async c => {
        let f = a.routes[c.route.id];
        if (f) {
            let d = await x1(f, r);
            return d.links ? d.links() : []
        }
        return []
    }
    ));
    return O1(o.flat(1).filter(S1).filter(c => c.rel === "stylesheet" || c.rel === "preload").map(c => c.rel === "stylesheet" ? {
        ...c,
        rel: "prefetch",
        as: "style"
    } : {
        ...c,
        rel: "prefetch"
    }))
}
function tg(u, a, r, o, c, f) {
    let d = (g, p) => r[p] ? g.route.id !== r[p].route.id : !0
      , m = (g, p) => r[p].pathname !== g.pathname || r[p].route.path?.endsWith("*") && r[p].params["*"] !== g.params["*"];
    return f === "assets" ? a.filter( (g, p) => d(g, p) || m(g, p)) : f === "data" ? a.filter( (g, p) => {
        let b = o.routes[g.route.id];
        if (!b || !b.hasLoader)
            return !1;
        if (d(g, p) || m(g, p))
            return !0;
        if (g.route.shouldRevalidate) {
            let v = g.route.shouldRevalidate({
                currentUrl: new URL(c.pathname + c.search + c.hash,window.origin),
                currentParams: r[0]?.params || {},
                nextUrl: new URL(u,window.origin),
                nextParams: g.params,
                defaultShouldRevalidate: !0
            });
            if (typeof v == "boolean")
                return v
        }
        return !0
    }
    ) : []
}
function _1(u, a, {includeHydrateFallback: r}={}) {
    return w1(u.map(o => {
        let c = a.routes[o.route.id];
        if (!c)
            return [];
        let f = [c.module];
        return c.clientActionModule && (f = f.concat(c.clientActionModule)),
        c.clientLoaderModule && (f = f.concat(c.clientLoaderModule)),
        r && c.hydrateFallbackModule && (f = f.concat(c.hydrateFallbackModule)),
        c.imports && (f = f.concat(c.imports)),
        f
    }
    ).flat(1))
}
function w1(u) {
    return [...new Set(u)]
}
function C1(u) {
    let a = {}
      , r = Object.keys(u).sort();
    for (let o of r)
        a[o] = u[o];
    return a
}
function O1(u, a) {
    let r = new Set;
    return new Set(a),
    u.reduce( (o, c) => {
        let f = JSON.stringify(C1(c));
        return r.has(f) || (r.add(f),
        o.push({
            key: f,
            link: c
        })),
        o
    }
    , [])
}
function qg() {
    let u = B.useContext(kl);
    return Vo(u, "You must render this element inside a <DataRouterContext.Provider> element"),
    u
}
function T1() {
    let u = B.useContext(Uu);
    return Vo(u, "You must render this element inside a <DataRouterStateContext.Provider> element"),
    u
}
var Qo = B.createContext(void 0);
Qo.displayName = "FrameworkContext";
function Gg() {
    let u = B.useContext(Qo);
    return Vo(u, "You must render this element inside a <HydratedRouter> element"),
    u
}
function A1(u, a) {
    let r = B.useContext(Qo)
      , [o,c] = B.useState(!1)
      , [f,d] = B.useState(!1)
      , {onFocus: m, onBlur: g, onMouseEnter: p, onMouseLeave: b, onTouchStart: v} = a
      , S = B.useRef(null);
    B.useEffect( () => {
        if (u === "render" && d(!0),
        u === "viewport") {
            let T = L => {
                L.forEach(U => {
                    d(U.isIntersecting)
                }
                )
            }
              , w = new IntersectionObserver(T,{
                threshold: .5
            });
            return S.current && w.observe(S.current),
            () => {
                w.disconnect()
            }
        }
    }
    , [u]),
    B.useEffect( () => {
        if (o) {
            let T = setTimeout( () => {
                d(!0)
            }
            , 100);
            return () => {
                clearTimeout(T)
            }
        }
    }
    , [o]);
    let x = () => {
        c(!0)
    }
      , E = () => {
        c(!1),
        d(!1)
    }
    ;
    return r ? u !== "intent" ? [f, S, {}] : [f, S, {
        onFocus: Xa(m, x),
        onBlur: Xa(g, E),
        onMouseEnter: Xa(p, x),
        onMouseLeave: Xa(b, E),
        onTouchStart: Xa(v, x)
    }] : [!1, S, {}]
}
function Xa(u, a) {
    return r => {
        u && u(r),
        r.defaultPrevented || a(r)
    }
}
function R1({page: u, ...a}) {
    let {router: r} = qg()
      , o = B.useMemo( () => _g(r.routes, u, r.basename), [r.routes, u, r.basename]);
    return o ? B.createElement(M1, {
        page: u,
        matches: o,
        ...a
    }) : null
}
function N1(u) {
    let {manifest: a, routeModules: r} = Gg()
      , [o,c] = B.useState([]);
    return B.useEffect( () => {
        let f = !1;
        return E1(u, a, r).then(d => {
            f || c(d)
        }
        ),
        () => {
            f = !0
        }
    }
    , [u, a, r]),
    o
}
function M1({page: u, matches: a, ...r}) {
    let o = dn()
      , {future: c, manifest: f, routeModules: d} = Gg()
      , {basename: m} = qg()
      , {loaderData: g, matches: p} = T1()
      , b = B.useMemo( () => tg(u, a, p, f, o, "data"), [u, a, p, f, o])
      , v = B.useMemo( () => tg(u, a, p, f, o, "assets"), [u, a, p, f, o])
      , S = B.useMemo( () => {
        if (u === o.pathname + o.search + o.hash)
            return [];
        let T = new Set
          , w = !1;
        if (a.forEach(U => {
            let V = f.routes[U.route.id];
            !V || !V.hasLoader || (!b.some(J => J.route.id === U.route.id) && U.route.id in g && d[U.route.id]?.shouldRevalidate || V.hasClientLoader ? w = !0 : T.add(U.route.id))
        }
        ),
        T.size === 0)
            return [];
        let L = b1(u, m, c.unstable_trailingSlashAwareDataRequests, "data");
        return w && T.size > 0 && L.searchParams.set("_routes", a.filter(U => T.has(U.route.id)).map(U => U.route.id).join(",")),
        [L.pathname + L.search]
    }
    , [m, c.unstable_trailingSlashAwareDataRequests, g, o, f, b, a, u, d])
      , x = B.useMemo( () => _1(v, f), [v, f])
      , E = N1(v);
    return B.createElement(B.Fragment, null, S.map(T => B.createElement("link", {
        key: T,
        rel: "prefetch",
        as: "fetch",
        href: T,
        ...r
    })), x.map(T => B.createElement("link", {
        key: T,
        rel: "modulepreload",
        href: T,
        ...r
    })), E.map( ({key: T, link: w}) => B.createElement("link", {
        key: T,
        nonce: r.nonce,
        ...w,
        crossOrigin: w.crossOrigin ?? r.crossOrigin
    })))
}
function z1(...u) {
    return a => {
        u.forEach(r => {
            typeof r == "function" ? r(a) : r != null && (r.current = a)
        }
        )
    }
}
var L1 = typeof window < "u" && typeof window.document < "u" && typeof window.document.createElement < "u";
try {
    L1 && (window.__reactRouterVersion = "7.13.0")
} catch {}
function D1({basename: u, children: a, unstable_useTransitions: r, window: o}) {
    let c = B.useRef();
    c.current == null && (c.current = gb({
        window: o,
        v5Compat: !0
    }));
    let f = c.current
      , [d,m] = B.useState({
        action: f.action,
        location: f.location
    })
      , g = B.useCallback(p => {
        r === !1 ? m(p) : B.startTransition( () => m(p))
    }
    , [r]);
    return B.useLayoutEffect( () => f.listen(g), [f, g]),
    B.createElement(c1, {
        basename: u,
        children: a,
        location: d.location,
        navigationType: d.action,
        navigator: f,
        unstable_useTransitions: r
    })
}
var Yg = /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i
  , Mt = B.forwardRef(function({onClick: a, discover: r="render", prefetch: o="none", relative: c, reloadDocument: f, replace: d, state: m, target: g, to: p, preventScrollReset: b, viewTransition: v, unstable_defaultShouldRevalidate: S, ...x}, E) {
    let {basename: T, unstable_useTransitions: w} = B.useContext(zt)
      , L = typeof p == "string" && Yg.test(p)
      , U = Rg(p, T);
    p = U.to;
    let V = $b(p, {
        relative: c
    })
      , [J,W,oe] = A1(o, x)
      , I = B1(p, {
        replace: d,
        state: m,
        target: g,
        preventScrollReset: b,
        relative: c,
        viewTransition: v,
        unstable_defaultShouldRevalidate: S,
        unstable_useTransitions: w
    });
    function pe(Q) {
        a && a(Q),
        Q.defaultPrevented || I(Q)
    }
    let Ee = B.createElement("a", {
        ...x,
        ...oe,
        href: U.absoluteURL || V,
        onClick: U.isExternal || f ? a : pe,
        ref: z1(E, W),
        target: g,
        "data-discover": !L && r === "render" ? "true" : void 0
    });
    return J && !L ? B.createElement(B.Fragment, null, Ee, B.createElement(R1, {
        page: V
    })) : Ee
});
Mt.displayName = "Link";
var j1 = B.forwardRef(function({"aria-current": a="page", caseSensitive: r=!1, className: o="", end: c=!1, style: f, to: d, viewTransition: m, children: g, ...p}, b) {
    let v = ti(d, {
        relative: p.relative
    })
      , S = dn()
      , x = B.useContext(Uu)
      , {navigator: E, basename: T} = B.useContext(zt)
      , w = x != null && Q1(v) && m === !0
      , L = E.encodeLocation ? E.encodeLocation(v).pathname : v.pathname
      , U = S.pathname
      , V = x && x.navigation && x.navigation.location ? x.navigation.location.pathname : null;
    r || (U = U.toLowerCase(),
    V = V ? V.toLowerCase() : null,
    L = L.toLowerCase()),
    V && T && (V = cn(V, T) || V);
    const J = L !== "/" && L.endsWith("/") ? L.length - 1 : L.length;
    let W = U === L || !c && U.startsWith(L) && U.charAt(J) === "/", oe = V != null && (V === L || !c && V.startsWith(L) && V.charAt(L.length) === "/"), I = {
        isActive: W,
        isPending: oe,
        isTransitioning: w
    }, pe = W ? a : void 0, Ee;
    typeof o == "function" ? Ee = o(I) : Ee = [o, W ? "active" : null, oe ? "pending" : null, w ? "transitioning" : null].filter(Boolean).join(" ");
    let Q = typeof f == "function" ? f(I) : f;
    return B.createElement(Mt, {
        ...p,
        "aria-current": pe,
        className: Ee,
        ref: b,
        style: Q,
        to: d,
        viewTransition: m
    }, typeof g == "function" ? g(I) : g)
});
j1.displayName = "NavLink";
var U1 = B.forwardRef( ({discover: u="render", fetcherKey: a, navigate: r, reloadDocument: o, replace: c, state: f, method: d=Tu, action: m, onSubmit: g, relative: p, preventScrollReset: b, viewTransition: v, unstable_defaultShouldRevalidate: S, ...x}, E) => {
    let {unstable_useTransitions: T} = B.useContext(zt)
      , w = Y1()
      , L = V1(m, {
        relative: p
    })
      , U = d.toLowerCase() === "get" ? "get" : "post"
      , V = typeof m == "string" && Yg.test(m)
      , J = W => {
        if (g && g(W),
        W.defaultPrevented)
            return;
        W.preventDefault();
        let oe = W.nativeEvent.submitter
          , I = oe?.getAttribute("formmethod") || d
          , pe = () => w(oe || W.currentTarget, {
            fetcherKey: a,
            method: I,
            navigate: r,
            replace: c,
            state: f,
            relative: p,
            preventScrollReset: b,
            viewTransition: v,
            unstable_defaultShouldRevalidate: S
        });
        T && r !== !1 ? B.startTransition( () => pe()) : pe()
    }
    ;
    return B.createElement("form", {
        ref: E,
        method: U,
        action: L,
        onSubmit: o ? g : J,
        ...x,
        "data-discover": !V && u === "render" ? "true" : void 0
    })
}
);
U1.displayName = "Form";
function H1(u) {
    return `${u} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`
}
function Vg(u) {
    let a = B.useContext(kl);
    return ke(a, H1(u)),
    a
}
function B1(u, {target: a, replace: r, state: o, preventScrollReset: c, relative: f, viewTransition: d, unstable_defaultShouldRevalidate: m, unstable_useTransitions: g}={}) {
    let p = jg()
      , b = dn()
      , v = ti(u, {
        relative: f
    });
    return B.useCallback(S => {
        if (g1(S, a)) {
            S.preventDefault();
            let x = r !== void 0 ? r : Wa(b) === Wa(v)
              , E = () => p(u, {
                replace: x,
                state: o,
                preventScrollReset: c,
                relative: f,
                viewTransition: d,
                unstable_defaultShouldRevalidate: m
            });
            g ? B.startTransition( () => E()) : E()
        }
    }
    , [b, p, v, r, o, a, u, c, f, d, m, g])
}
var q1 = 0
  , G1 = () => `__${String(++q1)}__`;
function Y1() {
    let {router: u} = Vg("useSubmit")
      , {basename: a} = B.useContext(zt)
      , r = u1()
      , o = u.fetch
      , c = u.navigate;
    return B.useCallback(async (f, d={}) => {
        let {action: m, method: g, encType: p, formData: b, body: v} = v1(f, a);
        if (d.navigate === !1) {
            let S = d.fetcherKey || G1();
            await o(S, r, d.action || m, {
                unstable_defaultShouldRevalidate: d.unstable_defaultShouldRevalidate,
                preventScrollReset: d.preventScrollReset,
                formData: b,
                body: v,
                formMethod: d.method || g,
                formEncType: d.encType || p,
                flushSync: d.flushSync
            })
        } else
            await c(d.action || m, {
                unstable_defaultShouldRevalidate: d.unstable_defaultShouldRevalidate,
                preventScrollReset: d.preventScrollReset,
                formData: b,
                body: v,
                formMethod: d.method || g,
                formEncType: d.encType || p,
                replace: d.replace,
                state: d.state,
                fromRouteId: r,
                flushSync: d.flushSync,
                viewTransition: d.viewTransition
            })
    }
    , [o, c, a, r])
}
function V1(u, {relative: a}={}) {
    let {basename: r} = B.useContext(zt)
      , o = B.useContext(fn);
    ke(o, "useFormAction must be used inside a RouteContext");
    let[c] = o.matches.slice(-1)
      , f = {
        ...ti(u || ".", {
            relative: a
        })
    }
      , d = dn();
    if (u == null) {
        f.search = d.search;
        let m = new URLSearchParams(f.search)
          , g = m.getAll("index");
        if (g.some(b => b === "")) {
            m.delete("index"),
            g.filter(v => v).forEach(v => m.append("index", v));
            let b = m.toString();
            f.search = b ? `?${b}` : ""
        }
    }
    return (!u || u === ".") && c.route.index && (f.search = f.search ? f.search.replace(/^\?/, "?index&") : "?index"),
    r !== "/" && (f.pathname = f.pathname === "/" ? r : on([r, f.pathname])),
    Wa(f)
}
function Q1(u, {relative: a}={}) {
    let r = B.useContext(Mg);
    ke(r != null, "`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?");
    let {basename: o} = Vg("useViewTransitionState")
      , c = ti(u, {
        relative: a
    });
    if (!r.isTransitioning)
        return !1;
    let f = cn(r.currentLocation.pathname, o) || r.currentLocation.pathname
      , d = cn(r.nextLocation.pathname, o) || r.nextLocation.pathname;
    return Lu(c.pathname, d) != null || Lu(c.pathname, f) != null
}
function X1() {
    const u = dn();
    return A.jsxs("div", {
        className: "relative flex flex-col items-center justify-center h-screen text-center px-4",
        children: [A.jsx("h1", {
            className: "absolute bottom-0 text-9xl md:text-[12rem] font-black text-gray-50 select-none pointer-events-none z-0",
            children: "404"
        }), A.jsxs("div", {
            className: "relative z-10",
            children: [A.jsx("h1", {
                className: "text-xl md:text-2xl font-semibold mt-6",
                children: "This page has not been generated"
            }), A.jsx("p", {
                className: "mt-2 text-base text-gray-400 font-mono",
                children: u.pathname
            }), A.jsx("p", {
                className: "mt-4 text-lg md:text-xl text-gray-500",
                children: "Tell me more about this page, so I can generate it"
            })]
        })]
    })
}
const k1 = () => {
    const [u,a] = B.useState(!1)
      , [r,o] = B.useState(!1)
      , c = dn();
    B.useEffect( () => {
        const d = () => {
            a(window.scrollY > 50)
        }
        ;
        return window.addEventListener("scroll", d),
        () => window.removeEventListener("scroll", d)
    }
    , []);
    const f = [{
        name: "Home",
        path: "/"
    }, {
        name: "About Us",
        path: "/about"
    }, {
        name: "Services",
        path: "/services"
    }, {
        name: "Markets",
        path: "/markets"
    }, {
        name: "Contact",
        path: "/contact"
    }];
    return A.jsxs("nav", {
        className: `fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${u ? "bg-white shadow-sm" : "bg-transparent"}`,
        children: [A.jsx("div", {
            className: "max-w-7xl mx-auto px-6 lg:px-8",
            children: A.jsxs("div", {
                className: "flex items-center justify-between h-16 lg:h-20",
                children: [A.jsx(Mt, {
                    to: "/",
                    className: "flex items-center",
                    children: A.jsx("span", {
                        className: `text-xl lg:text-2xl font-semibold tracking-tight transition-colors ${u ? "text-black" : "text-white"}`,
                        children: "Global F&B"
                    })
                }), A.jsx("div", {
                    className: "hidden lg:flex items-center space-x-8",
                    children: f.map(d => A.jsx(Mt, {
                        to: d.path,
                        className: `text-sm font-medium transition-colors whitespace-nowrap ${c.pathname === d.path ? u ? "text-black" : "text-white" : u ? "text-gray-600 hover:text-black" : "text-white/80 hover:text-white"}`,
                        children: d.name
                    }, d.path))
                }), A.jsx("div", {
                    className: "hidden lg:block",
                    children: A.jsx("button", {
                        onClick: () => document.querySelector("#vapi-widget-floating-button")?.click(),
                        className: `px-6 py-2.5 text-sm font-medium border rounded-md transition-all whitespace-nowrap cursor-pointer ${u ? "border-black text-black hover:bg-black hover:text-white" : "border-white text-white hover:bg-white hover:text-black"}`,
                        children: "Request Consultation"
                    })
                }), A.jsx("button", {
                    onClick: () => o(!r),
                    className: `lg:hidden p-2 cursor-pointer ${u ? "text-black" : "text-white"}`,
                    "aria-label": "Toggle menu",
                    children: A.jsx("i", {
                        className: `ri-${r ? "close" : "menu"}-line text-2xl`
                    })
                })]
            })
        }), r && A.jsx("div", {
            className: "lg:hidden bg-white border-t",
            children: A.jsxs("div", {
                className: "px-6 py-4 space-y-3",
                children: [f.map(d => A.jsx(Mt, {
                    to: d.path,
                    onClick: () => o(!1),
                    className: `block py-2 text-sm font-medium ${c.pathname === d.path ? "text-black" : "text-gray-600 hover:text-black"}`,
                    children: d.name
                }, d.path)), A.jsx("button", {
                    onClick: () => {
                        o(!1),
                        document.querySelector("#vapi-widget-floating-button")?.click()
                    }
                    ,
                    className: "w-full px-6 py-2.5 text-sm font-medium border border-black text-black hover:bg-black hover:text-white rounded-md transition-all whitespace-nowrap cursor-pointer",
                    children: "Request Consultation"
                })]
            })
        })]
    })
}
  , Z1 = () => {
    const u = new Date().getFullYear();
    return A.jsx("footer", {
        className: "bg-[#2C2C2C] text-white",
        children: A.jsxs("div", {
            className: "max-w-7xl mx-auto px-6 lg:px-8 py-12 lg:py-16",
            children: [A.jsxs("div", {
                className: "grid grid-cols-1 md:grid-cols-3 gap-12",
                children: [A.jsxs("div", {
                    children: [A.jsx("h3", {
                        className: "text-xl font-semibold mb-4",
                        children: "Global F&B"
                    }), A.jsx("p", {
                        className: "text-gray-400 text-sm mb-6 leading-relaxed",
                        children: "Strategic market access partner for global food and beverage distribution across 40+ countries."
                    }), A.jsxs("div", {
                        className: "flex space-x-4",
                        children: [A.jsx("a", {
                            href: "https://linkedin.com",
                            target: "_blank",
                            rel: "noopener noreferrer nofollow",
                            className: "w-10 h-10 flex items-center justify-center bg-white/10 hover:bg-white/20 rounded-md transition-colors cursor-pointer",
                            "aria-label": "LinkedIn",
                            children: A.jsx("i", {
                                className: "ri-linkedin-fill text-lg"
                            })
                        }), A.jsx("a", {
                            href: "mailto:info@globalfb.com",
                            className: "w-10 h-10 flex items-center justify-center bg-white/10 hover:bg-white/20 rounded-md transition-colors cursor-pointer",
                            "aria-label": "Email",
                            children: A.jsx("i", {
                                className: "ri-mail-line text-lg"
                            })
                        })]
                    })]
                }), A.jsxs("div", {
                    children: [A.jsx("h4", {
                        className: "text-sm font-semibold uppercase tracking-wider mb-4",
                        children: "Quick Links"
                    }), A.jsxs("ul", {
                        className: "space-y-3",
                        children: [A.jsx("li", {
                            children: A.jsx(Mt, {
                                to: "/services",
                                className: "text-gray-400 hover:text-white text-sm transition-colors",
                                children: "Services"
                            })
                        }), A.jsx("li", {
                            children: A.jsx(Mt, {
                                to: "/markets",
                                className: "text-gray-400 hover:text-white text-sm transition-colors",
                                children: "Markets"
                            })
                        }), A.jsx("li", {
                            children: A.jsx(Mt, {
                                to: "/about",
                                className: "text-gray-400 hover:text-white text-sm transition-colors",
                                children: "About Us"
                            })
                        }), A.jsx("li", {
                            children: A.jsx(Mt, {
                                to: "/contact",
                                className: "text-gray-400 hover:text-white text-sm transition-colors",
                                children: "Contact"
                            })
                        })]
                    })]
                }), A.jsxs("div", {
                    children: [A.jsx("h4", {
                        className: "text-sm font-semibold uppercase tracking-wider mb-4",
                        children: "Stay Updated"
                    }), A.jsx("p", {
                        className: "text-gray-400 text-sm mb-4",
                        children: "Subscribe to our newsletter for market insights and updates."
                    }), A.jsxs("form", {
                        className: "flex gap-2",
                        "data-readdy-form": !0,
                        id: "newsletter-footer",
                        children: [A.jsx("input", {
                            type: "email",
                            name: "email",
                            placeholder: "Your email",
                            className: "flex-1 px-4 py-2.5 bg-white/10 border border-white/20 rounded-md text-sm text-white placeholder-gray-400 focus:outline-none focus:border-white/40",
                            required: !0
                        }), A.jsx("button", {
                            type: "submit",
                            className: "px-6 py-2.5 bg-white text-black text-sm font-medium rounded-md hover:bg-gray-200 transition-colors whitespace-nowrap cursor-pointer",
                            children: "Subscribe"
                        })]
                    })]
                })]
            }), A.jsxs("div", {
                className: "mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4",
                children: [A.jsxs("p", {
                    className: "text-gray-400 text-sm",
                    children: ["© ", u, " Global F&B Distribution. All rights reserved."]
                }), A.jsxs("div", {
                    className: "flex items-center gap-6",
                    children: [A.jsx("a", {
                        href: "#",
                        className: "text-gray-400 hover:text-white text-sm transition-colors",
                        children: "Privacy Policy"
                    }), A.jsx("a", {
                        href: "#",
                        className: "text-gray-400 hover:text-white text-sm transition-colors",
                        children: "Terms of Service"
                    }), A.jsx("a", {
                        href: "https://readdy.ai/?ref=logo",
                        target: "_blank",
                        rel: "noopener noreferrer",
                        className: "text-gray-400 hover:text-white text-sm transition-colors",
                        children: "Powered by Readdy"
                    })]
                })]
            })]
        })
    })
}
  , K1 = () => A.jsxs("section", {
    className: "relative min-h-screen flex items-center overflow-hidden",
    children: [A.jsx("div", {
        className: "absolute inset-0 bg-cover bg-center",
        style: {
            backgroundImage: "url('https://readdy.ai/api/search-image?query=Modern%20minimalist%20abstract%20geometric%20pattern%20with%20subtle%20world%20map%20outline%20in%20deep%20charcoal%20and%20navy%20blue%20tones%20creating%20sophisticated%20international%20business%20atmosphere%20with%20clean%20lines%20and%20professional%20corporate%20aesthetic%20suitable%20for%20executive%20B2B%20presentation%20background&width=1920&height=1080&seq=hero-bg-001&orientation=landscape')"
        }
    }), A.jsx("div", {
        className: "absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/60"
    }), A.jsx("div", {
        className: "relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-32 lg:py-40 w-full",
        children: A.jsxs("div", {
            className: "max-w-4xl",
            children: [A.jsx("p", {
                className: "text-white/80 text-xs lg:text-sm uppercase tracking-widest mb-6 font-medium",
                children: "Global Market Access Partner"
            }), A.jsxs("h1", {
                className: "text-white mb-8",
                children: [A.jsx("span", {
                    className: "block text-4xl lg:text-6xl xl:text-7xl font-bold leading-tight mb-2",
                    children: "Strategic Food & Beverage"
                }), A.jsx("span", {
                    className: "block text-4xl lg:text-6xl xl:text-7xl font-light leading-tight",
                    children: "Distribution Across 40+ Markets"
                })]
            }), A.jsx("p", {
                className: "text-white/90 text-lg lg:text-xl mb-12 max-w-2xl leading-relaxed",
                children: "We architect market entry strategies with compliance-first approach, combining regulatory expertise with commercial excellence."
            }), A.jsxs("div", {
                className: "flex flex-wrap gap-8 lg:gap-12 mb-12",
                children: [A.jsxs("div", {
                    children: [A.jsx("div", {
                        className: "text-4xl lg:text-5xl font-bold text-white mb-2",
                        children: "25+"
                    }), A.jsx("div", {
                        className: "text-white/70 text-sm uppercase tracking-wider",
                        children: "Years"
                    })]
                }), A.jsxs("div", {
                    children: [A.jsx("div", {
                        className: "text-4xl lg:text-5xl font-bold text-white mb-2",
                        children: "40"
                    }), A.jsx("div", {
                        className: "text-white/70 text-sm uppercase tracking-wider",
                        children: "Countries"
                    })]
                }), A.jsxs("div", {
                    children: [A.jsx("div", {
                        className: "text-4xl lg:text-5xl font-bold text-white mb-2",
                        children: "200+"
                    }), A.jsx("div", {
                        className: "text-white/70 text-sm uppercase tracking-wider",
                        children: "Brands"
                    })]
                })]
            }), A.jsxs(Mt, {
                to: "/services",
                className: "inline-flex items-center gap-3 px-8 py-4 bg-white text-black text-sm font-semibold rounded-lg hover:bg-gray-100 transition-all whitespace-nowrap cursor-pointer",
                children: ["Explore Our Services", A.jsx("i", {
                    className: "ri-arrow-right-line text-lg"
                })]
            })]
        })
    }), A.jsx("div", {
        className: "absolute bottom-8 left-1/2 -translate-x-1/2 z-10",
        children: A.jsx("div", {
            className: "w-6 h-10 border-2 border-white/30 rounded-full flex items-start justify-center p-2",
            children: A.jsx("div", {
                className: "w-1.5 h-3 bg-white/50 rounded-full animate-bounce"
            })
        })
    })]
})
  , J1 = () => A.jsx("section", {
    className: "bg-[#F5F5F5] py-20 lg:py-28",
    children: A.jsx("div", {
        className: "max-w-7xl mx-auto px-6 lg:px-8",
        children: A.jsxs("div", {
            className: "grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16",
            children: [A.jsxs("div", {
                className: "lg:col-span-2",
                children: [A.jsx("p", {
                    className: "text-xs uppercase tracking-widest text-gray-500 mb-6 font-medium",
                    children: "Who We Are"
                }), A.jsxs("h2", {
                    className: "text-3xl lg:text-4xl font-light leading-tight text-gray-900",
                    children: ["We don't just move products. We ", A.jsx("strong", {
                        className: "font-semibold",
                        children: "architect market entry strategies"
                    }), "."]
                })]
            }), A.jsxs("div", {
                className: "lg:col-span-3",
                children: [A.jsx("p", {
                    className: "text-gray-600 text-base lg:text-lg leading-relaxed mb-6",
                    children: "With over 25 years of experience navigating complex international markets, we provide end-to-end solutions that combine regulatory compliance, strategic distribution, and commercial growth. Our expertise spans five continents, managing 200+ international brands with a compliance-first approach that ensures successful market entry and sustainable growth."
                }), A.jsx("p", {
                    className: "text-gray-600 text-base lg:text-lg leading-relaxed mb-8",
                    children: "From initial market assessment to ongoing operational support, we serve as your strategic partner in building global food and beverage networks that deliver results."
                }), A.jsxs(Mt, {
                    to: "/about",
                    className: "inline-flex items-center gap-2 text-sm font-semibold text-black hover:gap-3 transition-all cursor-pointer",
                    children: ["Learn More About Us", A.jsx("i", {
                        className: "ri-arrow-right-line"
                    })]
                })]
            })]
        })
    })
})
  , $1 = () => {
    const u = [{
        icon: "ri-global-line",
        title: "Market Entry & Distribution",
        description: "Strategic market access planning and distribution network setup across international markets."
    }, {
        icon: "ri-shield-check-line",
        title: "Regulatory & Compliance",
        description: "Full regulatory navigation, certifications, and compliance management for seamless operations."
    }, {
        icon: "ri-line-chart-line",
        title: "Brand Growth Strategy",
        description: "Market positioning, pricing strategy, and commercial growth planning for sustainable success."
    }, {
        icon: "ri-truck-line",
        title: "Supply Chain & Logistics",
        description: "End-to-end logistics coordination, warehousing, and transportation management solutions."
    }, {
        icon: "ri-bar-chart-box-line",
        title: "Market Intelligence",
        description: "Data-driven market analysis, competitive intelligence, and opportunity identification."
    }, {
        icon: "ri-settings-3-line",
        title: "Operational Support",
        description: "Ongoing operational management, partner coordination, and performance optimization."
    }];
    return A.jsx("section", {
        className: "py-20 lg:py-28 bg-white",
        "data-product-shop": !0,
        children: A.jsxs("div", {
            className: "max-w-7xl mx-auto px-6 lg:px-8",
            children: [A.jsxs("div", {
                className: "text-center mb-16",
                children: [A.jsx("p", {
                    className: "text-xs uppercase tracking-widest text-gray-500 mb-4 font-medium",
                    children: "Core Capabilities"
                }), A.jsx("h2", {
                    className: "text-4xl lg:text-5xl font-semibold text-gray-900 mb-4",
                    children: "End-to-End Market Solutions"
                })]
            }), A.jsx("div", {
                className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6",
                children: u.map( (a, r) => A.jsxs("div", {
                    className: "group bg-white border border-gray-200 p-8 rounded-lg hover:shadow-lg hover:-translate-y-1 transition-all duration-300 cursor-pointer",
                    children: [A.jsx("div", {
                        className: "w-12 h-12 flex items-center justify-center mb-6",
                        children: A.jsx("i", {
                            className: `${a.icon} text-3xl text-gray-900 group-hover:text-black transition-colors`
                        })
                    }), A.jsx("h3", {
                        className: "text-xl font-semibold text-gray-900 mb-3",
                        children: a.title
                    }), A.jsx("p", {
                        className: "text-sm text-gray-600 leading-relaxed",
                        children: a.description
                    })]
                }, r))
            }), A.jsx("div", {
                className: "text-center mt-12",
                children: A.jsxs(Mt, {
                    to: "/services",
                    className: "inline-flex items-center gap-2 px-8 py-3 bg-black text-white text-sm font-semibold rounded-lg hover:bg-gray-800 transition-colors whitespace-nowrap cursor-pointer",
                    children: ["View All Services", A.jsx("i", {
                        className: "ri-arrow-right-line"
                    })]
                })
            })]
        })
    })
}
  , F1 = () => {
    const u = [{
        name: "North America",
        countries: 3
    }, {
        name: "Europe",
        countries: 18
    }, {
        name: "Asia Pacific",
        countries: 12
    }, {
        name: "Latin America",
        countries: 5
    }, {
        name: "Middle East & Africa",
        countries: 4
    }];
    return A.jsx("section", {
        className: "bg-[#1A1A2E] py-20 lg:py-28 text-white",
        children: A.jsxs("div", {
            className: "max-w-7xl mx-auto px-6 lg:px-8",
            children: [A.jsxs("div", {
                className: "text-center mb-16",
                children: [A.jsx("p", {
                    className: "text-xs uppercase tracking-widest text-white/60 mb-4 font-medium",
                    children: "Global Reach"
                }), A.jsx("h2", {
                    className: "text-4xl lg:text-5xl font-semibold mb-6",
                    children: "Operating Across Five Continents"
                }), A.jsx("p", {
                    className: "text-white/80 text-lg max-w-2xl mx-auto",
                    children: "Our extensive network spans 40+ countries, providing local expertise with global coordination."
                })]
            // }), A.jsx("div", {
            //     className: "relative mb-16",
            //     children: A.jsx("div", {
            //         className: "w-full h-96 bg-cover bg-center rounded-lg",
            //         style: {
            //             backgroundImage: "url('https://readdy.ai/api/search-image?query=Minimalist%20world%20map%20with%20dot%20matrix%20design%20showing%20connected%20network%20points%20across%20continents%20in%20white%20and%20light%20blue%20on%20dark%20navy%20background%20clean%20geometric%20style%20suitable%20for%20corporate%20presentation%20showing%20global%20business%20reach&width=1400&height=600&seq=world-map-001&orientation=landscape')"
            //         }
            //     })
            // }), A.jsx("div", {
                className: "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8",
                children: u.map( (a, r) => A.jsxs("div", {
                    className: "text-center",
                    children: [A.jsx("div", {
                        className: "text-3xl lg:text-4xl font-bold mb-2",
                        children: a.countries
                    }), A.jsx("div", {
                        className: "text-white/70 text-sm",
                        children: a.name
                    })]
                }, r))
            })]
        })
    })
}
  , W1 = () => {
    const u = [{
        icon: "ri-shield-check-line",
        label: "ISO 9001"
    }, {
        icon: "ri-file-shield-line",
        label: "HACCP"
    }, {
        icon: "ri-government-line",
        label: "FDA"
    }, {
        icon: "ri-global-line",
        label: "GMP"
    }, {
        icon: "ri-checkbox-circle-line",
        label: "BRC"
    }];
    return A.jsx("section", {
        className: "py-20 lg:py-24 bg-white",
        children: A.jsxs("div", {
            className: "max-w-4xl mx-auto px-6 lg:px-8 text-center",
            children: [A.jsx("div", {
                className: "flex flex-wrap justify-center gap-8 mb-12",
                children: u.map( (a, r) => A.jsxs("div", {
                    className: "flex flex-col items-center gap-3",
                    children: [A.jsx("div", {
                        className: "w-16 h-16 flex items-center justify-center border-2 border-gray-300 rounded-full",
                        children: A.jsx("i", {
                            className: `${a.icon} text-2xl text-gray-700`
                        })
                    }), A.jsx("span", {
                        className: "text-xs font-semibold text-gray-600 uppercase tracking-wider",
                        children: a.label
                    })]
                }, r))
            }), A.jsx("h2", {
                className: "text-3xl lg:text-4xl font-semibold text-gray-900 mb-6",
                children: "Certified. Compliant. Trusted."
            }), A.jsx("p", {
                className: "text-gray-600 text-lg leading-relaxed max-w-2xl mx-auto",
                children: "Our commitment to regulatory excellence ensures your products meet the highest international standards across all markets we serve."
            })]
        })
    })
}
  , I1 = () => {
    const u = ["Premium Foods Co.", "Global Beverages Ltd.", "Artisan Brands", "International Gourmet", "Organic Essentials", "Culinary Partners", "Fresh Market Group", "Quality Foods Inc."];
    return A.jsx("section", {
        className: "py-16 lg:py-20 bg-[#F5F5F5]",
        children: A.jsxs("div", {
            className: "max-w-7xl mx-auto px-6 lg:px-8",
            children: [A.jsx("p", {
                className: "text-center text-sm text-gray-500 uppercase tracking-widest mb-12",
                children: "Trusted By Leading Brands"
            }), A.jsx("div", {
                className: "grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12",
                children: u.map( (a, r) => A.jsx("div", {
                    className: "flex items-center justify-center h-20 px-6 bg-white rounded-lg border border-gray-200",
                    children: A.jsx("span", {
                        className: "text-gray-400 font-semibold text-sm text-center",
                        children: a
                    })
                }, r))
            })]
        })
    })
}
  , P1 = () => A.jsx("section", {
    className: "py-20 lg:py-28 bg-white",
    children: A.jsx("div", {
        className: "max-w-7xl mx-auto px-6 lg:px-8",
        children: A.jsxs("div", {
            className: "grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16",
            children: [A.jsxs("div", {
                children: [A.jsx("h2", {
                    className: "text-4xl lg:text-5xl font-semibold text-gray-900 mb-6",
                    children: "Ready to Enter New Markets?"
                }), A.jsx("p", {
                    className: "text-gray-600 text-lg leading-relaxed mb-8",
                    children: "Let's discuss how our strategic market entry solutions can help your food and beverage brand achieve global success. Our team of experts is ready to architect a customized approach for your business."
                }), A.jsxs("div", {
                    className: "flex flex-wrap gap-4",
                    children: [A.jsxs("div", {
                        className: "flex items-center gap-3 text-gray-700",
                        children: [A.jsx("i", {
                            className: "ri-checkbox-circle-fill text-xl text-green-600"
                        }), A.jsx("span", {
                            className: "text-sm font-medium",
                            children: "Free Initial Consultation"
                        })]
                    }), A.jsxs("div", {
                        className: "flex items-center gap-3 text-gray-700",
                        children: [A.jsx("i", {
                            className: "ri-checkbox-circle-fill text-xl text-green-600"
                        }), A.jsx("span", {
                            className: "text-sm font-medium",
                            children: "Custom Market Analysis"
                        })]
                    })]
                })]
            // }), A.jsx("div", {
            //     className: "bg-[#F5F5F5] p-8 lg:p-10 rounded-lg",
            //     children: A.jsx("form", {
            //         "data-readdy-form": !0,
            //         id: "contact-inquiry-home",
            //         children: A.jsxs("div", {
            //             className: "space-y-5",
            //             children: [A.jsxs("div", {
            //                 children: [A.jsx("label", {
            //                     htmlFor: "name",
            //                     className: "block text-sm font-medium text-gray-700 mb-2",
            //                     children: "Full Name"
            //                 }), A.jsx("input", {
            //                     type: "text",
            //                     id: "name",
            //                     name: "name",
            //                     required: !0,
            //                     className: "w-full px-4 py-3 border border-gray-300 rounded-md text-sm focus:outline-none focus:border-gray-500"
            //                 })]
            //             }), A.jsxs("div", {
                            children: [A.jsx("label", {
                                htmlFor: "email",
                                className: "block text-sm font-medium text-gray-700 mb-2",
                                children: "Email Address"
                            }), A.jsx("input", {
                                type: "email",
                                id: "email",
                                name: "email",
                                required: !0,
                                className: "w-full px-4 py-3 border border-gray-300 rounded-md text-sm focus:outline-none focus:border-gray-500"
                            })]
                        }), A.jsxs("div", {
                            children: [A.jsx("label", {
                                htmlFor: "company",
                                className: "block text-sm font-medium text-gray-700 mb-2",
                                children: "Company Name"
                            }), A.jsx("input", {
                                type: "text",
                                id: "company",
                                name: "company",
                                required: !0,
                                className: "w-full px-4 py-3 border border-gray-300 rounded-md text-sm focus:outline-none focus:border-gray-500"
                            })]
                        }), A.jsxs("div", {
                            children: [A.jsx("label", {
                                htmlFor: "message",
                                className: "block text-sm font-medium text-gray-700 mb-2",
                                children: "Message"
                            }), A.jsx("textarea", {
                                id: "message",
                                name: "message",
                                rows: 4,
                                maxLength: 500,
                                required: !0,
                                className: "w-full px-4 py-3 border border-gray-300 rounded-md text-sm focus:outline-none focus:border-gray-500 resize-none"
                            }), A.jsx("p", {
                                className: "text-xs text-gray-500 mt-1",
                                children: "Maximum 500 characters"
                            })]
                        }), A.jsx("button", {
                            type: "submit",
                            className: "w-full px-6 py-3.5 bg-black text-white text-sm font-semibold rounded-md hover:bg-gray-800 transition-colors whitespace-nowrap cursor-pointer",
                            children: "Send Inquiry"
                        })]
                    })
                })
            })]
        })
    })
})
  , ex = () => A.jsxs("div", {
    className: "min-h-screen bg-white",
    children: [A.jsx(k1, {}), A.jsxs("main", {
        children: [A.jsx(K1, {}), A.jsx(J1, {}), A.jsx($1, {}), A.jsx(F1, {}), A.jsx(W1, {}), A.jsx(I1, {}), A.jsx(P1, {})]
    }), A.jsx(Z1, {})]
})
  , Qg = [{
    path: "/",
    element: A.jsx(ex, {})
}, {
    path: "*",
    element: A.jsx(X1, {})
}]
  , tx = Object.freeze(Object.defineProperty({
    __proto__: null,
    default: Qg
}, Symbol.toStringTag, {
    value: "Module"
}));
let Xg;
const nx = new Promise(u => {
    Xg = u
}
);
function kg() {
    const u = Wb(Qg)
      , a = jg();
    return B.useEffect( () => {
        window.REACT_APP_NAVIGATE = a,
        Xg(window.REACT_APP_NAVIGATE)
    }
    ),
    u
}
const lx = Object.freeze(Object.defineProperty({
    __proto__: null,
    AppRoutes: kg,
    navigatePromise: nx
}, Symbol.toStringTag, {
    value: "Module"
}));
function ax() {
    return A.jsx(Zv, {
        i18n: et,
        children: A.jsx(D1, {
            basename: "/preview/6899e9af-b54a-4abd-8ed3-965551a7ab4a/6358648",
            children: A.jsx(kg, {})
        })
    })
}
mb.createRoot(document.getElementById("root")).render(A.jsx(B.StrictMode, {
    children: A.jsx(ax, {})
}));
//# sourceMappingURL=index-NekL1TwM.js.map
