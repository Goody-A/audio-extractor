
const scanButton = document.getElementById("scan");
const status = document.getElementById("status");
const results = document.getElementById("results");

let audioUrls = [];

function getAudioName(url, index) {
    try {
        const parsedUrl = new URL(url);
        let filename = parsedUrl.pathname.split("/").pop();

        if (!filename) {
            filename =
                parsedUrl.searchParams.get("filename") ||
                parsedUrl.searchParams.get("file") ||
                parsedUrl.searchParams.get("title");
        }

        if (filename) {
            filename = decodeURIComponent(filename);
            filename = filename.replace(/[<>:"/\\|?*]/g, "_");

            return filename;
        }
    } catch (error) {
        console.error("Invalid audio URL:", error);
    }

    return `Audio-${index + 1}`;
}

scanButton.addEventListener("click", async () => {
    scanButton.disabled = true;
    status.textContent = "Scanning...";
    results.replaceChildren();

    try {
        const [tab] = await chrome.tabs.query({
            active: true,
            currentWindow: true
        });

        const response = await chrome.scripting.executeScript({
            target: { tabId: tab.id },
            func: () => {
                const urls = new Set();

                document.querySelectorAll("audio").forEach(audio => {
                    if (audio.src) {
                        urls.add(audio.src);
                    }

                    audio.querySelectorAll("source[src]").forEach(source => {
                        urls.add(source.src);
                    });
                });

                return [...urls];
            }
        });

        audioUrls = response[0].result || [];

        if (audioUrls.length === 0) {
            status.textContent = "No audio found!";
            return;
        }

        status.textContent = `${audioUrls.length} audio files found!`;

        audioUrls.forEach((url, index) => {
            const item = document.createElement("div");
            item.className = "audio-item";

            const title = document.createElement("div");
            title.textContent = getAudioName(url, index);

            const downloadButton = document.createElement("button");
            downloadButton.textContent = "Download";

            downloadButton.addEventListener("click", async () => {
                try {
                    downloadButton.disabled = true;
                    downloadButton.textContent = "Downloading...";

                    await chrome.downloads.download({
                        url: url,
                        filename: getAudioName(url, index),
                        saveAs: false,
                        conflictAction: "uniquify"
                    });

                    downloadButton.textContent = "Download started ✓";
                } catch (error) {
                    downloadButton.textContent = "Download failed!";
                    status.textContent = "Error: " + error.message;
                }
            });

            item.append(title, downloadButton);
            results.appendChild(item);
        });

    } catch (error) {
        status.textContent = "Error: " + error.message;
    } finally {
        scanButton.disabled = false;
    }
});
