module.exports = {
    roots: ['<rootDir>/src'],
    transform: {
        '^.+\\.tsx$': 'ts-jest',
        '^.+\\.ts$': 'ts-jest'
    },
    testRegex: '(/__tests__/.*.(test|spec)).(jsx?|tsx?)$',
    moduleFileExtensions: ['ts', 'tsx', 'js', 'jsx', 'json', 'node'],
    collectCoverage: true,
    collectCoverageFrom: ['<rootDir>/src/**/*.{ts,tsx}'],
    coverageDirectory: '<rootDir>/coverage/',
    coveragePathIgnorePatterns: ['(tests/.*.mock).(jsx?|tsx?)$', '(.*).d.ts$'],
    coverageReporters: ['text', 'lcov', 'clover', 'cobertura'],
    moduleNameMapping: {
        '.+\\.(css|styl|less|sass|scss|png|jpg|ttf|woff|woff2|svg)$': 'identity-obj-proxy'
    },
    verbose: true,
    testTimeout: 30000,
    reporters: [
        'default',
        ['jest-junit', {
            outputDirectory: '<rootDir>/coverage',
            outputName: 'test-results.xml',
            classNameTemplate: '{classname}',
            titleTemplate: '{title}',
            ancestorSeparator: ' › ',
            usePathForSuiteName: true
        }]
    ]
}
