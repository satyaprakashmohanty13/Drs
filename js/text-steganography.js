document.addEventListener('DOMContentLoaded', () => {
    const textEncodeBtn = document.getElementById('text-encode-btn');
    const textDecodeBtn = document.getElementById('text-decode-btn');
    const textSecretMessage = document.getElementById('text-secret-message');
    const textPassword = document.getElementById('text-password');
    const textEncodedOutput = document.getElementById('text-encoded-output');
    const textEncodedInput = document.getElementById('text-encoded-input');
    const textDecodePassword = document.getElementById('text-decode-password');
    const textDecodedOutput = document.getElementById('text-decoded-output');

    if (textEncodeBtn) {
        textEncodeBtn.addEventListener('click', async () => {
            const secretMessage = textSecretMessage.value;
            const password = textPassword.value;
            const coverText = "This is a cover text. You can replace this with a larger text for better results. The more text you have, the more data you can hide. This is a simple example of text steganography using zero-width characters to hide the secret message. The message is first encrypted using AES-256-GCM and then hidden in the text.";

            if (!secretMessage || !password) {
                alert('Please enter a secret message and a password.');
                return;
            }

            try {
                const encryptedMessage = await encryptMessage(secretMessage, password);
                const encodedText = encode(coverText, encryptedMessage);
                textEncodedOutput.innerHTML = `<textarea readonly>${encodedText}</textarea><button id="copy-text-btn" class="btn">Copy</button>`;

                document.getElementById('copy-text-btn').addEventListener('click', () => {
                    navigator.clipboard.writeText(encodedText);
                    alert('Encoded text copied to clipboard!');
                });

            } catch (error) {
                alert('Encoding failed: ' + error.message);
            }
        });
    }

    if (textDecodeBtn) {
        textDecodeBtn.addEventListener('click', async () => {
            const encodedText = textEncodedInput.value;
            const password = textDecodePassword.value;

            if (!encodedText || !password) {
                alert('Please enter the encoded text and a password.');
                return;
            }

            try {
                const encryptedMessage = decode(encodedText);
                const decryptedMessage = await decryptMessage(encryptedMessage, password);
                textDecodedOutput.textContent = 'Decoded message: ' + decryptedMessage;
            } catch (error) {
                alert('Decoding failed: ' + error.message);
            }
        });
    }

    function encode(coverText, secretMessage) {
        const binaryMessage = toBinary(secretMessage);
        let encodedText = '';
        let messageIndex = 0;

        for (let i = 0; i < coverText.length; i++) {
            encodedText += coverText[i];
            if (messageIndex < binaryMessage.length) {
                encodedText += binaryMessage[messageIndex] === '0' ? '\u200B' : '\u200C';
                messageIndex++;
            }
        }
        // Append any remaining bits
        while (messageIndex < binaryMessage.length) {
            encodedText += binaryMessage[messageIndex] === '0' ? '\u200B' : '\u200C';
            messageIndex++;
        }
        return encodedText;
    }

    function decode(encodedText) {
        let binaryMessage = '';
        for (let i = 0; i < encodedText.length; i++) {
            const charCode = encodedText.charCodeAt(i);
            if (charCode === 8203) { // Zero-width space
                binaryMessage += '0';
            } else if (charCode === 8204) { // Zero-width non-joiner
                binaryMessage += '1';
            }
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
