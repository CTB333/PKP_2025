/** @type {import('jest').Config} */
module.exports = {
  // Tell Jest to look for tests in src/validation/tests or anywhere under src
  roots: ["<rootDir>/src"],

  // File extensions Jest will process
  moduleFileExtensions: ["ts", "tsx", "js", "json"],

  // Use ts-jest to handle TypeScript files
  transform: {
    "^.+\\.tsx?$": "ts-jest",
  },

  // Match test files
  testMatch: ["**/tests/**/*.(spec|test).ts", "**/?(*.)+(spec|test).ts"],

  // Coverage settings (optional but useful)
  collectCoverage: true,
  collectCoverageFrom: [
    "server/src/**/*.{ts,tsx}",
    "!server/src/**/*.d.ts",
    "!server/src/**/index.ts", // ignore index files if needed
    "!server/src/**/tests/**", // ignore tests from coverage
  ],

  coverageDirectory: "coverage",

  // Test environment (node is typical for backend validation libs)
  testEnvironment: "node",
};
