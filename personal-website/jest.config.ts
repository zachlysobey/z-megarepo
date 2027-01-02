import type { Config } from 'jest'

const transform: Config['transform'] = {
    '^.+\\.ts$': [
        'ts-jest',
        { tsconfig: { module: 'commonjs', esModuleInterop: true } },
    ],
}

const config: Config = {
    projects: [
        {
            displayName: 'unit',
            testMatch: ['<rootDir>/src/**/*.unit.test.ts'],
            transform,
        },
        {
            displayName: 'e2e',
            testMatch: ['<rootDir>/*.e2e.test.ts'],
            testEnvironment: 'jsdom',
            transform,
        },
    ],
}

export default config
