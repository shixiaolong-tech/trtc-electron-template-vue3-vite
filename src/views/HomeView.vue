<template>
  <main>
    <h1>TRTC SDK version:{{ sdkVersion }}</h1>
    <h2>Welcome to Your Vue.js + TypeScript App</h2>
    <div style="height: 300px" ref="cameraPreviewRef"></div>
  </main>
</template>

<script setup lang="ts">
import type { Ref } from 'vue';
import { ref, onMounted, onUnmounted } from 'vue';
import TRTCCloud, { TRTCParams, TRTCAppScene } from 'trtc-electron-sdk';
import { getBasicInfo } from '../debug/basic-info-config.js';

const roomId = 135790;
const logPrefix = '[HomeView]';
const sdkVersion: Ref<string> = ref('');
const cameraPreviewRef: Ref<HTMLDivElement | null> = ref(null);

const trtcCloud = TRTCCloud.getTRTCShareInstance();

const startCamera = () => {
  trtcCloud.startLocalPreview(cameraPreviewRef.value);
};

const enterRoom = () => {
  const basicInfo = getBasicInfo();
  if (basicInfo?.sdkAppId && basicInfo?.userSig) {
    const param = new TRTCParams();
    param.sdkAppId = basicInfo.sdkAppId;
    param.userSig = basicInfo.userSig;
    param.roomId = roomId;
    param.userId = basicInfo.userId;
    trtcCloud.enterRoom(param, TRTCAppScene.TRTCAppSceneVideoCall);
  }
};

const registerEvent = () => {
  trtcCloud.on("onError", (errCode: number, errMsg: string) => {
    console.log(`${logPrefix}onError:`, errCode, errMsg);
  });

  trtcCloud.on("onWarning", (code: number, msg: string, extra: any) => {
    console.log(`${logPrefix}onWarning:`, code, msg, extra);
  });

  trtcCloud.on("onEnterRoom", (result: number) => {
    console.log(`${logPrefix}onEnterRoom:`, result);
  });

  trtcCloud.on("onRemoteUserEnterRoom", (userId: string) => {
    console.log(`${logPrefix}onRemoteUserEnterRoom:`, userId);
  });

  trtcCloud.on("onUserVideoAvailable", (userId: string, available: number) => {
    console.log(`${logPrefix}onUserVideoAvailable:`, userId, available);
  });
};

onMounted(() => {
  registerEvent();

  sdkVersion.value = trtcCloud.getSDKVersion();

  startCamera();
  enterRoom();
});

onUnmounted(() => {
  trtcCloud.stopLocalPreview();
  trtcCloud.exitRoom();
});
</script>
