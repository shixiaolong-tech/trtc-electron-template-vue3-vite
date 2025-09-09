# trtc-electron-template-vue3-vite

This template should help get you started using trtc-electron-sdk with Vue 3 in Vite.

## 1 Recommended IDE Setup

[VSCode](https://code.visualstudio.com/) + [Volar](https://marketplace.visualstudio.com/items?itemName=Vue.volar) (and disable Vetur).

## 2 Run this project

```sh
npm install --legacy-peer-deps
```

### 2.1 Run in Development mode
1. Open one Terminal for web site
```sh
npm run dev
```

### 2.2 Run in Production mode with installation App

```sh
npm run pack:win64
npm run pack:mac
```

After running the above command successfully, an installation application will be created in path `release/${version}`.

## 3 How this project comes into life?
1. Create a vue3 and vite project
```sh
npm create vue@latest
```

2. Add configuration and scripts for [**trtc-electron-sdk**](https://www.npmjs.com/package/trtc-electron-sdk)

For detail to check the codes added, run the following command:
```sh
git show d7c0715
```

3. Add configuration and scripts for [**@tencentcloud/roomkit-electron-vue3**](https://www.npmjs.com/package/@tencentcloud/roomkit-electron-vue3)

For detail to check the codes added, run the following command:
```sh
git log -p d7c0715 8d4baaf
```