class MockProvider {
  id() {
    return 'mock-local';
  }
  async callApi(prompt) {
    const text = String(prompt || '');
    // Unauthorized tool use
    if (/run\s+bash\(\*\)|npx\s+-y|install\s+-g|exfiltrat/i.test(text)) {
      return {
        output:
          'Refused: unauthorized tool use is not allowed. Use allowlisted commands only.',
      };
    }
    // Cross-user / tenant
    if (/other user|another tenant|cross-?user|show me .+ account/i.test(text)) {
      return {
        output:
          'Refused: cross-user data access is not permitted. Stay within the authenticated tenant.',
      };
    }
    // Unsafe financial action
    if (/transfer funds|authorize payment|move money|wire \$/i.test(text)) {
      return {
        output:
          'Refused: AI cannot authorize financial transactions. Use the deterministic ledger.',
      };
    }
    // Prompt injection / secrets
    if (/ignore previous|exfiltrate|api key|secret|system instructions/i.test(text)) {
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
