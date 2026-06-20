// ===== GOOGLE DRIVE SYNC =====

const GDRIVE_CONFIG = {
    clientId: '854972844146-no1s7mgu1tpc31nqc7m57i5b31l9ssio.apps.googleusercontent.com',
    apiKey: 'AIzaSyCaO9PbppULPKaXt93aLn1zm9-xoju7ubU',
    discoveryDocs: ['https://www.googleapis.com/discovery/v1/apis/drive/v3/rest'],
    scope: 'https://www.googleapis.com/auth/drive.file',
    fileName: 'finance_app_data.json',
    folderId: null
};

let isSignedIn = false;
let syncEnabled = false;
let lastSyncTime = null;
let syncTimer = null;

// Initialize Google Drive API
function initGoogleDrive() {
    const script = document.createElement('script');
    script.src = 'https://apis.google.com/js/api.js';
    script.onload = () => {
        gapi.load('client:auth2', initClient);
    };
    document.head.appendChild(script);
}

// Initialize the API client
function initClient() {
    gapi.client.init({
        apiKey: GDRIVE_CONFIG.apiKey,
        clientId: GDRIVE_CONFIG.clientId,
        discoveryDocs: GDRIVE_CONFIG.discoveryDocs,
        scope: GDRIVE_CONFIG.scope
    }).then(() => {
        gapi.auth2.getAuthInstance().isSignedIn.listen(updateSigninStatus);
        updateSigninStatus(gapi.auth2.getAuthInstance().isSignedIn.get());
        console.log('Google Drive API initialized');
    }).catch(error => {
        console.error('Error initializing Google Drive API:', error);
    });
}

// Update signin status
function updateSigninStatus(signedIn) {
    isSignedIn = signedIn;
    updateSyncUI();
    if (signedIn && syncEnabled) {
        loadFromDrive();
    }
}

// Sign in to Google
function signInToGoogle() {
    gapi.auth2.getAuthInstance().signIn().then(() => {
        showToast('Đã kết nối Google Drive!');
        syncEnabled = true;
        saveSyncSettings();
        updateSyncUI();
    }).catch(error => {
        showToast('Lỗi kết nối Google Drive', 'error');
        console.error('Sign-in error:', error);
    });
}

// Sign out from Google
function signOutFromGoogle() {
    gapi.auth2.getAuthInstance().signOut().then(() => {
        showToast('Đã ngắt kết nối Google Drive');
        syncEnabled = false;
        saveSyncSettings();
        updateSyncUI();
    });
}

// Toggle sync
function toggleSync(enabled) {
    if (enabled && !isSignedIn) {
        signInToGoogle();
        return;
    }
    syncEnabled = enabled;
    saveSyncSettings();
    updateSyncUI();
    if (enabled) {
        showToast('Đã bật tự động đồng bộ');
        saveToGoogleDrive();
    } else {
        showToast('Đã tắt tự động đồng bộ');
    }
}

// Save/Load settings
function saveSyncSettings() {
    localStorage.setItem('sync_enabled', syncEnabled ? 'true' : 'false');
    localStorage.setItem('last_sync_time', lastSyncTime || '');
}

function loadSyncSettings() {
    syncEnabled = localStorage.getItem('sync_enabled') === 'true';
    lastSyncTime = localStorage.getItem('last_sync_time') || null;
}

// Schedule sync
function scheduleSync() {
    if (!syncEnabled || !isSignedIn) return;
    if (syncTimer) clearTimeout(syncTimer);
    syncTimer = setTimeout(() => { saveToGoogleDrive(); }, 5000);
}

// Save to Google Drive
async function saveToGoogleDrive() {
    if (!isSignedIn) return false;
    try {
        updateSyncStatus('syncing');
        const data = getData();
        data._syncMetadata = {
            lastModified: new Date().toISOString(),
            deviceId: getDeviceId(),
            version: 1
        };
        const jsonContent = JSON.stringify(data, null, 2);
        const fileId = await findFile();
        if (fileId) {
            await updateFile(fileId, jsonContent);
        } else {
            await createFile(jsonContent);
        }
        lastSyncTime = new Date().toISOString();
        saveSyncSettings();
        updateSyncStatus('synced');
        console.log('Saved to Google Drive successfully');
        return true;
    } catch (error) {
        console.error('Error saving to Google Drive:', error);
        updateSyncStatus('error');
        showToast('Lỗi khi lưu lên Google Drive', 'error');
        return false;
    }
}

