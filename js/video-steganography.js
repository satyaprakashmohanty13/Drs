document.addEventListener('DOMContentLoaded', () => {
    const videoUpload = document.getElementById('video-upload');
    const videoPreview = document.getElementById('video-preview');
    const videoSecretMessage = document.getElementById('video-secret-message');
    const videoPassword = document.getElementById('video-password');
    const videoEncodeBtn = document.getElementById('video-encode-btn');
    const videoEncodedOutput = document.getElementById('video-encoded-output');

    const videoDecodeUpload = document.getElementById('video-decode-upload');
    const videoDecodePassword = document.getElementById('video-decode-password');
    const videoDecodeBtn = document.getElementById('video-decode-btn');
    const videoDecodedOutput = document.getElementById('video-decoded-output');

    let originalVideoFile;

    if (videoUpload) {
        videoUpload.addEventListener('change', (e) => {
            originalVideoFile = e.target.files[0];
            const reader = new FileReader();
            reader.onload = (event) => {
                videoPreview.src = event.target.result;
            }
            reader.readAsDataURL(originalVideoFile);
        });
    }

    if (videoEncodeBtn) {
        videoEncodeBtn.addEventListener('click', async () => {
            const secretMessage = videoSecretMessage.value;
            const password = videoPassword.value;

            if (!secretMessage || !password || !originalVideoFile) {
                alert('Please provide a video file, secret message, and password.');
                return;
            }

            try {
                const encryptedMessage = await encryptMessage(secretMessage, password);
                const encryptedMessageBytes = new TextEncoder().encode(encryptedMessage);
                const originalFileBytes = await originalVideoFile.arrayBuffer();

                const messageLength = encryptedMessageBytes.length;
                const messageLengthBytes = new Uint8Array(4);
                new DataView(messageLengthBytes.buffer).setUint32(0, messageLength, false);

                const newFile = new Blob([originalFileBytes, encryptedMessageBytes, messageLengthBytes]);
                const downloadUrl = URL.createObjectURL(newFile);

                videoEncodedOutput.innerHTML = `<a href="${downloadUrl}" download="encoded_${originalVideoFile.name}" class="btn">Download Encoded Video</a>`;

            } catch (error) {
                alert('Encoding failed: ' + error.message);
            }
        });
    }

    if (videoDecodeBtn) {
        videoDecodeBtn.addEventListener('click', async () => {
            const encodedFile = videoDecodeUpload.files[0];
            const password = videoDecodePassword.value;

            if (!encodedFile || !password) {
                alert('Please provide an encoded video file and a password.');
                return;
            }

            try {
                const fileBytes = await encodedFile.arrayBuffer();
                const dataView = new DataView(fileBytes);
                const messageLength = dataView.getUint32(fileBytes.byteLength - 4, false);
                const messageBytes = new Uint8Array(fileBytes, fileBytes.byteLength - 4 - messageLength, messageLength);
                const encryptedMessage = new TextDecoder().decode(messageBytes);

                const decryptedMessage = await decryptMessage(encryptedMessage, password);
                videoDecodedOutput.textContent = 'Decoded message: ' + decryptedMessage;

            } catch (error) {
                alert('Decoding failed: ' + error.message);
            }
        });
    }
});
