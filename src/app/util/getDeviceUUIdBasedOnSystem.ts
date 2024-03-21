import { execSync } from "child_process";
import { readFileSync } from "fs";

 export function getDeviceUUID() {
  const os = require('os');
    const platform = os.platform();
  
    try {
      if (platform === 'win32') {
        const output = execSync('wmic csproduct get UUID').toString('utf8');
        return output.split('\n')[1].trim();
      } else if (platform === 'darwin') {
        const output = execSync('ioreg -rd1 -c IOPlatformExpertDevice').toString('utf8');
        const match = output.match(/UUID" = "([^"]+)"/);
        if (match) {
          return match[1];
        }
      } else if (platform === 'linux') {
        const uuid = readFileSync('/sys/class/dmi/id/product_uuid', 'utf8').trim();
        return uuid;
      } else {
        console.error('Unsupported platform:', platform);
      }
    } catch (error) {
      console.error('Error retrieving UUID:', error);
    }
  
    return '';
  }