<template>
  <main>
    <h1>TRTC SDK version:{{ sdkVersion }}</h1>
    <div style="height: 240px" ref="cameraPreviewRef"></div>
  </main>
</template>

<script setup lang="ts">
import type { Ref } from 'vue';
import { ref, onMounted, onUnmounted, onBeforeUnmount } from 'vue';
import TRTCCloud, { TRTCParams, TRTCAppScene } from 'trtc-electron-sdk';
import { getBasicInfo } from '../debug/basic-info-config.js';

const roomId = Math.floor(Math.random() * 10000000);
const logPrefix = '[TRTCSDKView]';
const sdkVersion: Ref<string> = ref('');
const cameraPreviewRef: Ref<HTMLDivElement | null> = ref(null);

const trtcCloud = TRTCCloud.getTRTCShareInstance();

const basicInfo = getBasicInfo();

const startCamera = () => {
  console.log(`${logPrefix}startCamera`);
  trtcCloud.startLocalPreview(cameraPreviewRef.value);
};

const enterRoom = () => {
  console.log(`${logPrefix}enterRoom`);
  if (basicInfo?.sdkAppId && basicInfo?.userSig) {
    const param = new TRTCParams();
    param.sdkAppId = basicInfo.sdkAppId;
    param.userSig = basicInfo.userSig;
    param.roomId = roomId;
    param.userId = basicInfo.userId;
    trtcCloud.enterRoom(param, TRTCAppScene.TRTCAppSceneVideoCall);
  }
};

const onError = (errCode: number, errMsg: string) => {
  console.log(`${logPrefix}onError:`, errCode, errMsg);
};

const onWarning = (code: number, msg: string, extra: any) => {
  console.log(`${logPrefix}onWarning:`, code, msg, extra);
};

const onEnterRoom = (result: number) => {
  console.log(`${logPrefix}onEnterRoom:`, result);
};

const onRemoteUserEnterRoom = (userId: string) => {
  console.log(`${logPrefix}onRemoteUserEnterRoom:`, userId);
};

const onUserVideoAvailable = (userId: string, available: number) => {
  console.log(`${logPrefix}onUserVideoAvailable:`, userId, available);
};

const registerEvent = () => {
  console.log(`${logPrefix}registerEvent`);
  trtcCloud.on("onError", onError);
  trtcCloud.on("onWarning", onWarning);
  trtcCloud.on("onEnterRoom", onEnterRoom);
  trtcCloud.on("onRemoteUserEnterRoom", onRemoteUserEnterRoom);
  trtcCloud.on("onUserVideoAvailable", onUserVideoAvailable);
};

const unregisterEvent = () => {
  console.log(`${logPrefix}unregisterEvent`);
  trtcCloud.off("onError", onError);
  trtcCloud.off("onWarning", onWarning);
  trtcCloud.off("onEnterRoom", onEnterRoom);
  trtcCloud.off("onRemoteUserEnterRoom", onRemoteUserEnterRoom);
  trtcCloud.off("onUserVideoAvailable", onUserVideoAvailable);
};

onMounted(() => {
  console.log(`${logPrefix}onMounted`);
  registerEvent();

  sdkVersion.value = trtcCloud.getSDKVersion();

  startCamera();
  enterRoom();
});

onBeforeUnmount(() => {
  console.log(`${logPrefix}onBeforeUnmount`);
  unregisterEvent();
  trtcCloud.stopLocalPreview();
  trtcCloud.exitRoom();
});
</script>
