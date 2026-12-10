// Tasarım disiplini (KK-22): ham renk değerleri yalnızca belirtecler.css içinde yazılır.
/** @type {import('stylelint').Config} */
export default {
  extends: ['stylelint-config-standard', 'stylelint-config-html/astro'],
  rules: {
    'color-no-hex': true,
    'color-named': 'never',
    'function-disallowed-list': ['rgb', 'rgba', 'hsl', 'hsla', 'oklch', 'lab', 'lch', 'color'],
    // Sınıf adları: Türkçe, BEM biçiminde (blok__oge--durum)
    'selector-class-pattern': [
      '^[a-z][a-z0-9-]*(__[a-z0-9-]+)?(--[a-z0-9-]+)?$',
      { message: 'Sınıf adı blok__oge--durum biçiminde olmalı' },
    ],
  },
  overrides: [
    {
      files: ['src/styles/belirtecler.css'],
      rules: { 'color-no-hex': null, 'function-disallowed-list': null },
    },
  ],
};
