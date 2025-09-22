// main.cjs (CommonJS)
const { app, BrowserWindow } = require("electron");
const path = require("path");
const isDev = require("electron-is-dev");
const { spawn } = require("child_process");

let mainWindow;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1400,
    height: 900,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false,
    },
  });

  const url = isDev
    ? "http://localhost:5000"
    : `file://${path.join(__dirname, "dist", "index.html")}`;

  mainWindow.loadURL(url);

  if (isDev) mainWindow.webContents.openDevTools();

  mainWindow.on("closed", () => (mainWindow = null));
}

app.on("ready", () => {
  createWindow();

  // Spawn your TS backend using tsx
  const backend = spawn("npx", ["tsx", "server/index.ts"], {
    stdio: "inherit",
    shell: true,
  });

  backend.on("close", (code) => {
    console.log(`Backend exited with code ${code}`);
  });
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});

app.on("activate", () => {
  if (mainWindow === null) createWindow();
});
