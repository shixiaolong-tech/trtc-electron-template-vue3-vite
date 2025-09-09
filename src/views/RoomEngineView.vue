<template>
  <main>
    <div style="height: 240px" id="roomEngineCamerePreview" ref="cameraPreviewRef"></div>
    <button @click="destroyRoom">Stop</button>
  </main>
</template>

<script setup lang="ts">
import type { Ref } from 'vue';
import { ref, onMounted, onBeforeUnmount, onUnmounted } from 'vue';
import TUIRoomEngine, { TUIRoomType, TUIVideoStreamType } from '@tencentcloud/tuiroom-engine-electron';
import { getBasicInfo } from '../debug/basic-info-config.js';
import { onBeforeRouteLeave } from 'vue-router';

const roomId = Math.floor(Math.random() * 10000000);
const logPrefix = '[RoomEngineView]';
const cameraPreviewRef: Ref<HTMLDivElement | null> = ref(null);

const basicInfo = getBasicInfo();
let roomEngine: TUIRoomEngine | null = null;

console.log(`${logPrefix} login`);
TUIRoomEngine.login({
  sdkAppId: basicInfo?.sdkAppId,
  userId: basicInfo.userId,
  userSig: basicInfo.userSig
});

TUIRoomEngine.once('ready', async () => {
  console.log(`${logPrefix} TUIRoomEngine ready`);
  roomEngine = TUIRoomEngine.getInstance();
});

let timer: NodeJS.Timeout | null = null;
async function createRoom() {
  if (timer) {
    clearTimeout(timer);
    timer = null;
  }
  if (roomEngine) {
    try {
      console.log(`${logPrefix} createRoom, open camera and microphone`);
      roomEngine.openLocalCamera();
      roomEngine.openLocalMicrophone();
      roomEngine.setLocalVideoView({
        view: 'roomEngineCamerePreview',
        streamType: TUIVideoStreamType.kCameraStream,
      });

      console.log(`${logPrefix} createRoom, create room`);
      await roomEngine.createRoom({
        roomId: roomId.toString(),
        roomName: 'TestRoom',
        isSeatEnabled: false,
        roomType: TUIRoomType.kConference,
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
    if (roomEngine) {

      console.log(`${logPrefix} destroyRoom, close camera and microphone`);
      roomEngine?.closeLocalCamera();
      roomEngine?.closeLocalMicrophone();

      console.log(`${logPrefix} destroyRoom, destroy room`);
      await roomEngine?.destroyRoom();

      // await roomEngine?.destroy();
      await TUIRoomEngine.logout();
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
