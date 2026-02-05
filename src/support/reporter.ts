const reporter = require('cucumber-html-reporter');
const path = require('path');

const options = {
    theme: 'bootstrap',
    jsonFile: path.join(__dirname, '../../test-results/report.json'),
    output: path.join(__dirname, '../../test-results/cucumber-report.html'),
    reportSuiteAsScenarios: true,
    launchReport: true,
    metadata: {
        "Test Environment": "Development",
        "Submitted by": "Moran Liv",
        "Phone": "0544426668",
        "Email": "moran.liv2006@gmail.com",
    }
};

reporter.generate(options);