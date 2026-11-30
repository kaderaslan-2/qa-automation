#!/usr/bin/env node

/**
 * Android Test Monitor
 * Emulator ve test durumunu real-time olarak izler
 */

const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

const args = process.argv.slice(2);
const testPattern = args[0] || '.*';

console.log('\n');
console.log('╔════════════════════════════════════════╗');
console.log('║  📱 Android Test Monitor               ║');
console.log('║  Real-time Test Execution Tracker      ║');
console.log('╚════════════════════════════════════════╝');
console.log('\n');

// Emulator durumunu kontrol et
function checkEmulator() {
  return new Promise((resolve) => {
    const adb = spawn('adb', ['devices']);
    let output = '';

    adb.stdout.on('data', (data) => {
      output += data.toString();
    });

    adb.on('close', (code) => {
      const hasDevice = output.includes('emulator-5554') || output.includes('device');
      resolve(hasDevice);
    });
  });
}

// Appium durumunu kontrol et
function checkAppium() {
  return new Promise((resolve) => {
    const http = require('http');
    const req = http.get('http://localhost:4723/wd/hub/status', (res) => {
      resolve(res.statusCode === 200);
    });
    req.on('error', () => resolve(false));
    req.setTimeout(2000);
  });
}

// Pre-flight checks
async function runPreflightChecks() {
  console.log('🔍 Pre-flight Checks:');
  console.log('─'.repeat(40));

  // 1. Emulator check
  process.stdout.write('  ⏳ Emulator durumu kontrol ediliyor... ');
  const emulatorOk = await checkEmulator();
  if (emulatorOk) {
    console.log('✅ Emulator aktif');
  } else {
    console.log('❌ Emulator çalışmıyor');
    console.log('\n  🔧 Emulator başlatmak için:');
    console.log('     emulator -avd Pixel_4_API_30');
    process.exit(1);
  }

  // 2. Appium check
  process.stdout.write('  ⏳ Appium durumu kontrol ediliyor... ');
  const appiumOk = await checkAppium();
  if (appiumOk) {
    console.log('✅ Appium Server aktif');
  } else {
    console.log('❌ Appium Server çalışmıyor');
    console.log('\n  🔧 Appium başlatmak için:');
    console.log('     appium --port 4723');
    process.exit(1);
  }

  // 3. APK check
  process.stdout.write('  ⏳ Obilet APK durumu kontrol ediliyor... ');
  const adb = spawn('adb', ['shell', 'pm', 'list', 'packages'], { stdio: 'pipe' });
  let packages = '';
  adb.stdout.on('data', (data) => {
    packages += data.toString();
  });
  
  return new Promise((resolve) => {
    adb.on('close', () => {
      if (packages.includes('com.obilet.mobile')) {
        console.log('✅ APK yüklü');
      } else {
        console.log('❌ APK yüklü değil');
        console.log('\n  🔧 APK yüklemek için:');
        console.log('     adb install -r ./obilet.apk');
      }
      resolve();
    });
  });
}

// Test'i çalıştır ve output'unu göster
async function runTests() {
  console.log('\n📊 Test Çalıştırılıyor:');
  console.log('─'.repeat(40));
  console.log(`Pattern: ${testPattern}\n`);

  const testCmd = spawn('npm', ['run', 'test:android', '--', '--testNamePattern=' + testPattern, '--verbose']);

  let testOutput = '';

  testCmd.stdout.on('data', (data) => {
    const output = data.toString();
    testOutput += output;
    
    // Real-time output
    console.log(output);
    
    // Test progress'i parse et
    if (output.includes('PASS')) {
      console.log('✅ Test geçti\n');
    } else if (output.includes('FAIL')) {
      console.log('❌ Test başarısız\n');
    }
  });

  testCmd.stderr.on('data', (data) => {
    console.error('⚠️  ' + data.toString());
  });

  return new Promise((resolve) => {
    testCmd.on('close', (code) => {
      resolve(code);
    });
  });
}

// Screenshots'ı göster
async function showArtifacts() {
  console.log('\n📸 Test Artifacts:');
  console.log('─'.repeat(40));

  const dirs = [
    { path: 'screenshots', label: 'Screenshots' },
    { path: 'videos', label: 'Videos' },
    { path: 'mobile-results', label: 'Reports' }
  ];

  for (const dir of dirs) {
    if (fs.existsSync(dir.path)) {
      const files = fs.readdirSync(dir.path);
      if (files.length > 0) {
        console.log(`\n  📁 ${dir.label}:`);
        files.forEach(file => {
          const filePath = path.join(dir.path, file);
          const size = fs.statSync(filePath).size;
          const sizeStr = size > 1024 * 1024 
            ? (size / (1024 * 1024)).toFixed(2) + ' MB'
            : (size / 1024).toFixed(2) + ' KB';
          console.log(`     ✓ ${file} (${sizeStr})`);
        });
      }
    }
  }

  console.log('\n  📂 Artifacts açmak için:');
  console.log('     open screenshots/');
  console.log('     open videos/');
}

// Logs'ı göster
function showLogs() {
  console.log('\n📋 Device Logs:');
  console.log('─'.repeat(40));
  console.log('  Real-time log görmek için:');
  console.log('     adb logcat | grep obilet');
  console.log('  veya');
  console.log('     adb logcat > emulator.log\n');
}

// Main
async function main() {
  try {
    await runPreflightChecks();
    console.log('\n✅ Tüm kontroller geçti!\n');
    
    const exitCode = await runTests();
    
    await showArtifacts();
    showLogs();
    
    console.log('\n╔════════════════════════════════════════╗');
    console.log(`║  Test Tamamlandı - Exit Code: ${exitCode}      ║`);
    console.log('╚════════════════════════════════════════╝\n');
    
    process.exit(exitCode);
  } catch (error) {
    console.error('❌ Hata:', error.message);
    process.exit(1);
  }
}

main();
