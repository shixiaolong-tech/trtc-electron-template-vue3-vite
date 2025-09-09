// electron.preload.js
const { ipcRenderer } = require("electron");

// Enable `ipcRenderer` can be used in vue and Javascript module
window.ipcRenderer = ipcRenderer;

const logPrefix = '[preload]';
console.log(`${logPrefix} node version: ${process.versions.node}`);
console.log(`${logPrefix} chrome version: ${process.versions.chrome}`);
console.log(`${logPrefix} electron version: ${process.versions.electron}`);
console.log(`${logPrefix} process.cwd(): ${process.cwd()}`);
console.log(`${logPrefix} __dirname: ${__dirname}`);
console.log(`${logPrefix} env.NODE_ENV:`, process.env.NODE_ENV);
