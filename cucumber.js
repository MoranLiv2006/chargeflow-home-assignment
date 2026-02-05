const common = [
    'features/**/*.feature',
    '--require-module ts-node/register',
    '--require src/steps/**/*.ts',
    '--require src/support/**/*.ts',
    '--format progress-bar',
    '--format json:test-results/report.json'
].join(' ');

module.exports = {
    default: common,
    parallel: `${common} --parallel 4`
};