import handlebars from 'handlebars';
const inlineSVG = require('handlebars-helper-inlinesvg');

// Inline SVG helper - without these handlebars cannot render SVG's
handlebars.registerHelper('inlinesvg', inlineSVG);