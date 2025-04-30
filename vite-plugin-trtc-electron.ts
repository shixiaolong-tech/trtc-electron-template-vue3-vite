import type { Plugin } from 'vite'

const trtcLoaded = `
const TRTCCloud = require("trtc-electron-sdk");
const {
  TRTCParams,
  TRTCAppScene,
  TRTCVideoStreamType,
  TRTCScreenCaptureSourceType,
  TRTCVideoEncParam,
  Rect,
  TRTCAudioQuality,
  TRTCScreenCaptureSourceInfo,
  TRTCDeviceInfo,
  TRTCVideoQosPreference,
  TRTCQualityInfo,
  TRTCStatistics,
  TRTCVolumeInfo,
  TRTCDeviceType,
  TRTCDeviceState,
  TRTCBeautyStyle,
  TRTCVideoResolution,
  TRTCVideoResolutionMode,
  TRTCVideoMirrorType,
  TRTCVideoRotation,
  TRTCVideoFillMode,
  TRTCRoleType,
  TRTCQuality,
  TRTCScreenCaptureProperty,
} = TRTCCloud;
export {
  TRTCParams,
  TRTCAppScene,
  TRTCVideoStreamType,
  TRTCScreenCaptureSourceType,
  TRTCVideoEncParam,
  Rect,
  TRTCAudioQuality,
  TRTCScreenCaptureSourceInfo,
  TRTCDeviceInfo,
  TRTCVideoQosPreference,
  TRTCQualityInfo,
  TRTCStatistics,
  TRTCVolumeInfo,
  TRTCDeviceType,
  TRTCDeviceState,
  TRTCBeautyStyle,
  TRTCVideoResolution,
  TRTCVideoResolutionMode,
  TRTCVideoMirrorType,
  TRTCVideoRotation,
  TRTCVideoFillMode,
  TRTCRoleType,
  TRTCQuality,
  TRTCScreenCaptureProperty,
};
export default TRTCCloud.default;
`

export default function resolveTRTC(): Plugin[] {
  const virtualModuleId = 'virtual:trtc-electron-sdk';
  const resolvedVirtualModuleId = '\0' + virtualModuleId;

  return [
    {
      name: 'vite-plugin-trtc-electron:resolveId',
      enforce: 'pre',
      resolveId(id) {
        if (id === 'trtc-electron-sdk') {
          return resolvedVirtualModuleId;
        }
      }
    },
    {
      name: 'vite-plugin-trtc-electron',
      load(id) {
        if (id === resolvedVirtualModuleId) {
          return trtcLoaded;
        }
      }
    }
  ]
};
