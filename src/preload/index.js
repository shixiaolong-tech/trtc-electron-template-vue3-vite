// electron.preload.js
import { ipcRenderer, contextBridge } from 'electron';
import TUIRoomEngine, { TUIRoomType, TUIVideoStreamType } from '@tencentcloud/tuiroom-engine-electron';

const logPrefix = '[preload]';
console.log(`${logPrefix} node version: ${process.versions.node}`);
console.log(`${logPrefix} chrome version: ${process.versions.chrome}`);
console.log(`${logPrefix} electron version: ${process.versions.electron}`);
console.log(`${logPrefix} process.cwd(): ${process.cwd()}`);
console.log(`${logPrefix} __dirname: ${__dirname}`);
console.log(`${logPrefix} env.NODE_ENV:`, process.env.NODE_ENV);

// Enable `ipcRenderer` can be used in vue and Javascript module
// window.ipcRenderer = ipcRenderer;
contextBridge.exposeInMainWorld('ipcRenderer', ipcRenderer);

// contextBridge.exposeInMainWorld('TUIRoomEngine', TUIRoomEngineWrapper);
const roomEngine = {
  instance: null,
  trtcCloud: null,
};

TUIRoomEngine.once('ready', () => {
  console.log(`${logPrefix} TUIRoomEngine ready`);
  roomEngine.instance = TUIRoomEngine.getInstance();
  roomEngine.trtcCloud = roomEngine.instance.getTRTCCloud();

  console.log('trtcCloud version:', roomEngine.trtcCloud.getSDKVersion());

  contextBridge.exposeInMainWorld('TUIRoomEngine', {
    login: TUIRoomEngine.login,
    logout: TUIRoomEngine.logout,
    once: TUIRoomEngine.once,
    openLocalCamera: (...args) => roomEngine.instance.openLocalCamera(...args),
    closeLocalCamera: (...args) => roomEngine.instance.closeLocalCamera(...args),
    openLocalMicrophone: (...args) => roomEngine.instance.openLocalMicrophone(...args),
    closeLocalMicrophone: (...args) => roomEngine.instance.closeLocalMicrophone(...args),
    setLocalVideoView: (...args) => roomEngine.instance.setLocalVideoView(...args),
    createRoom: (...args) => roomEngine.instance.createRoom(...args),
    destroyRoom: (...args) => roomEngine.instance.destroyRoom(...args),
    enterRoom: (...args) => roomEngine.instance.enterRoom(...args),
    exitRoom: (...args) => roomEngine.instance.exitRoom(...args),

    TUIRoomType: TUIRoomType,
    TUIVideoStreamType: TUIVideoStreamType,
  });
});



