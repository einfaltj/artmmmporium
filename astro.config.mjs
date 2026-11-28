import { defineConfig } from 'astro/config';

export default defineConfig({
  output: 'static',
  // Old Gatsby URLs: /MuralProcess/ and /thanks/ (trailing slash) both resolve.
  trailingSlash: 'ignore',
  vite: {
    css: { preprocessorOptions: { scss: { quietDeps: true, silenceDeprecations: ['import', 'global-builtin', 'slash-div', 'color-functions', 'mixed-decls', 'new-global'] } } },
  },
});
