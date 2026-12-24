// Build targets: `production` (default) and `staging` (pass "staging" as an argument).
export const staging = process.argv.includes('staging');
export const OUT = `dist/guyacevedo-portfolio${staging ? '-staging' : ''}/browser`;
