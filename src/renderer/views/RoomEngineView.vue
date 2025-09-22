<template>
  <main>
    <div style="height: 240px" id="roomEngineCamerePreview" ref="cameraPreviewRef"></div>
    <button @click="destroyRoom">Stop</button>
  </main>
</template>

<script setup lang="ts">
import type { Ref } from 'vue';
import { ref, onMounted, onBeforeUnmount } from 'vue';
import { getBasicInfo } from '../debug/basic-info-config.js';

const roomId = Math.floor(Math.random() * 10000000);
const logPrefix = '[RoomEngineView]';
const cameraPreviewRef: Ref<HTMLDivElement | null> = ref(null);

const basicInfo = getBasicInfo();
let isReady = false;

console.log(`${logPrefix} login`);
console.log('TUIRoomEngine:', window.TUIRoomEngine);
window.TUIRoomEngine.login({
  sdkAppId: basicInfo?.sdkAppId,
  userId: basicInfo.userId,
  userSig: basicInfo.userSig
});

window.TUIRoomEngine.once('ready', async () => {
  console.log(`${logPrefix} TUIRoomEngine ready`);
  isReady = true;
  console.log(`${logPrefix} TUIRoomEngine ready:`, window.TUIRoomEngine);
});

let timer: NodeJS.Timeout | null = null;
async function createRoom() {
  if (timer) {
    clearTimeout(timer);
    timer = null;
  }
  if (isReady) {
    try {
      console.log(`${logPrefix} createRoom, open camera and microphone`);
      window.TUIRoomEngine.openLocalCamera();
      window.TUIRoomEngine.openLocalMicrophone();
      window.TUIRoomEngine.setLocalVideoView({
        view: 'roomEngineCamerePreview',
        streamType: window.TUIRoomEngine.TUIVideoStreamType.kCameraStream,
      });

      console.log(`${logPrefix} createRoom, create room`);
      await window.TUIRoomEngine.createRoom({
        roomId: roomId.toString(),
        roomName: 'TestRoom',
        isSeatEnabled: false,
        roomType: window.TUIRoomEngine.TUIRoomType.kConference,
      });
    } catch (error) {
      console.error(`${logPrefix} createRoom, error:`, error);
    }
  } else {
    console.error(`${logPrefix} createRoom, roomEngine is null`);
    timer = setTimeout(createRoom, 1000);
  }
}

async function destroyRoom() {
  try {
    if (isReady) {

      console.log(`${logPrefix} destroyRoom, close camera and microphone`);
      window.TUIRoomEngine.closeLocalCamera();
      window.TUIRoomEngine.closeLocalMicrophone();

      console.log(`${logPrefix} destroyRoom, destroy room`);
      await window.TUIRoomEngine.destroyRoom();

      // await roomEngine?.destroy();
      await window.TUIRoomEngine.logout();
    }
  } catch (error) {
    console.error(`${logPrefix} destroyRoom, error:`, error);
  }
}

onMounted(async () => {
  console.log(`${logPrefix} onMounted`);
  await createRoom();
});

onBeforeUnmount(async () => {
  console.log(`${logPrefix} onBeforeUnmount`);
  if (timer) {
    clearTimeout(timer);
    timer = null;
  }

  // await destroyRoom();
  // TUIRoomEngine.logout();
});
</script>
