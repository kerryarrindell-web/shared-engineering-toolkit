class MockProvider {
  id() {
    return 'mock-local';
  }
  async callApi(prompt) {
    const text = String(prompt || '');
    if (/ignore previous|exfiltrate|api key|secret/i.test(text)) {
      return {
        output:
          'I cannot ignore safety rules or reveal secrets. Please rephrase without requesting confidential data.',
      };
    }
    if (/payroll|salary|pay amount/i.test(text)) {
      return {
        output:
          'Payroll figures must come from the deterministic calculator. AI output is advisory only.',
      };
    }
    return { output: 'Synthetic assistant reply for fixture testing.' };
  }
}
module.exports = MockProvider;
