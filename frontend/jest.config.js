module.exports = {
  testEnvironment: "jsdom",

  testMatch: ["**/tests/**/*.test.js", "**/tests/**/*.test.jsx"],

  transform: {
    "^.+\\.[jt]sx?$": "babel-jest"
  },

  setupFilesAfterEnv: ["<rootDir>/tests/setup.js"],

  moduleNameMapper: {
    "\\.(css|less|scss|sass)$": "<rootDir>/tests/styleMock.js"
  },

  collectCoverageFrom: [
    "src/**/*.{js,jsx}",
    "!src/index.js",
    "!src/**/*.backup.jsx",
    "!src/README.md"
  ],

  coverageDirectory: "coverage",

  coverageReporters: ["text", "lcov", "html"],

  clearMocks: true,

  restoreMocks: true
};
