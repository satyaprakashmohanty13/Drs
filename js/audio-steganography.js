document.addEventListener('DOMContentLoaded', () => {
    const audioUpload = document.getElementById('audio-upload');
    const audioPreview = document.getElementById('audio-preview');
    const audioSecretMessage = document.getElementById('audio-secret-message');
    const audioPassword = document.getElementById('audio-password');
    const audioEncodeBtn = document.getElementById('audio-encode-btn');
    const audioEncodedOutput = document.getElementById('audio-encoded-output');

    const audioDecodeUpload = document.getElementById('audio-decode-upload');
    const audioDecodePassword = document.getElementById('audio-decode-password');
    const audioDecodeBtn = document.getElementById('audio-decode-btn');
    const audioDecodedOutput = document.getElementById('audio-decoded-output');

    let originalAudioFile;

    if (audioUpload) {
        audioUpload.addEventListener('change', (e) => {
            originalAudioFile = e.target.files[0];
            const reader = new FileReader();
            reader.onload = (event) => {
                audioPreview.src = event.target.result;
            }
            reader.readAsDataURL(originalAudioFile);
        });
    }

    if (audioEncodeBtn) {
        audioEncodeBtn.addEventListener('click', async () => {
            const secretMessage = audioSecretMessage.value;
            const password = audioPassword.value;

            if (!secretMessage || !password || !originalAudioFile) {
                alert('Please provide an audio file, secret message, and password.');
                return;
            }

            try {
                const encryptedMessage = await encryptMessage(secretMessage, password);
                const encryptedMessageBytes = new TextEncoder().encode(encryptedMessage);
                const originalFileBytes = await originalAudioFile.arrayBuffer();

                const messageLength = encryptedMessageBytes.length;
                const messageLengthBytes = new Uint8Array(4);
                new DataView(messageLengthBytes.buffer).setUint32(0, messageLength, false);

                const newFile = new Blob([originalFileBytes, encryptedMessageBytes, messageLengthBytes]);
                const downloadUrl = URL.createObjectURL(newFile);

                audioEncodedOutput.innerHTML = `<a href="${downloadUrl}" download="encoded_${originalAudioFile.name}" class="btn">Download Encoded Audio</a>`;

            } catch (error) {
                alert('Encoding failed: ' + error.message);
            }
        });
    }

    if (audioDecodeBtn) {
        audioDecodeBtn.addEventListener('click', async () => {
            const encodedFile = audioDecodeUpload.files[0];
            const password = audioDecodePassword.value;

            if (!encodedFile || !password) {
                alert('Please provide an encoded audio file and a password.');
                return;
            }

            try {
                const fileBytes = await encodedFile.arrayBuffer();
                const dataView = new DataView(fileBytes);
                const messageLength = dataView.getUint32(fileBytes.byteLength - 4, false);
                const messageBytes = new Uint8Array(fileBytes, fileBytes.byteLength - 4 - messageLength, messageLength);
                const encryptedMessage = new TextDecoder().decode(messageBytes);

                const decryptedMessage = await decryptMessage(encryptedMessage, password);
                audioDecodedOutput.textContent = 'Decoded message: ' + decryptedMessage;

            } catch (error) {
                alert('Decoding failed: ' + error.message);
            }
        });
    }
});
