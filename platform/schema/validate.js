/* Minimal JSON Schema validator for kn.schema.json (no dependencies).
   Supports: $ref (local $defs), type, enum, const, pattern, minLength, minimum, maximum, minItems,
   required, properties, additionalProperties:false, items, allOf, oneOf (with optional "discriminator").
   Usage: KN.schema.validate(data, 'Skill') -> { ok, errors: ['path: message'] } */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else { root.KN = root.KN || {}; root.KN.schema = factory(); }
})(typeof self !== 'undefined' ? self : this, function () {
  var SCHEMA = null;
  function setSchema(s) { SCHEMA = s; }
  function resolve(ref) {
    var m = /^#\/\$defs\/(.+)$/.exec(ref); if (!m || !SCHEMA.$defs[m[1]]) throw new Error('bad $ref ' + ref);
    return SCHEMA.$defs[m[1]];
  }
  function typeOf(v) { return v === null ? 'null' : Array.isArray(v) ? 'array' : Number.isInteger(v) ? 'integer' : typeof v; }
  function typeOk(t, v) { var a = typeOf(v); return t === a || (t === 'number' && a === 'integer'); }
  function check(s, v, path, errs) {
    if (s.$ref) return check(resolve(s.$ref), v, path, errs);
    if (s.allOf) s.allOf.forEach(function (x) { check(x, v, path, errs); });
    if (s.oneOf) {
      var cands = s.oneOf.map(function (x) { return flat(x); });
      if (s.discriminator) {
        var d = v && v[s.discriminator], hit = cands.filter(function (c) {
          var p = c.properties && c.properties[s.discriminator]; if (!p) return false;
          return p.const === d || (p.enum && p.enum.indexOf(d) >= 0);
        });
        if (hit.length !== 1) { errs.push(path + ': unknown ' + s.discriminator + ' ' + JSON.stringify(d)); return; }
        return check(hit[0].orig, v, path, errs);
      }
      var okCount = s.oneOf.filter(function (x) { var e = []; check(x, v, path, e); return !e.length; }).length;
      if (okCount !== 1) errs.push(path + ': must match exactly one alternative (matched ' + okCount + ')');
      return;
    }
    if (s.type && !typeOk(s.type, v)) { errs.push(path + ': expected ' + s.type + ', got ' + typeOf(v)); return; }
    if (s.const !== undefined && v !== s.const) errs.push(path + ': must equal ' + JSON.stringify(s.const));
    if (s.enum && s.enum.indexOf(v) < 0) errs.push(path + ': must be one of ' + JSON.stringify(s.enum));
    if (typeof v === 'string') {
      if (s.minLength !== undefined && v.length < s.minLength) errs.push(path + ': too short');
      if (s.pattern && !new RegExp(s.pattern).test(v)) errs.push(path + ': does not match ' + s.pattern);
    }
    if (typeof v === 'number') {
      if (s.minimum !== undefined && v < s.minimum) errs.push(path + ': below ' + s.minimum);
      if (s.maximum !== undefined && v > s.maximum) errs.push(path + ': above ' + s.maximum);
    }
    if (Array.isArray(v)) {
      if (s.minItems !== undefined && v.length < s.minItems) errs.push(path + ': needs at least ' + s.minItems + ' items');
      if (s.items) v.forEach(function (x, i) { check(s.items, x, path + '[' + i + ']', errs); });
    }
    if (v && typeof v === 'object' && !Array.isArray(v)) {
      (s.required || []).forEach(function (k) { if (v[k] === undefined) errs.push(path + '.' + k + ': required'); });
      var props = s.properties || {};
      Object.keys(props).forEach(function (k) { if (v[k] !== undefined) check(props[k], v[k], path + '.' + k, errs); });
      if (s.additionalProperties === false) Object.keys(v).forEach(function (k) { if (!props[k]) errs.push(path + '.' + k + ': unexpected property'); });
    }
  }
  /* Collect properties of an allOf/$ref schema so the discriminator can read "type". */
  function flat(s) {
    var out = { properties: {}, orig: s };
    (function walk(x) {
      if (x.$ref) return walk(resolve(x.$ref));
      if (x.allOf) x.allOf.forEach(walk);
      if (x.properties) Object.keys(x.properties).forEach(function (k) { out.properties[k] = x.properties[k]; });
    })(s);
    return out;
  }
  function validate(data, defName) {
    if (!SCHEMA) throw new Error('schema not loaded');
    var errs = []; check({ $ref: '#/$defs/' + defName }, data, '$', errs);
    return { ok: !errs.length, errors: errs };
  }
  return { setSchema: setSchema, validate: validate };
});
