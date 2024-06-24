const { execSync } = require('child_process');
const { readFileSync } = require('fs');
const { app, BrowserWindow } = require("electron");
const serve = require("electron-serve");
const path = require("path");

function getDeviceUUID() {
  const os = require("os");
  const platform = os.platform();
  try {
    if (platform === "win32") {
      const output = execSync("wmic csproduct get UUID").toString("utf8");
      return output.split("\n")[1].trim();
    } else if (platform === "darwin") {
      const output = execSync("ioreg -rd1 -c IOPlatformExpertDevice").toString(
        "utf8"
      );
      const match = output.match(/UUID" = "([^"]+)"/);
      if (match) {
        return match[1];
      }
    } else if (platform === "linux") {
      const uuid = readFileSync(
        "/sys/class/dmi/id/product_uuid",
        "utf8"
      ).trim();
      return uuid;
    } else {
      console.error("Unsupported platform:", platform);
    }
  } catch (error) {
    console.error("Error retrieving UUID:", error);
  }
  return "";
}

const appServe = app.isPackaged ? serve({
  directory: path.join(__dirname, "../out")
}) : null;

const url = "https://capellaos.grummanholdings.com/auth";

const createWindow = async () => {
  const win = new BrowserWindow({
    width: 800,
    height: 600,
    webPreferences: {
      preload: path.join(__dirname, "preload.js")
    },
    title: "Capella OS",
    autoHideMenuBar: true
  });

  uuid = getDeviceUUID();

  win.loadURL(url + "?device_uuid=" + uuid);

  win.webContents.on("did-fail-load", (e, code, desc) => {
    win.webContents.reloadIgnoringCache();
  });
}

app.on("ready", () => {
  createWindow();
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") {
    app.quit();
  }
});
