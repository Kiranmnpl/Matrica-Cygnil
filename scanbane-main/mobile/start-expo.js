// Simple script to start Expo development server and generate QR code
const { execSync } = require('child_process');
const os = require('os');
const qrcode = require('qrcode-terminal');

// Get local IP address
const getLocalIpAddress = () => {
  const interfaces = os.networkInterfaces();
  for (const name of Object.keys(interfaces)) {
    for (const iface of interfaces[name]) {
      if (iface.family === 'IPv4' && !iface.internal) {
        return iface.address;
      }
    }
  }
  return '127.0.0.1'; // Fallback to localhost
};

const localIp = getLocalIpAddress();
const url = `exp://${localIp}:19000`;

console.log('\n\n===== EXPO DEVELOPMENT SERVER =====');
console.log(`Local IP: ${localIp}`);
console.log('Scan this QR code with the Expo Go app:');
console.log('');

// Generate QR code
qrcode.generate(url, { small: true });

console.log('\n');
console.log('Starting Expo development server...');
console.log('Press Ctrl+C to stop the server.\n');

// Start Expo in development mode
try {
  execSync('npx expo start --dev-client', { stdio: 'inherit' });
} catch (error) {
  console.error('Failed to start Expo server', error);
}