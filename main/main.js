const { app, BrowserWindow } = require("electron");
const serve = require("electron-serve");
const path = require("path");
const { machineId } = require("node-machine-id");

const appServe = app.isPackaged ? serve({
  directory: path.join(__dirname, "../out")
}) : null;

const url = "https://capellaos.grummanholdings.com";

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

  win.loadURL(url);
  win.webContents.on("did-fail-load", (e, code, desc) => {
    win.webContents.reloadIgnoringCache();
  });
  const id = await machineId();
  win.webContents.once('dom-ready', () => {
    win.webContents.send("machine-id", id);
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
