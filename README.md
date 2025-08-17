# Universal Steganography Website

This is a client-side only website that allows users to encode and decode secret messages inside text, images, audio, and video files. It uses pure HTML, CSS, and vanilla JavaScript, with Firebase for authentication.

## Features

-   **Text Steganography:** Hide messages in text using zero-width characters.
-   **Image Steganography:** Hide messages in images using LSB (Least Significant Bit) steganography.
-   **Audio Steganography:** Hide messages by appending them to audio files.
-   **Video Steganography:** Hide messages by appending them to video files.
-   **Client-Side Only:** All operations are performed in the browser. No data is ever sent to a server.
-   **AES-256-GCM Encryption:** All messages are encrypted with a password before being hidden.
-   **Firebase Authentication:** Users can sign in with their Google account.

## How to Run

1.  **Clone the repository:**
    ```
    git clone https://github.com/your-username/universal-steganography.git
    ```
2.  **Set up Firebase:**
    -   Go to the [Firebase Console](https://console.firebase.google.com/) and create a new project.
    -   In your project, go to **Authentication** and enable the **Google** sign-in provider.
    -   Go to your project settings and get your Firebase configuration object.
    -   Open the `js/firebase-auth.js` file and replace the `firebaseConfig` object with your own.
3.  **Open `index.html` in your browser.**
    -   You can open the file directly in your browser, or use a simple HTTP server like `python -m http.server`.

## Limitations

-   **Audio and Video Steganography:** The audio and video steganography methods are very basic. They simply append the message to the end of the file. This will increase the file size and may be detectable. More advanced techniques would require a server-side component or a more complex client-side library.
-   **Large Files:** Encoding and decoding large files can be slow and memory-intensive, as all operations are performed in the browser.
-   **File Formats:** While the tool supports common file formats, it has not been tested with all possible variations and codecs. There may be compatibility issues with some files.

## Author

This project was created by "Deep With Darby".
