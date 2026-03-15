// ═══════════════════════════════════════════════════════════
// electron/preload.js — Güvenli IPC Köprüsü
// ═══════════════════════════════════════════════════════════

const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("electronUpdater", {
    // Renderer → Main (komut gönder)
    acceptUpdate: () => ipcRenderer.send("update-accept"),
    dismissUpdate: () => ipcRenderer.send("update-dismiss"),
    installUpdate: () => ipcRenderer.send("update-install"),
    checkForUpdates: () => ipcRenderer.send("check-for-updates"),
    ready: () => ipcRenderer.send("updater-ready"), // YENİ: "hazırım" sinyali

    // Main → Renderer (olay dinle)
    onUpdateAvailable: (cb) => ipcRenderer.on("update-available", (_, d) => cb(d)),
    onUpdateNotAvailable: (cb) => ipcRenderer.on("update-not-available", () => cb()),
    onDownloadProgress: (cb) => ipcRenderer.on("update-progress", (_, d) => cb(d)),
    onUpdateDownloaded: (cb) => ipcRenderer.on("update-downloaded", () => cb()),
    onUpdateError: (cb) => ipcRenderer.on("update-error", (_, d) => cb(d)),
});