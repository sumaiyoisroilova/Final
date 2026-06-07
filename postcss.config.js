const purgecss = require('@fullhuman/postcss-purgecss');

module.exports = (ctx) => ({
  plugins: [
    require('autoprefixer')({
      overrideBrowserslist: ['Android >= 5', 'last 1 Chrome version', 'iOS >= 10', 'last 1 Safari version'],
    }),
    ctx.env === 'production' && purgecss({
      content: ['./src/index.html', './src/script.js'],
      defaultExtractor: (content) => content.match(/[\w-/:]+(?<!:)/g) || [],
      safelist: [/^navbar--/, /^navbar__toggle--/],
    }),
    ctx.env === 'production' && require('cssnano')({ preset: 'default' }),
  ].filter(Boolean),
});
