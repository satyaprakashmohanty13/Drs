// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAQ4sTdy1dC4IyMJFC9Yz3bVEBSEU_sbHI",
  authDomain: "messaging-website-8cee3.firebaseapp.com",
  databaseURL: "https://messaging-website-8cee3-default-rtdb.firebaseio.com",
  projectId: "messaging-website-8cee3",
  storageBucket: "messaging-website-8cee3.firebasestorage.app",
  messagingSenderId: "1017918066104",
  appId: "1:1017918066104:web:823f87c4b2c3d4929ed34d",
  measurementId: "G-Q07MV0TB0H"
};

// Initialize Firebase
const app = firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();
const provider = new firebase.auth.GoogleAuthProvider();

const getStartedBtn = document.getElementById('get-started');
const googleSigninBtn = document.getElementById('google-signin');
const signOutBtn = document.getElementById('sign-out');
const loginModal = document.getElementById('login-modal');
const closeButton = document.querySelector('.close-button');

// Show login modal
if (getStartedBtn) {
    getStartedBtn.addEventListener('click', () => {
        loginModal.style.display = 'block';
    });
}

// Close login modal
if (closeButton) {
    closeButton.addEventListener('click', () => {
        loginModal.style.display = 'none';
    });
}

window.addEventListener('click', (event) => {
    if (event.target == loginModal) {
        loginModal.style.display = 'none';
    }
});

// Google Sign-In
if (googleSigninBtn) {
    googleSigninBtn.addEventListener('click', () => {
        auth.signInWithPopup(provider)
            .then((result) => {
                // This gives you a Google Access Token. You can use it to access the Google API.
                const credential = result.credential;
                const token = credential.accessToken;
                // The signed-in user info.
                const user = result.user;
                window.location.href = 'workspace.html';
            }).catch((error) => {
                // Handle Errors here.
                const errorCode = error.code;
                const errorMessage = error.message;
                // The email of the user's account used.
                const email = error.email;
                // The firebase.auth.AuthCredential type that was used.
                const credential = error.credential;
                console.error(error);
            });
    });
}

// Sign-out
if (signOutBtn) {
    signOutBtn.addEventListener('click', () => {
        auth.signOut().then(() => {
            window.location.href = 'index.html';
        }).catch((error) => {
            console.error(error);
        });
    });
}

// Check for user session
auth.onAuthStateChanged((user) => {
    if (user) {
        // User is signed in.
        if (window.location.pathname.includes('index.html') || window.location.pathname === '/') {
            window.location.href = 'workspace.html';
        }
    } else {
        // User is signed out.
        if (window.location.pathname.includes('workspace.html')) {
            window.location.href = 'index.html';
        }
    }
});
