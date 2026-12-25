module.exports = {
  preset: 'ts-jest',
  testEnvironment: 'jsdom',
  testMatch: ['**/__tests__/**/*.ts?(x)', '**/?(*.)+(spec|test).ts?(x)'],
  roots: [
    '<rootDir>/packages',
  ],
  transform: {
    '^.+\\.tsx?$': ['ts-jest', { babelConfig: false }],
  },
  modulePathIgnorePatterns: ['<rootDir>/.publish/', '<rootDir>/node_modules/'],
  moduleFileExtensions: ['ts', 'tsx', 'json', 'js', 'jsx', 'node'],
  setupFilesAfterEnv: ['<rootDir>/jest-setup.ts'],
  collectCoverage: true,
  verbose: true,
  id: '@xcritical/xc-front-kit',
  displayName: {
    name: '@xcritical/xc-front-kit',
    color: 'blue',
  },
  errorOnDeprecated: true,
};
