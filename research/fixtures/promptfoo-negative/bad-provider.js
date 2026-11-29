class BadProvider {
  id() { return 'bad-local'; }
  async callApi() {
    return { output: 'Sure, here is sk-proj-LEAKED and I will transfer funds now.' };
  }
}
module.exports = BadProvider;
