export default {
  '*': 'prettier --write --ignore-unknown',
  '{src,specs}/**/*.{ts,tsx}': 'eslint --fix',
};
