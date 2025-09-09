<template>
  <main>
    <ConferenceMainView />
  </main>
</template>

<script setup lang="ts">
import { onMounted, onBeforeUnmount } from 'vue';
import { conference , ConferenceMainView } from '@tencentcloud/roomkit-electron-vue3'; // Failed, getActivePinia() failed
import { getBasicInfo } from '../debug/basic-info-config.js';

const roomId = Math.floor(Math.random() * 10000000);
const logPrefix = '[RoomKitView]';

const basicInfo = getBasicInfo();

const startConference = async () => {
  try {
    console.log(`${logPrefix}startConference login`);
    await conference.login({
        sdkAppId: basicInfo.sdkAppId,
        userId: basicInfo.userId,
        userSig: basicInfo.userSig,
    });
    console.log(`${logPrefix}startConference start`);
    await conference.start(roomId.toString(), {
      roomName: 'TestRoom',
      isSeatEnabled: false,
      isOpenCamera: true,
      isOpenMicrophone: true,
    });
    // console.log(`${logPrefix}startConference join`);
    // await conference.join(roomId.toString(), {
    //   isOpenCamera: false,
    //   isOpenMicrophone: false,
    // });
  } catch (error) {
    console.error(`${logPrefix}startConference error:`, error);
  }
}

onMounted(async () => {
  console.log(`${logPrefix}onMounted`);
  await startConference();
});

onBeforeUnmount(async () => {
  console.log(`${logPrefix}onBeforeMount`);
  await conference.dismiss();
  // await conference.leave();
  await conference.logout();
});
</script>
