document.addEventListener('DOMContentLoaded', () => {
    const imageUpload = document.getElementById('image-upload');
    const imageCanvas = document.getElementById('image-canvas');
    const imageCtx = imageCanvas.getContext('2d');
    const imageSecretMessage = document.getElementById('image-secret-message');
    const imagePassword = document.getElementById('image-password');
    const imageEncodeBtn = document.getElementById('image-encode-btn');
    const imageEncodedOutput = document.getElementById('image-encoded-output');

    const imageDecodeUpload = document.getElementById('image-decode-upload');
    const imageDecodeCanvas = document.getElementById('image-decode-canvas');
    const imageDecodeCtx = imageDecodeCanvas.getContext('2d');
    const imageDecodePassword = document.getElementById('image-decode-password');
    const imageDecodeBtn = document.getElementById('image-decode-btn');
    const imageDecodedOutput = document.getElementById('image-decoded-output');

    let originalImageData;

    if (imageUpload) {
        imageUpload.addEventListener('change', (e) => {
            const reader = new FileReader();
            reader.onload = (event) => {
                const img = new Image();
                img.onload = () => {
                    imageCanvas.width = img.width;
                    imageCanvas.height = img.height;
                    imageCtx.drawImage(img, 0, 0);
                    originalImageData = imageCtx.getImageData(0, 0, img.width, img.height);
                }
                img.src = event.target.result;
            }
            reader.readAsDataURL(e.target.files[0]);
        });
    }

    if (imageDecodeUpload) {
        imageDecodeUpload.addEventListener('change', (e) => {
            const reader = new FileReader();
            reader.onload = (event) => {
                const img = new Image();
                img.onload = () => {
                    imageDecodeCanvas.width = img.width;
                    imageDecodeCanvas.height = img.height;
                    imageDecodeCtx.drawImage(img, 0, 0);
                }
                img.src = event.target.result;
            }
            reader.readAsDataURL(e.target.files[0]);
        });
    }

    if (imageEncodeBtn) {
        imageEncodeBtn.addEventListener('click', async () => {
            const secretMessage = imageSecretMessage.value;
            const password = imagePassword.value;

            if (!secretMessage || !password || !originalImageData) {
                alert('Please provide an image, secret message, and password.');
                return;
            }

            try {
                const encryptedMessage = await encryptMessage(secretMessage, password);
                const binaryMessage = toBinary(encryptedMessage);
                encodeImage(binaryMessage);
            } catch (error) {
                alert('Encoding failed: ' + error.message);
            }
        });
    }

    if (imageDecodeBtn) {
        imageDecodeBtn.addEventListener('click', async () => {
            const password = imageDecodePassword.value;
            const imageData = imageDecodeCtx.getImageData(0, 0, imageDecodeCanvas.width, imageDecodeCanvas.height);

            if (!password || !imageData) {
                alert('Please provide an image and a password.');
                return;
            }

            try {
                const encryptedMessage = decodeImage(imageData);
                const decryptedMessage = await decryptMessage(encryptedMessage, password);
                imageDecodedOutput.textContent = 'Decoded message: ' + decryptedMessage;
            } catch (error) {
                alert('Decoding failed: ' + error.message);
            }
        });
    }

    function encodeImage(binaryMessage) {
        const imageData = imageCtx.createImageData(originalImageData);
        imageData.data.set(originalImageData.data);
        const data = imageData.data;
        const msgLen = binaryMessage.length;
        let dataIndex = 0;

        // Store message length in the first 32 bits
        for (let i = 0; i < 32; i++) {
            const bit = (msgLen >> i) & 1;
            data[dataIndex] = (data[dataIndex] & 0xFE) | bit;
            dataIndex++;
        }

        // Store message
        for (let i = 0; i < msgLen; i++) {
            const bit = parseInt(binaryMessage[i]);
            data[dataIndex] = (data[dataIndex] & 0xFE) | bit;
            dataIndex++;
        }

        imageCtx.putImageData(imageData, 0, 0);
        const encodedImage = imageCanvas.toDataURL('image/png');
        imageEncodedOutput.innerHTML = `<a href="${encodedImage}" download="encoded_image.png" class="btn">Download Encoded Image</a>`;
    }

    function decodeImage(imageData) {
        const data = imageData.data;
        let msgLen = 0;
        let dataIndex = 0;

        // Read message length from the first 32 bits
        for (let i = 0; i < 32; i++) {
            msgLen |= (data[dataIndex] & 1) << i;
            dataIndex++;
        }

        let binaryMessage = '';
        for (let i = 0; i < msgLen; i++) {
            binaryMessage += data[dataIndex] & 1;
            dataIndex++;
        }

        return fromBinary(binaryMessage);
    }

    function toBinary(str) {
        return str.split('').map(char => {
            return char.charCodeAt(0).toString(2).padStart(8, '0');
        }).join('');
    }

    function fromBinary(binary) {
        const bytes = binary.match(/.{1,8}/g) || [];
        return bytes.map(byte => {
            return String.fromCharCode(parseInt(byte, 2));
        }).join('');
    }
});
