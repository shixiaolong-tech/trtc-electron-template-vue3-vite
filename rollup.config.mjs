import { nodeResolve } from '@rollup/plugin-node-resolve';;
import commonjs from '@rollup/plugin-commonjs';
import nodeExternals from 'rollup-plugin-node-externals';
import terser from '@rollup/plugin-terser';
import replace from '@rollup/plugin-replace';

const isProduction = process.env.NODE_ENV === 'production';

console.log('process.env.NODE_ENV:', isProduction, process.env.NODE_ENV);

export default [
  {
    input: 'src/main/index.js',
    output: {
      file: `dist/main/index.js`,
      format: 'cjs',
      sourcemap: true,
      // banner: `const __dirname = require('path').dirname(require.main.filename);`,
    },
    external: ['electron'],
    plugins: [
      replace({
        preventAssignment: true,
        __DEV__: !isProduction,
      }),
      nodeExternals({
        devDeps: !isProduction
      }),
      nodeResolve({ preferBuiltins: true, browser: false }),
      isProduction && terser()
    ].filter(Boolean),
    watch: {
      clearScreen: false,
      include: 'src/main/**/*'
    }
  },
  {
    input: 'src/preload/index.js',
    output: {
      file: `dist/preload/index.js`,
      format: 'cjs',
      sourcemap: true, // !isProduction
      intro: 'const global = window;', // Polyfill global for libraries expecting it
    },
    external: ['electron'],
    plugins: [
      replace({
        preventAssignment: true,
        'process.env.NODE_ENV': JSON.stringify(isProduction ? 'production' : 'development'),
      }),
      // 1. Exclude only Electron (we need to bundle third-party libraries)
      nodeExternals({
        allowlist: [
          // Bundle all third-party libraries (remove from allowlist to exclude)
          // Add specific Node.js builtins here if your libraries need them
        ],
        devDeps: !isProduction, // Include dev deps in development
      }),
      // 2. Resolve browser-specific modules (prioritize browser versions)
      nodeResolve({
        browser: true, // Treat as browser environment
        preferBuiltins: false, // Don't prioritize Node.js builtins over browser APIs
        extensions: ['.js', '.json'],
      }),
      // 3. Convert CommonJS third-party libraries to ESM
      commonjs({
        include: /node_modules/, // Process all npm libraries
      }),
      // 4. Minify in production (optional but recommended)
      isProduction &&
        terser({
          compress: { drop_console: false },
        }),
    ].filter(Boolean),
    watch: {
      clearScreen: false,
      include: 'src/preload/**/*'
    }
  }
];
