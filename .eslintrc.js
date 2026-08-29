module.exports = {
  root: true,
  extends: '@react-native',
  ignorePatterns: ['node_modules/', 'vendor/', 'coverage/', 'android/', 'ios/'],
  overrides: [
    {
      files: ['jest.setup.js'],
      env: { jest: true },
    },
  ],
};
