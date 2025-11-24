import { configure as configureTestingLibraryDom } from '@testing-library/dom';
import '@testing-library/jest-dom/jest-globals';
import failOnConsole from 'jest-fail-on-console';

configureTestingLibraryDom({
    testIdAttribute: 'data-cmp',
});

failOnConsole({
    shouldFailOnError: true,
    shouldFailOnLog: false,
    shouldFailOnWarn: false,
    allowMessage: (errorMessage) => {
        const allowList = [
            /Error: Not implemented:/,
            /Warning: Each child in a list should have a unique "key" prop./,
        ];
        return allowList.some((re) => re.test(errorMessage));
    },
});
