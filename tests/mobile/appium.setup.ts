import { remote } from 'webdriverio';

export const desiredCapabilities = {
  platformName: 'Android',
  deviceName: 'emulator-5554',
  app: '/path/to/obilet.apk',
  automationName: 'UiAutomator2',
  appPackage: 'com.obilet.mobile',
  appActivity: '.MainActivity',
  noReset: false,
  newCommandTimeout: 240,
};

export async function initializeDriver() {
  const opts = {
    path: '/wd/hub',
    port: 4723,
    capabilities: desiredCapabilities,
  };
  
  const driver = await remote(opts);
  return driver;
}

export async function takeScreenshot(driver: any, name: string) {
  const screenshot = await driver.takeScreenshot();
  const fs = require('fs');
  const path = require('path');
  
  const screenshotDir = path.join(__dirname, '../../screenshots');
  if (!fs.existsSync(screenshotDir)) {
    fs.mkdirSync(screenshotDir, { recursive: true });
  }
  
  const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
  fs.writeFileSync(path.join(screenshotDir, `${name}-${timestamp}.png`), Buffer.from(screenshot, 'base64'));
}

export async function startVideoRecording(driver: any) {
  await driver.startRecordingScreen();
}

export async function stopVideoRecording(driver: any, filename: string) {
  const video = await driver.stopRecordingScreen();
  const fs = require('fs');
  const path = require('path');
  
  const videoDir = path.join(__dirname, '../../videos');
  if (!fs.existsSync(videoDir)) {
    fs.mkdirSync(videoDir, { recursive: true });
  }
  
  const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
  fs.writeFileSync(path.join(videoDir, `${filename}-${timestamp}.mp4`), Buffer.from(video, 'base64'));
}
