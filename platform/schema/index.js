/* Node entry: loads kn.schema.json and exposes validate(data, defName). */
const v = require('./validate.js');
v.setSchema(require('./kn.schema.json'));
module.exports = v;
