// modules are defined as an array
// [ module function, map of requires ]
//
// map of requires is short require name -> numeric require
//
// anything defined in a previous bundle is accessed via the
// orig method which is the require for previous bundles
parcelRequire = (function (modules, cache, entry, globalName) {
  // Save the require from previous bundle to this closure if any
  var previousRequire = typeof parcelRequire === 'function' && parcelRequire;
  var nodeRequire = typeof require === 'function' && require;

  function newRequire(name, jumped) {
    if (!cache[name]) {
      if (!modules[name]) {
        // if we cannot find the module within our internal map or
        // cache jump to the current global require ie. the last bundle
        // that was added to the page.
        var currentRequire = typeof parcelRequire === 'function' && parcelRequire;
        if (!jumped && currentRequire) {
          return currentRequire(name, true);
        }

        // If there are other bundles on this page the require from the
        // previous one is saved to 'previousRequire'. Repeat this as
        // many times as there are bundles until the module is found or
        // we exhaust the require chain.
        if (previousRequire) {
          return previousRequire(name, true);
        }

        // Try the node require function if it exists.
        if (nodeRequire && typeof name === 'string') {
          return nodeRequire(name);
        }

        var err = new Error('Cannot find module \'' + name + '\'');
        err.code = 'MODULE_NOT_FOUND';
        throw err;
      }

      localRequire.resolve = resolve;
      localRequire.cache = {};

      var module = cache[name] = new newRequire.Module(name);

      modules[name][0].call(module.exports, localRequire, module, module.exports, this);
    }

    return cache[name].exports;

    function localRequire(x){
      return newRequire(localRequire.resolve(x));
    }

    function resolve(x){
      return modules[name][1][x] || x;
    }
  }

  function Module(moduleName) {
    this.id = moduleName;
    this.bundle = newRequire;
    this.exports = {};
  }

  newRequire.isParcelRequire = true;
  newRequire.Module = Module;
  newRequire.modules = modules;
  newRequire.cache = cache;
  newRequire.parent = previousRequire;
  newRequire.register = function (id, exports) {
    modules[id] = [function (require, module) {
      module.exports = exports;
    }, {}];
  };

  var error;
  for (var i = 0; i < entry.length; i++) {
    try {
      newRequire(entry[i]);
    } catch (e) {
      // Save first error but execute all entries
      if (!error) {
        error = e;
      }
    }
  }

  if (entry.length) {
    // Expose entry point to Node, AMD or browser globals
    // Based on https://github.com/ForbesLindesay/umd/blob/master/template.js
    var mainExports = newRequire(entry[entry.length - 1]);

    // CommonJS
    if (typeof exports === "object" && typeof module !== "undefined") {
      module.exports = mainExports;

    // RequireJS
    } else if (typeof define === "function" && define.amd) {
     define(function () {
       return mainExports;
     });

    // <script>
    } else if (globalName) {
      this[globalName] = mainExports;
    }
  }

  // Override the current require with this new one
  parcelRequire = newRequire;

  if (error) {
    // throw error from earlier, _after updating parcelRequire_
    throw error;
  }

  return newRequire;
})({"src/LWWRegister.ts":[function(require,module,exports) {
"use strict";

function _slicedToArray(r, e) { return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t.return && (u = t.return(), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function _arrayWithHoles(r) { if (Array.isArray(r)) return r; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == typeof i ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != typeof t || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != typeof i) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
Object.defineProperty(exports, "__esModule", {
  value: true
});
class LWWRegister {
  get value() {
    return this.state[2];
  }
  constructor(id, state) {
    _defineProperty(this, "id", void 0);
    _defineProperty(this, "state", void 0);
    this.id = id;
    this.state = state;
  }
  set(value) {
    // set the peer ID to the local ID, increment the local timestamp by 1 and set the value
    this.state = [this.id, this.state[1] + 1, value];
  }
  merge(state) {
    const _state = _slicedToArray(state, 2),
      remotePeer = _state[0],
      remoteTimestamp = _state[1];
    const _this$state = _slicedToArray(this.state, 2),
      localPeer = _this$state[0],
      localTimestamp = _this$state[1];
    // if the local timestamp is greater than the remote timestamp, discard the incoming value
    if (localTimestamp > remoteTimestamp) return;
    // if the timestamps are the same but the local peer ID is greater than the remote peer ID, discard the incoming value
    if (localTimestamp === remoteTimestamp && localPeer > remotePeer) return;
    // otherwise, overwrite the local state with the remote state
    this.state = state;
  }
}
exports.default = LWWRegister;
},{}],"src/LWWMap.ts":[function(require,module,exports) {
"use strict";

function _slicedToArray(r, e) { return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t.return && (u = t.return(), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function _arrayWithHoles(r) { if (Array.isArray(r)) return r; }
function _classPrivateFieldInitSpec(e, t, a) { _checkPrivateRedeclaration(e, t), t.set(e, a); }
function _checkPrivateRedeclaration(e, t) { if (t.has(e)) throw new TypeError("Cannot initialize the same private elements twice on an object"); }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == typeof i ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != typeof t || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != typeof i) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
function _classPrivateFieldGet(s, a) { return s.get(_assertClassBrand(s, a)); }
function _assertClassBrand(e, t, n) { if ("function" == typeof e ? e === t : e.has(t)) return arguments.length < 3 ? t : n; throw new TypeError("Private element is not present on this object"); }
var __importDefault = this && this.__importDefault || function (mod) {
  return mod && mod.__esModule ? mod : {
    "default": mod
  };
};
Object.defineProperty(exports, "__esModule", {
  value: true
});
const LWWRegister_1 = __importDefault(require("./LWWRegister"));
var _data = /*#__PURE__*/new WeakMap();
class LWWMap {
  constructor(id, state) {
    _defineProperty(this, "id", void 0);
    // Private class field holding a map of the keys to LWW Register instances
    _classPrivateFieldInitSpec(this, _data, new Map());
    // id — this replica’s peer id (passed into each LWWRegister for local writes)
    // state — a plain object like { "12,34": ["peerA", 3, "red"], "5,6": ["peerB", 1, null] }
    // Saves id on the map
    this.id = id;
    // create a new register for each key in the initial state
    for (const _ref of Object.entries(state)) {
      var _ref2 = _slicedToArray(_ref, 2);
      const key = _ref2[0];
      const register = _ref2[1];
      _classPrivateFieldGet(_data, this).set(key, new LWWRegister_1.default(this.id, register));
    }
  }
  // Getter that iterates through the keys and gets each register’s value
  get value() {
    const value = {};
    // build up an object where each value is set to the value of the register at the corresponding key
    for (const _ref3 of _classPrivateFieldGet(_data, this).entries()) {
      var _ref4 = _slicedToArray(_ref3, 2);
      const key = _ref4[0];
      const register = _ref4[1];
      if (register.value !== null) value[key] = register.value;
    }
    return value;
  }
  // Getter that builds up a map from each register’s state
  get state() {
    const state = {};
    // build up an object where each value is set to the full state of the register at the corresponding key
    for (const _ref5 of _classPrivateFieldGet(_data, this).entries()) {
      var _ref6 = _slicedToArray(_ref5, 2);
      const key = _ref6[0];
      const register = _ref6[1];
      if (register) state[key] = register.state;
    }
    return state;
  }
  // boolean indicating whether the map contains a given key
  // if the map contains a register at the given key, but the register contains null, the map is considered to not contain the key
  has(key) {
    var _classPrivateFieldGet2;
    return ((_classPrivateFieldGet2 = _classPrivateFieldGet(_data, this).get(key)) === null || _classPrivateFieldGet2 === void 0 ? void 0 : _classPrivateFieldGet2.value) !== null;
  }
  // Get the register from the local map, and return its value if it has one
  get(key) {
    var _classPrivateFieldGet3;
    return (_classPrivateFieldGet3 = _classPrivateFieldGet(_data, this).get(key)) === null || _classPrivateFieldGet3 === void 0 ? void 0 : _classPrivateFieldGet3.value;
  }
  // Call set to update an existing key, or instantiating a new LWW Register to add a new key
  set(key, value) {
    // get the register at the given key
    const register = _classPrivateFieldGet(_data, this).get(key);
    // if the register already exists, set the value
    if (register) register.set(value);
    // otherwise, instantiate a new `LWWRegister` with the value
    else _classPrivateFieldGet(_data, this).set(key, new LWWRegister_1.default(this.id, [this.id, 1, value]));
  }
  // Rather than fully removing the key from the map, we set the register value to null
  delete(key) {
    var _classPrivateFieldGet4;
    // first calls: this.#data.get(key) → the LWWRegister for that pixel (or undefined)
    // then calls: ?.set(null) → calls LWWRegister.set, not LWWMap.set
    // set the register to null, if it exists
    (_classPrivateFieldGet4 = _classPrivateFieldGet(_data, this).get(key)) === null || _classPrivateFieldGet4 === void 0 ? void 0 : _classPrivateFieldGet4.set(null);
  }
  // recursively merge each key's register with the incoming state for that key
  merge(state) {
    // iterate through the incoming state parameter rather than the local #data
    // For each key in the incoming state, we get the local register at that key
    for (const _ref7 of Object.entries(state)) {
      var _ref8 = _slicedToArray(_ref7, 2);
      const key = _ref8[0];
      const remote = _ref8[1];
      const local = _classPrivateFieldGet(_data, this).get(key);
      // if the register already exists, peer is updating an existing key that we already know about, so we merge it with the incoming state
      if (local) local.merge(remote);
      // otherwise, the peer has added a new key to the map, so we instantiate a new `LWWRegister` with the incoming state
      else _classPrivateFieldGet(_data, this).set(key, new LWWRegister_1.default(this.id, remote));
    }
  }
}
exports.default = LWWMap;
},{"./LWWRegister":"src/LWWRegister.ts"}],"src/PixelData.ts":[function(require,module,exports) {
"use strict";

function _classPrivateFieldInitSpec(e, t, a) { _checkPrivateRedeclaration(e, t), t.set(e, a); }
function _checkPrivateRedeclaration(e, t) { if (t.has(e)) throw new TypeError("Cannot initialize the same private elements twice on an object"); }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == typeof i ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != typeof t || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != typeof i) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
function _classPrivateFieldGet(s, a) { return s.get(_assertClassBrand(s, a)); }
function _classPrivateFieldSet(s, a, r) { return s.set(_assertClassBrand(s, a), r), r; }
function _assertClassBrand(e, t, n) { if ("function" == typeof e ? e === t : e.has(t)) return arguments.length < 3 ? t : n; throw new TypeError("Private element is not present on this object"); }
var __importDefault = this && this.__importDefault || function (mod) {
  return mod && mod.__esModule ? mod : {
    "default": mod
  };
};
Object.defineProperty(exports, "__esModule", {
  value: true
});
const LWWMap_1 = __importDefault(require("./LWWMap"));
var _data = /*#__PURE__*/new WeakMap();
class PixelData {
  constructor() {
    let id = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : crypto.randomUUID();
    _defineProperty(this, "id", void 0);
    _classPrivateFieldInitSpec(this, _data, void 0);
    this.id = id;
    _classPrivateFieldSet(_data, this, new LWWMap_1.default(this.id, {}));
  }
  /**
   * Returns a stringified version of the given coordinates.
   * @param x X coordinate.
   * @param y Y coordinate.
   * @returns Stringified version of the coordinates.
   */
  static key(x, y) {
    return "".concat(x, ",").concat(y);
  }
  // calls the get value getter in LWWMap
  get value() {
    return _classPrivateFieldGet(_data, this).value;
  }
  // calls the get state getter in LWWMap
  get state() {
    return _classPrivateFieldGet(_data, this).state;
  }
  // calls the LWWMap set method
  set(x, y, value) {
    const key = PixelData.key(x, y);
    _classPrivateFieldGet(_data, this).set(key, value);
  }
  // get register for associated key with a default to white
  get(x, y) {
    const key = PixelData.key(x, y);
    const register = _classPrivateFieldGet(_data, this).get(key);
    return register !== null && register !== void 0 ? register : [255, 255, 255];
  }
  // calls the LWWMap delete method
  delete(x, y) {
    const key = PixelData.key(x, y);
    _classPrivateFieldGet(_data, this).delete(key);
  }
  // calls the LWWMap merge method
  merge(state) {
    _classPrivateFieldGet(_data, this).merge(state);
  }
}
exports.default = PixelData;
},{"./LWWMap":"src/LWWMap.ts"}],"src/PixelEditor.ts":[function(require,module,exports) {
"use strict";

function _slicedToArray(r, e) { return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t.return && (u = t.return(), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function _arrayWithHoles(r) { if (Array.isArray(r)) return r; }
function _classPrivateMethodInitSpec(e, a) { _checkPrivateRedeclaration(e, a), a.add(e); }
function _classPrivateFieldInitSpec(e, t, a) { _checkPrivateRedeclaration(e, t), t.set(e, a); }
function _checkPrivateRedeclaration(e, t) { if (t.has(e)) throw new TypeError("Cannot initialize the same private elements twice on an object"); }
function _classPrivateFieldGet(s, a) { return s.get(_assertClassBrand(s, a)); }
function _classPrivateFieldSet(s, a, r) { return s.set(_assertClassBrand(s, a), r), r; }
function _assertClassBrand(e, t, n) { if ("function" == typeof e ? e === t : e.has(t)) return arguments.length < 3 ? t : n; throw new TypeError("Private element is not present on this object"); }
var __importDefault = this && this.__importDefault || function (mod) {
  return mod && mod.__esModule ? mod : {
    "default": mod
  };
};
Object.defineProperty(exports, "__esModule", {
  value: true
});
const PixelData_1 = __importDefault(require("./PixelData"));
var _el = /*#__PURE__*/new WeakMap();
var _ctx = /*#__PURE__*/new WeakMap();
var _artboard = /*#__PURE__*/new WeakMap();
var _data = /*#__PURE__*/new WeakMap();
var _color = /*#__PURE__*/new WeakMap();
var _prev = /*#__PURE__*/new WeakMap();
var _painted = /*#__PURE__*/new WeakMap();
var _listeners = /*#__PURE__*/new WeakMap();
var _PixelEditor_brand = /*#__PURE__*/new WeakSet();
class PixelEditor {
  constructor(el, artboard) {
    /**
     * Check whether a pixel has been painted during the current drag operation
     * @param x X coordinate of the target pixel.
     * @param y Y coordinate of the target pixel.
     */
    _classPrivateMethodInitSpec(this, _PixelEditor_brand);
    /** The underlying <canvas> element */
    _classPrivateFieldInitSpec(this, _el, void 0);
    /** The 2D canvas rendering context */
    _classPrivateFieldInitSpec(this, _ctx, void 0);
    /** The artboard size, in drawable pixels */
    _classPrivateFieldInitSpec(this, _artboard, void 0);
    /** The underlying pixel data */
    _classPrivateFieldInitSpec(this, _data, new PixelData_1.default());
    /** The selected color */
    _classPrivateFieldInitSpec(this, _color, [0, 0, 0]);
    /** The previous position of the mouse cursor */
    _classPrivateFieldInitSpec(this, _prev, void 0);
    /** The set of pixel keys that have been painted during the current drag operation */
    _classPrivateFieldInitSpec(this, _painted, new Set());
    /** Listeners for change events */
    _classPrivateFieldInitSpec(this, _listeners, []);
    _classPrivateFieldSet(_el, this, el);
    // get the 2D rendering context
    const ctx = el.getContext('2d');
    if (!ctx) throw new Error("Couldn't get rendering context");
    _classPrivateFieldSet(_ctx, this, ctx);
    // store the artboard size
    _classPrivateFieldSet(_artboard, this, artboard);
    // listen for pointer events
    _classPrivateFieldGet(_el, this).addEventListener('pointerdown', this);
    _classPrivateFieldGet(_el, this).addEventListener('pointermove', this);
    _classPrivateFieldGet(_el, this).addEventListener('pointerup', this);
    // resize the canvas
    _classPrivateFieldGet(_el, this).width = _classPrivateFieldGet(_el, this).clientWidth * devicePixelRatio;
    _classPrivateFieldGet(_el, this).height = _classPrivateFieldGet(_el, this).clientHeight * devicePixelRatio;
    _classPrivateFieldGet(_ctx, this).scale(devicePixelRatio, devicePixelRatio);
    _classPrivateFieldGet(_ctx, this).imageSmoothingEnabled = false;
  }
  /**
   * Appends a listener to be called when the state changes.
   * @param listener */
  set onchange(listener) {
    _classPrivateFieldGet(_listeners, this).push(listener);
  }
  /** Sets the drawing color. */
  set color(color) {
    _classPrivateFieldSet(_color, this, color);
  }
  /**
   * Handles events on the canvas.
   * @param e Pointer event from the canvas element.
   */
  handleEvent(e) {
    switch (e.type) {
      // @ts-expect-error
      case 'pointerdown':
        {
          _classPrivateFieldGet(_el, this).setPointerCapture(e.pointerId);
          // fallthrough
        }
      // eslint-disable-next-line no-fallthrough
      case 'pointermove':
        {
          if (!_classPrivateFieldGet(_el, this).hasPointerCapture(e.pointerId)) return;
          // convert canvas pixels to artboard pixels
          const x = Math.floor(_classPrivateFieldGet(_artboard, this).w * e.offsetX / _classPrivateFieldGet(_el, this).clientWidth),
            y = Math.floor(_classPrivateFieldGet(_artboard, this).h * e.offsetY / _classPrivateFieldGet(_el, this).clientHeight);
          _assertClassBrand(_PixelEditor_brand, this, _paint).call(this, x, y);
          _classPrivateFieldSet(_prev, this, [x, y]);
          break;
        }
      case 'pointerup':
        {
          _classPrivateFieldGet(_el, this).releasePointerCapture(e.pointerId);
          _classPrivateFieldSet(_prev, this, undefined);
          _classPrivateFieldGet(_painted, this).clear();
          break;
        }
    }
  }
  /**
   * Merge remote state with the current state and redraw the canvas.
   * @param state State to merge into the current state. */
  receive(state) {
    _classPrivateFieldGet(_data, this).merge(state);
    _assertClassBrand(_PixelEditor_brand, this, _draw).call(this);
  }
}
function _checkPainted(x, y) {
  const key = PixelData_1.default.key(x, y);
  const painted = _classPrivateFieldGet(_painted, this).has(key);
  _classPrivateFieldGet(_painted, this).add(key);
  return painted;
}
/**
 * Sets pixel under the mouse cursor with the current color.
 * @param x X coordinate of the destination pixel.
 * @param y Y coordinate of the destination pixel.
 */
function _paint(x, y) {
  if (x < 0 || _classPrivateFieldGet(_artboard, this).w <= x) return;
  if (y < 0 || _classPrivateFieldGet(_artboard, this).h <= y) return;
  if (!_assertClassBrand(_PixelEditor_brand, this, _checkPainted).call(this, x, y)) _classPrivateFieldGet(_data, this).set(x, y, _classPrivateFieldGet(_color, this));
  let _ref = _classPrivateFieldGet(_prev, this) || [x, y],
    _ref2 = _slicedToArray(_ref, 2),
    x0 = _ref2[0],
    y0 = _ref2[1];
  const dx = x - x0,
    dy = y - y0;
  const steps = Math.max(Math.abs(dx), Math.abs(dy));
  const xinc = dx / steps,
    yinc = dy / steps;
  for (let i = 0; i < steps; i++) {
    x0 += xinc;
    y0 += yinc;
    const x1 = Math.round(x0);
    const y1 = Math.round(y0);
    if (!_assertClassBrand(_PixelEditor_brand, this, _checkPainted).call(this, x1, y1)) _classPrivateFieldGet(_data, this).set(x1, y1, _classPrivateFieldGet(_color, this));
  }
  _assertClassBrand(_PixelEditor_brand, this, _draw).call(this);
  _assertClassBrand(_PixelEditor_brand, this, _notify).call(this);
}
/** Draw each pixel on the canvas. */
async function _draw() {
  /** Number of channels per pixel; R, G, B, A */
  const chans = 4;
  /** A buffer to hold the raw pixel data.
   * Each pixel corresponds to four bytes in the buffer,
   * so the full size is the number of pixels times the number of channels per pixel. */
  const buffer = new Uint8ClampedArray(_classPrivateFieldGet(_artboard, this).w * _classPrivateFieldGet(_artboard, this).h * chans);
  /** The number of bytes in the buffer representing a single artboard row. */
  const rowsize = _classPrivateFieldGet(_artboard, this).w * chans;
  for (let row = 0; row < _classPrivateFieldGet(_artboard, this).h; row++) {
    // calculate the byte offset of the start of the row relative to the start of the buffer
    const offsetY = row * rowsize;
    for (let col = 0; col < _classPrivateFieldGet(_artboard, this).w; col++) {
      // calculate the byte offset of the pixel relative to the start of the row
      const offsetX = col * chans;
      // calculate the byte offset of the pixel relative to the start of the buffer
      const offset = offsetY + offsetX;
      const _classPrivateFieldGet2 = _classPrivateFieldGet(_data, this).get(col, row),
        _classPrivateFieldGet3 = _slicedToArray(_classPrivateFieldGet2, 3),
        r = _classPrivateFieldGet3[0],
        g = _classPrivateFieldGet3[1],
        b = _classPrivateFieldGet3[2];
      buffer[offset] = r;
      buffer[offset + 1] = g;
      buffer[offset + 2] = b;
      buffer[offset + 3] = 255;
    }
  }
  const data = new ImageData(buffer, _classPrivateFieldGet(_artboard, this).w, _classPrivateFieldGet(_artboard, this).h);
  const bitmap = await createImageBitmap(data);
  _classPrivateFieldGet(_ctx, this).drawImage(bitmap, 0, 0, _classPrivateFieldGet(_el, this).clientWidth, _classPrivateFieldGet(_el, this).clientHeight);
}
/** Notify all listeners that the state has changed. */
function _notify() {
  const state = _classPrivateFieldGet(_data, this).state;
  for (const listener of _classPrivateFieldGet(_listeners, this)) listener(state);
}
exports.default = PixelEditor;
},{"./PixelData":"src/PixelData.ts"}],"src/index.ts":[function(require,module,exports) {
"use strict";

var __importDefault = this && this.__importDefault || function (mod) {
  return mod && mod.__esModule ? mod : {
    "default": mod
  };
};
Object.defineProperty(exports, "__esModule", {
  value: true
});
const PixelEditor_1 = __importDefault(require("./PixelEditor"));
// get alice's canvas
const acanvas = document.querySelector('#alice');
if (!(acanvas instanceof HTMLCanvasElement)) throw new Error("<canvas id=\"alice\"> not found!");
// get bob's canvas
const bcanvas = document.querySelector('#bob');
if (!(bcanvas instanceof HTMLCanvasElement)) throw new Error("<canvas id=\"bob\"> not found!");
// get the color input
const palette = document.querySelector("input[type=\"color\"]");
if (!(palette instanceof HTMLInputElement)) throw new Error("<input type=\"color\"> not found!");
// set the artboard size
const artboardSize = {
  w: 150,
  h: 150
};
// instantiate the two `PixelEditor` classes
const alice = new PixelEditor_1.default(acanvas, artboardSize);
const bob = new PixelEditor_1.default(bcanvas, artboardSize);
// merge the states whenever either editor makes a change
alice.onchange = state => bob.receive(state);
bob.onchange = state => alice.receive(state);
// set the color whenever the palette input changes
palette.oninput = () => {
  const hex = palette.value.substring(1).match(/[\da-f]{2}/g) || [];
  const rgb = hex.map(byte => parseInt(byte, 16));
  if (rgb.length === 3) alice.color = bob.color = rgb;
};
},{"./PixelEditor":"src/PixelEditor.ts"}],".yarn/unplugged/parcel-bundler-npm-1.12.5-53b545739f/node_modules/parcel-bundler/src/builtins/hmr-runtime.js":[function(require,module,exports) {
var global = arguments[3];
var OVERLAY_ID = '__parcel__error__overlay__';
var OldModule = module.bundle.Module;
function Module(moduleName) {
  OldModule.call(this, moduleName);
  this.hot = {
    data: module.bundle.hotData,
    _acceptCallbacks: [],
    _disposeCallbacks: [],
    accept: function (fn) {
      this._acceptCallbacks.push(fn || function () {});
    },
    dispose: function (fn) {
      this._disposeCallbacks.push(fn);
    }
  };
  module.bundle.hotData = null;
}
module.bundle.Module = Module;
var checkedAssets, assetsToAccept;
var parent = module.bundle.parent;
if ((!parent || !parent.isParcelRequire) && typeof WebSocket !== 'undefined') {
  var hostname = "" || location.hostname;
  var protocol = location.protocol === 'https:' ? 'wss' : 'ws';
  var ws = new WebSocket(protocol + '://' + hostname + ':' + "62629" + '/');
  ws.onmessage = function (event) {
    checkedAssets = {};
    assetsToAccept = [];
    var data = JSON.parse(event.data);
    if (data.type === 'update') {
      var handled = false;
      data.assets.forEach(function (asset) {
        if (!asset.isNew) {
          var didAccept = hmrAcceptCheck(global.parcelRequire, asset.id);
          if (didAccept) {
            handled = true;
          }
        }
      });

      // Enable HMR for CSS by default.
      handled = handled || data.assets.every(function (asset) {
        return asset.type === 'css' && asset.generated.js;
      });
      if (handled) {
        console.clear();
        data.assets.forEach(function (asset) {
          hmrApply(global.parcelRequire, asset);
        });
        assetsToAccept.forEach(function (v) {
          hmrAcceptRun(v[0], v[1]);
        });
      } else if (location.reload) {
        // `location` global exists in a web worker context but lacks `.reload()` function.
        location.reload();
      }
    }
    if (data.type === 'reload') {
      ws.close();
      ws.onclose = function () {
        location.reload();
      };
    }
    if (data.type === 'error-resolved') {
      console.log('[parcel] ✨ Error resolved');
      removeErrorOverlay();
    }
    if (data.type === 'error') {
      console.error('[parcel] 🚨  ' + data.error.message + '\n' + data.error.stack);
      removeErrorOverlay();
      var overlay = createErrorOverlay(data);
      document.body.appendChild(overlay);
    }
  };
}
function removeErrorOverlay() {
  var overlay = document.getElementById(OVERLAY_ID);
  if (overlay) {
    overlay.remove();
  }
}
function createErrorOverlay(data) {
  var overlay = document.createElement('div');
  overlay.id = OVERLAY_ID;

  // html encode message and stack trace
  var message = document.createElement('div');
  var stackTrace = document.createElement('pre');
  message.innerText = data.error.message;
  stackTrace.innerText = data.error.stack;
  overlay.innerHTML = '<div style="background: black; font-size: 16px; color: white; position: fixed; height: 100%; width: 100%; top: 0px; left: 0px; padding: 30px; opacity: 0.85; font-family: Menlo, Consolas, monospace; z-index: 9999;">' + '<span style="background: red; padding: 2px 4px; border-radius: 2px;">ERROR</span>' + '<span style="top: 2px; margin-left: 5px; position: relative;">🚨</span>' + '<div style="font-size: 18px; font-weight: bold; margin-top: 20px;">' + message.innerHTML + '</div>' + '<pre>' + stackTrace.innerHTML + '</pre>' + '</div>';
  return overlay;
}
function getParents(bundle, id) {
  var modules = bundle.modules;
  if (!modules) {
    return [];
  }
  var parents = [];
  var k, d, dep;
  for (k in modules) {
    for (d in modules[k][1]) {
      dep = modules[k][1][d];
      if (dep === id || Array.isArray(dep) && dep[dep.length - 1] === id) {
        parents.push(k);
      }
    }
  }
  if (bundle.parent) {
    parents = parents.concat(getParents(bundle.parent, id));
  }
  return parents;
}
function hmrApply(bundle, asset) {
  var modules = bundle.modules;
  if (!modules) {
    return;
  }
  if (modules[asset.id] || !bundle.parent) {
    var fn = new Function('require', 'module', 'exports', asset.generated.js);
    asset.isNew = !modules[asset.id];
    modules[asset.id] = [fn, asset.deps];
  } else if (bundle.parent) {
    hmrApply(bundle.parent, asset);
  }
}
function hmrAcceptCheck(bundle, id) {
  var modules = bundle.modules;
  if (!modules) {
    return;
  }
  if (!modules[id] && bundle.parent) {
    return hmrAcceptCheck(bundle.parent, id);
  }
  if (checkedAssets[id]) {
    return;
  }
  checkedAssets[id] = true;
  var cached = bundle.cache[id];
  assetsToAccept.push([bundle, id]);
  if (cached && cached.hot && cached.hot._acceptCallbacks.length) {
    return true;
  }
  return getParents(global.parcelRequire, id).some(function (id) {
    return hmrAcceptCheck(global.parcelRequire, id);
  });
}
function hmrAcceptRun(bundle, id) {
  var cached = bundle.cache[id];
  bundle.hotData = {};
  if (cached) {
    cached.hot.data = bundle.hotData;
  }
  if (cached && cached.hot && cached.hot._disposeCallbacks.length) {
    cached.hot._disposeCallbacks.forEach(function (cb) {
      cb(bundle.hotData);
    });
  }
  delete bundle.cache[id];
  bundle(id);
  cached = bundle.cache[id];
  if (cached && cached.hot && cached.hot._acceptCallbacks.length) {
    cached.hot._acceptCallbacks.forEach(function (cb) {
      cb();
    });
    return true;
  }
}
},{}]},{},[".yarn/unplugged/parcel-bundler-npm-1.12.5-53b545739f/node_modules/parcel-bundler/src/builtins/hmr-runtime.js","src/index.ts"], null)
//# sourceMappingURL=/src.f10117fe.js.map