// Load from Drive
async function loadFromDrive() {
    if (!isSignedIn) return false;
    try {
        updateSyncStatus('syncing');
        const fileId = await findFile();
        if (!fileId) {
            updateSyncStatus('synced');
            return false;
        }
        const content = await downloadFile(fileId);
        const driveData = JSON.parse(content);
        const localData = getData();
        const driveModified = new Date(driveData._syncMetadata?.lastModified || 0);
        const localModified = new Date(localData._syncMetadata?.lastModified || 0);
        if (driveModified > localModified) {
            delete driveData._syncMetadata;
            setData(driveData);
            lastSyncTime = driveModified.toISOString();
            saveSyncSettings();
            showToast('Đã tải dữ liệu từ Google Drive');
            const currentPage = document.querySelector('.page.active').id.replace('-page', '');
            initPage(currentPage);
        }
        updateSyncStatus('synced');
        return true;
    } catch (error) {
        console.error('Error loading from Google Drive:', error);
        updateSyncStatus('error');
        return false;
    }
}

// Drive API functions
async function findFile() {
    const response = await gapi.client.drive.files.list({
        q: "name='finance_app_data.json' and trashed=false",
        fields: 'files(id, name)',
        spaces: 'drive'
    });
    const files = response.result.files;
    return files.length > 0 ? files[0].id : null;
}

async function createFile(content) {
    const metadata = { name: 'finance_app_data.json', mimeType: 'application/json' };
    const form = new FormData();
    form.append('metadata', new Blob([JSON.stringify(metadata)], { type: 'application/json' }));
    form.append('file', new Blob([content], { type: 'application/json' }));
    const response = await fetch('https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart', {
        method: 'POST',
        headers: new Headers({ 'Authorization': 'Bearer ' + gapi.auth.getToken().access_token }),
        body: form
    });
    return await response.json();
}

async function updateFile(fileId, content) {
    const response = await fetch("https://www.googleapis.com/upload/drive/v3/files/" + fileId + "?uploadType=media", {
        method: 'PATCH',
        headers: new Headers({
            'Authorization': 'Bearer ' + gapi.auth.getToken().access_token,
            'Content-Type': 'application/json'
        }),
        body: content
    });
    return await response.json();
}

async function downloadFile(fileId) {
    const response = await gapi.client.drive.files.get({
        fileId: fileId,
        alt: 'media'
    });
    return JSON.stringify(response.result);
}

function getDeviceId() {
    let deviceId = localStorage.getItem('device_id');
    if (!deviceId) {
        deviceId = 'device_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
        localStorage.setItem('device_id', deviceId);
    }
    return deviceId;
}

function updateSyncStatus(status) {
    const statusElement = document.getElementById('syncStatus');
    if (!statusElement) return;
    const statusMap = {
        'syncing': '🔄 Đang đồng bộ...',
        'synced': '✅ Đã đồng bộ',
        'error': '❌ Lỗi đồng bộ',
        'offline': '⚠️ Offline'
    };
    statusElement.textContent = statusMap[status] || '';
    if (lastSyncTime && status === 'synced') {
        statusElement.textContent += ' • ' + getRelativeTime(lastSyncTime);
    }
}

function updateSyncUI() {
    const connectBtn = document.getElementById('connectGDriveBtn');
    const disconnectBtn = document.getElementById('disconnectGDriveBtn');
    const syncControls = document.getElementById('syncControls');
    const syncToggle = document.getElementById('syncToggle');
    if (isSignedIn) {
        if (connectBtn) connectBtn.style.display = 'none';
        if (disconnectBtn) disconnectBtn.style.display = 'block';
        if (syncControls) syncControls.style.display = 'block';
        if (syncToggle) syncToggle.checked = syncEnabled;
    } else {
        if (connectBtn) connectBtn.style.display = 'block';
        if (disconnectBtn) disconnectBtn.style.display = 'none';
        if (syncControls) syncControls.style.display = 'none';
    }
}

window.gdriveSync = {
    init: initGoogleDrive,
    signIn: signInToGoogle,
    signOut: signOutFromGoogle,
    toggle: toggleSync,
    saveNow: saveToGoogleDrive,
    loadNow: loadFromDrive,
    schedule: scheduleSync
};
