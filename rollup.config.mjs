import { nodeResolve } from '@rollup/plugin-node-resolve';;
import commonjs from '@rollup/plugin-commonjs';
import nodeExternals from 'rollup-plugin-node-externals';
import builtins from 'rollup-plugin-node-builtins';
import globals from 'rollup-plugin-node-globals';
import terser from '@rollup/plugin-terser';
import replace from '@rollup/plugin-replace';
import json from '@rollup/plugin-json';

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
    },
    external: [/\.node$/, 'electron'],
    plugins: [
      nodeResolve({
        browser: false,
        preferBuiltins: true,
        extensions: ['.js', '.json', '.node'],
      }),
      commonjs(),
      builtins(),
      globals(),
      json(),
      isProduction && terser(),
    ].filter(Boolean),
    watch: {
      clearScreen: false,
      include: 'src/preload/**/*'
    }
  }
];
