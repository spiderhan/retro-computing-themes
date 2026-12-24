// The extension's code. Each feature has its own file in src/.
const features = [require('./src/crt'), require('./src/fonts'), require('./src/dashboard'), require('./src/sidebar')];

function activate(context) {
  for (const feature of features) feature.activate(context);
}

module.exports = { activate };
