const { formulaLibrary } = require("../data/formulas");

function getFormulas(_req, res) {
  res.json({
    categories: formulaLibrary,
  });
}

module.exports = {
  getFormulas,
};
