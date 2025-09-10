// jest.config.js
export default {
  preset: "ts-jest/presets/default-esm", // ✅ enables ESM with ts-jest
  testEnvironment: "jsdom",

  collectCoverage: true,
  collectCoverageFrom: [
    "src/**/*.{ts,tsx,js,jsx}",
    "!src/**/*.d.ts",
    "!**/vendor/**",
  ],
  coverageDirectory: "coverage",

  transform: {
    "^.+\\.(ts|tsx|js|jsx)$": [
      "ts-jest",
      {
        useESM: true, // ✅ tells ts-jest to respect ESM imports
      },
    ],
  },

  moduleNameMapper: {
    "^(\\.{1,2}/.*)\\.js$": "$1", // ✅ fix path imports without .js extension
  },

  coveragePathIgnorePatterns: [
    "/node_modules/",
    "/coverage",
    "package.json",
    "package-lock.json",
    "reportWebVitals.ts",
    "setupTests.ts",
    "index.tsx",
  ],

  setupFilesAfterEnv: ["<rootDir>/jest.setup.ts"],

  extensionsToTreatAsEsm: [".ts", ".tsx"], // ✅ treat TS files as ESM
};
