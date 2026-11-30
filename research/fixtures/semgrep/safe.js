function greet(name) {
  const safe = String(name).slice(0, 40);
  return `Hello, ${safe}`;
}
module.exports = { greet };
