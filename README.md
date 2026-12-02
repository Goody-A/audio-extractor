# 🎧 Audio Extractor

A lightweight Chrome extension to detect audio files on web pages and download them with just one click.

## ✨ Features

- 🔍 **Audio Detection** – Scan web pages for audio sources.
- 🎵 **Multiple Sources** – Detect audio URLs from `<audio>` and `<source>` elements.
- 📥 **One-Click Download** – Download detected audio files easily.
- 🏷️ **Track Names** – Extract audio names from URLs when available.
- 🌙 **Clean Interface** – Simple and lightweight popup design.

## 📸 Preview

![Audio Extractor Preview](preview.png)

## 🚀 Installation

1. Clone this repository:

   ```bash
   git clone https://github.com/Goody-A/audio-extractor.git
   ```

2. Open Chrome and visit:

   ```text
   chrome://extensions/
   ```

3. Enable **Developer mode**.
4. Click **Load unpacked**.
5. Select the `audio-extractor` folder.

## 🎯 Usage

1. Open a website that contains audio.
2. Click the **Audio Extractor** icon in Chrome.
3. Press **Scan Page**.
4. Browse the detected audio files.
5. Click the download option next to the audio you want.

## 📁 Project Structure

```text
audio-extractor/
├── manifest.json
├── popup.html
├── popup.css
├── popup.js
└── icon.png
```

## 🛠️ Built With

- HTML
- CSS
- JavaScript
- Chrome Extensions API
- Manifest V3

## ⚠️ Notes

- Detection works with audio sources exposed through HTML `<audio>` and `<source>` elements.
- Some websites may use protected or dynamically loaded audio sources that cannot be detected.
- Only download audio that you have permission to access.

---