// ═══════════════════════════════════════════════════════════
// electron/main.js — Electron Ana Süreç + Güncelleme Yönetici
// ═══════════════════════════════════════════════════════════

const { app, BrowserWindow, ipcMain } = require("electron");
const { autoUpdater } = require("electron-updater");
const path = require("path");

// ─── Güncelleme Ayarları ───
autoUpdater.autoDownload = false;
autoUpdater.autoInstallOnAppQuit = false;

let mainWindow;

// ─── Güncelleme durumunu sakla (renderer hazır olmadan olay gelirse) ───
let pendingUpdate = null; // { version, releaseDate }

function createWindow() {
    mainWindow = new BrowserWindow({
        width: 1280,
        height: 820,
        minWidth: 900,
        minHeight: 600,
        icon: path.join(__dirname, "../public/favicon.ico"),
        webPreferences: {
            preload: path.join(__dirname, "preload.js"),
            contextIsolation: true,
            nodeIntegration: false,
        },
    });

    const isDev = !app.isPackaged;

    if (isDev) {
        mainWindow.loadURL("http://localhost:5173");
        mainWindow.webContents.openDevTools({ mode: "detach" });
    } else {
        mainWindow.loadFile(path.join(__dirname, "../dist/index.html"));
    }

    // ─── Pencere hazır olunca güncelleme kontrol et ───
    mainWindow.webContents.on("did-finish-load", () => {
        setTimeout(() => {
            if (app.isPackaged) {
                console.log("🔍 Güncelleme kontrolü başlatılıyor...");
                autoUpdater.checkForUpdates();
            }
        }, 5000); // 5 saniye bekle (splash + React mount için yeterli süre)
    });
}

// ═══════════════════════════════════════
// GÜNCELLEME OLAYLARI → Renderer'a ilet
// ═══════════════════════════════════════

autoUpdater.on("update-available", (info) => {
    console.log("✅ Güncelleme mevcut:", info.version);
    pendingUpdate = {
        version: info.version,
        releaseDate: info.releaseDate || "",
    };
    send("update-available", pendingUpdate);
});

autoUpdater.on("update-not-available", () => {
    console.log("ℹ️ Uygulama güncel.");
    pendingUpdate = null;
    send("update-not-available");
});

autoUpdater.on("download-progress", (progress) => {
    send("update-progress", {
        percent: Math.round(progress.percent),
    });
});

autoUpdater.on("update-downloaded", () => {
    console.log("✅ Güncelleme indirildi, kuruluma hazır.");
    send("update-downloaded");
});

autoUpdater.on("error", (err) => {
    console.error("❌ Güncelleme hatası:", err.message);
    console.error("❌ Tam hata:", err.stack || err);
    send("update-error", { message: err.message });
});
// ═══════════════════════════════════════
// RENDERER'DAN GELEN KOMUTLAR
// ═══════════════════════════════════════

// ✓ butonuna basıldı → İndirmeyi başlat
ipcMain.on("update-accept", () => {
    console.log("📥 İndirme başlıyor...");
    autoUpdater.downloadUpdate();
});

// ✗ butonuna basıldı → Sadece log
ipcMain.on("update-dismiss", () => {
    console.log("⏳ Güncelleme ertelendi.");
});

// Yeniden başlat ve kur
ipcMain.on("update-install", () => {
    console.log("🔄 Yeniden başlatılıyor...");
    autoUpdater.quitAndInstall(false, true);
});

// Manuel kontrol (ayarlardan tetiklenir)
ipcMain.on("check-for-updates", () => {
    if (app.isPackaged) autoUpdater.checkForUpdates();
});

// ─── YENİ: Renderer hazır olduğunu bildirdi → bekleyen güncelleme varsa tekrar gönder ───
ipcMain.on("updater-ready", () => {
    console.log("📡 Renderer hazır sinyali geldi.");
    if (pendingUpdate) {
        console.log("📨 Bekleyen güncelleme tekrar gönderiliyor:", pendingUpdate.version);
        send("update-available", pendingUpdate);
    }
});

// ═══════════════════════════════════════
// YARDIMCI FONKSİYON
// ═══════════════════════════════════════
function send(channel, data = {}) {
    if (mainWindow && !mainWindow.isDestroyed()) {
        mainWindow.webContents.send(channel, data);
    }
}

// ═══════════════════════════════════════
// UYGULAMA YAŞAM DÖNGÜSÜ
// ═══════════════════════════════════════
app.whenReady().then(createWindow);

app.on("window-all-closed", () => {
    if (process.platform !== "darwin") app.quit();
});

app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
});