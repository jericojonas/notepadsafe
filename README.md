# Notepad Safe

A simple note-taking Chrome extension built with Manifest V3. Open the extension from the browser toolbar to write a note that is saved automatically.

## English

### Features
- A single note in a compact browser popup.
- Automatically saves changes after you stop typing (about 500 ms).
- Uses Chrome's `storage.sync` API, so the note can sync across Chrome devices when Sync is enabled.

### Install in Chrome
1. Download or clone this repository to your computer.
2. Open `chrome://extensions` in Chrome and turn on **Developer mode**.
3. Click **Load unpacked** and select the `notepadsafe` project folder (the folder containing `manifest.json`).
4. Open the extension from the Chrome toolbar.

### Storage and privacy
The note is stored by Chrome using `chrome.storage.sync`. Chrome Sync settings and availability determine whether it syncs across devices. This extension does not implement its own encryption. Avoid storing passwords or other sensitive information in it.

## Bahasa Indonesia

### Fitur
- Satu catatan dalam popup browser yang ringkas.
- Perubahan disimpan otomatis setelah Anda berhenti mengetik (sekitar 500 ms).
- Menggunakan API `storage.sync` milik Chrome, sehingga catatan dapat disinkronkan antarperangkat Chrome jika Sinkronisasi diaktifkan.

### Instalasi di Chrome
1. Unduh atau clone repository ini ke komputer Anda.
2. Buka `chrome://extensions` di Chrome, lalu aktifkan **Developer mode**.
3. Klik **Load unpacked**, lalu pilih folder proyek `notepadsafe` (folder yang berisi `manifest.json`).
4. Buka ekstensi melalui toolbar Chrome.

### Penyimpanan dan privasi
Catatan disimpan oleh Chrome menggunakan `chrome.storage.sync`. Pengaturan dan ketersediaan Chrome Sync menentukan apakah catatan disinkronkan antarperangkat. Ekstensi ini tidak menyediakan enkripsi sendiri. Jangan menyimpan kata sandi atau informasi sensitif lainnya di dalamnya.
