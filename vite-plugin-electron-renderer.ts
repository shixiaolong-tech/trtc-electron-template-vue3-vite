import type { Plugin } from 'vite'

const electronLoaded = `
const electron = require("electron");

const {
  clipboard,
  contextBridge,
  crashReporter,
  ipcRenderer,
  nativeImage,
  shell,
  webFrame,
} = electron;

export {
  clipboard,
  contextBridge,
  crashReporter,
  ipcRenderer,
  nativeImage,
  shell,
  webFrame,
};
export default electron.default;
`;

export default function vitePluginTRTCElectron(): Plugin[] {
  const virtualModuleId = 'virtual:electron';
  const resolvedVirtualModuleId = '\0' + virtualModuleId;

  return [
    {
      name: 'vite-plugin-electron-renderer:resolveId',
      enforce: 'pre',
      resolveId(id) {
        if (id === 'electron') {
          return resolvedVirtualModuleId;
        }
        return undefined;
      }
    },
    {
      name: 'vite-plugin-electron-renderer',
      load(id) {
        if (id === resolvedVirtualModuleId) {
          return electronLoaded;
        }
        return undefined;
      },
    }
  ];
}
