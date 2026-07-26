// =====================================
// Student Connect v2.0
// firebaseConfig.js
// Realtime Database Version
// =====================================

// Firebase Configuration
const firebaseConfig = {

    apiKey: "AIzaSyBuvSUOaQjnK84g1I9KkgV6K3FOkDwxCOc",

    authDomain: "page-a064d.firebaseapp.com",

    databaseURL: "https://page-a064d-default-rtdb.firebaseio.com",

    projectId: "page-a064d",

    storageBucket: "page-a064d.firebasestorage.app",

    messagingSenderId: "1098660136138",

    appId: "1:1098660136138:web:cd069599006753d1c76033",

    measurementId: "G-EKXT4F1ZTR"

};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);

// Authentication
const auth = firebase.auth();

// Realtime Database
const database = firebase.database();

// Google Provider
const provider = new firebase.auth.GoogleAuthProvider();

// Always show Google account selection
provider.setCustomParameters({
    prompt: "select_account"
});

// Console Message
console.log("Firebase Connected Successfully");