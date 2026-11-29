const { exec } = require('child_process');
function runUser(name) {
  exec('echo ' + name, function (err, stdout) {
    console.log(stdout);
  });
}
function buildQuery(q) {
  const sql = "SELECT " + "* FROM users WHERE name = '" + q + "'";
  return sql;
}
module.exports = { runUser, buildQuery };
