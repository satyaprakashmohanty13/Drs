async function encryptMessage(message, password) {
    const salt = window.crypto.getRandomValues(new Uint8Array(16));
    const iv = window.crypto.getRandomValues(new Uint8Array(12));
    const key = await getKey(password, salt);
    const encodedMessage = new TextEncoder().encode(message);

    const encryptedContent = await window.crypto.subtle.encrypt(
        { name: 'AES-GCM', iv: iv },
        key,
        encodedMessage
    );

    const encryptedBytes = new Uint8Array(salt.length + iv.length + encryptedContent.byteLength);
    encryptedBytes.set(salt, 0);
    encryptedBytes.set(iv, salt.length);
    encryptedBytes.set(new Uint8Array(encryptedContent), salt.length + iv.length);

    return btoa(String.fromCharCode.apply(null, encryptedBytes));
}

async function decryptMessage(encryptedMessage, password) {
    const encryptedBytes = new Uint8Array(atob(encryptedMessage).split('').map(c => c.charCodeAt(0)));
    const salt = encryptedBytes.slice(0, 16);
    const iv = encryptedBytes.slice(16, 28);
    const data = encryptedBytes.slice(28);
    const key = await getKey(password, salt);

    try {
        const decryptedContent = await window.crypto.subtle.decrypt(
            { name: 'AES-GCM', iv: iv },
            key,
            data
        );
        return new TextDecoder().decode(decryptedContent);
    } catch (error) {
        throw new Error('Decryption failed. Invalid password?');
    }
}

async function getKey(password, salt) {
    const passwordBuffer = new TextEncoder().encode(password);
    const importedKey = await window.crypto.subtle.importKey(
        'raw',
        passwordBuffer,
        { name: 'PBKDF2' },
        false,
        ['deriveKey']
    );

    return await window.crypto.subtle.deriveKey(
        {
            name: 'PBKDF2',
            salt: salt,
            iterations: 100000,
            hash: 'SHA-256'
        },
        importedKey,
        { name: 'AES-GCM', length: 256 },
        true,
        ['encrypt', 'decrypt']
    );
}
