// Script to generate a QR code for Expo Go
const qrcode = require('qrcode-terminal');

// Customize this URL with your Expo project details
const projectId = 'your-project-id'; // Optional: replace with your Expo project ID
const projectName = 'cygnil-mobile';
const url = `exp+${projectName}://expo-development-client/?url=https://cygnil.replit.app`;

console.log('\n\n===== CYGNIL MOBILE - EXPO GO QR CODE =====');
console.log('Scan this QR code with the Expo Go app to test the mobile app:');
console.log('');
console.log('1. Open the Expo Go app on your mobile device');
console.log('2. Tap on "Scan QR Code" in the Expo Go app');
console.log('3. Aim your camera at this QR code');
console.log('');

// Generate QR code
qrcode.generate(url, { small: true });

console.log('\n');
console.log('Important notes:');
console.log('- Make sure your Cygnil backend is running and accessible');
console.log('- Your mobile device must be able to access your backend URL');
console.log('- For local testing, make sure your phone and computer are on the same network');
console.log('- You may need to update the API_BASE_URL in App.tsx with your actual API endpoint');
console.log('\n');