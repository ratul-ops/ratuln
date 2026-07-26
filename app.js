// ======================================
// Student Connect v2.0
// app.js (Part-1)
// Authentication & Navigation
// ======================================

// ---------- Elements ----------

const loginBtn = document.getElementById("loginBtn");
const logoutBtn = document.getElementById("logoutBtn");
const settingsBtn = document.getElementById("settingsBtn");
const saveProfileBtn = document.getElementById("saveProfile");
const updateBtn = document.getElementById("updateBtn");
const searchBtn = document.getElementById("searchBtn");
const backHomeBtn = document.getElementById("backHome");

// ---------- Google Login ----------

loginBtn.addEventListener("click", async () => {

    try {

        await auth.signInWithPopup(provider);

    } catch (error) {

        console.error(error);
        alert(error.message);

    }

});

// ---------- Logout ----------

logoutBtn.addEventListener("click", async () => {

    try {

        await auth.signOut();

    } catch (error) {

        console.error(error);

    }

});

// ---------- Auth State ----------

auth.onAuthStateChanged(async (user) => {

    if (!user) {

        showLogin();
        return;

    }

    try {

        const snapshot = await database
            .ref("users/" + user.uid)
            .once("value");

        if (snapshot.exists()) {

            showHome();

            loadMyProfile();
            loadFeed();

        } else {

            showProfileForm();

            document.getElementById("email").value = user.email;

        }

    } catch (error) {

        console.error(error);
        alert(error.message);

    }

});

// ---------- Back Home ----------

if (backHomeBtn) {

    backHomeBtn.addEventListener("click", () => {

        showHome();

        loadMyProfile();
        loadFeed();

    });

}

// ---------- Hide All Pages ----------

function hideAll() {

    document.querySelectorAll(".page").forEach(page => {

        page.classList.add("hide");

    });

}

// ---------- Show Login ----------

function showLogin() {

    hideAll();

    document
        .getElementById("loginPage")
        .classList
        .remove("hide");

}

// ---------- Show Profile ----------

function showProfileForm() {

    hideAll();

    document
        .getElementById("profilePage")
        .classList
        .remove("hide");

}

// ---------- Show Home ----------

function showHome() {

    hideAll();

    document
        .getElementById("homePage")
        .classList
        .remove("hide");

}

// ---------- Show Settings ----------

function showSettings() {

    hideAll();

    document
        .getElementById("settingsPage")
        .classList
        .remove("hide");

}

console.log("App.js Part-1 Loaded");
// ======================================
// Student Connect v2.0
// app.js (Part-2)
// Profile & Feed (Realtime Database)
// ======================================

// ---------- Save Profile ----------

saveProfileBtn.addEventListener("click", async () => {

    const user = auth.currentUser;

    if (!user) return;

    const profile = {

        uid: user.uid,
        name: document.getElementById("name").value.trim(),
        email: user.email,
        university: document.getElementById("university").value.trim(),
        department: document.getElementById("department").value.trim(),
        batch: document.getElementById("batch").value.trim(),
        session: document.getElementById("session").value.trim(),
        location: document.getElementById("location").value.trim(),
        interests: document.getElementById("interests").value.trim(),
        about: document.getElementById("about").value.trim(),
        createdAt: Date.now()

    };

    try {

        await database
            .ref("users/" + user.uid)
            .set(profile);

        alert("Profile Created Successfully");

        showHome();

        loadMyProfile();

        loadFeed();

    } catch (error) {

        console.error(error);

        alert(error.message);

    }

});

// ---------- Load My Profile ----------

async function loadMyProfile() {

    const user = auth.currentUser;

    if (!user) return;

    try {

        const snapshot = await database
            .ref("users/" + user.uid)
            .once("value");

        if (!snapshot.exists()) return;

        const data = snapshot.val();

        document.getElementById("myName").innerText =
            data.name || "";

        document.getElementById("myUniversity").innerText =
            data.university || "";

        document.getElementById("myDepartment").innerText =
            data.department || "";

        document.getElementById("myBatch").innerText =
            "Batch : " + (data.batch || "");

        document.getElementById("mySession").innerText =
            "Session : " + (data.session || "");

        document.getElementById("myLocation").innerText =
            "📍 " + (data.location || "");

    } catch (error) {

        console.error(error);

    }

}

// ---------- Student Feed ----------

async function loadFeed() {

    const feed = document.getElementById("feed");

    feed.innerHTML = "";

    try {

        const snapshot = await database
            .ref("users")
            .once("value");

        if (!snapshot.exists()) {

            feed.innerHTML =
                "<p>No Students Found.</p>";

            return;

        }

        snapshot.forEach(child => {

            const data = child.val();

            feed.innerHTML += `listenUserStatus(
    data.uid,
    "status_" + data.uid
);

            <div class="feedCard">

                <h3>${data.name || ""}</h3>

                <p>📧 ${data.email || ""}</p>

                <p>🏫 ${data.university || ""}</p>

                <p>📘 ${data.department || ""}</p>

                <p>🎓 Batch : ${data.batch || ""}</p>

                <p>📅 Session : ${data.session || ""}</p>

                <p>📍 ${data.location || ""}</p>
                <p id="status_${data.uid}">Loading...</p>
                <button
class="addFriendBtn"
onclick="sendFriendRequest('${data.uid}')">

Add Friend

</button>

                <small>
                    ${data.interests || ""}
                </small>

            </div>

            `;

        });

    } catch (error) {

        console.error(error);

    }

}

console.log("App.js Part-2 Loaded");
// ======================================
// Student Connect v2.0
// app.js (Part-3)
// Search + Settings + Update Profile
// ======================================

// ---------- Search Student ----------

searchBtn.addEventListener("click", searchStudent);

async function searchStudent() {

    const keyword = document
        .getElementById("searchInput")
        .value
        .toLowerCase()
        .trim();

    const result = document.getElementById("searchResult");

    result.innerHTML = "";

    if (keyword === "") {

        loadFeed();
        return;

    }

    try {

        const snapshot = await database
            .ref("users")
            .once("value");

        if (!snapshot.exists()) {

            result.innerHTML = "<p>No Student Found.</p>";
            return;

        }

        let found = false;

        snapshot.forEach(child => {

            const data = child.val();

            const name =
                (data.name || "").toLowerCase();

            const university =
                (data.university || "").toLowerCase();

            const department =
                (data.department || "").toLowerCase();

            if (
                name.includes(keyword) ||
                university.includes(keyword) ||
                department.includes(keyword)
            ) {

                found = true;

                result.innerHTML += `

                <div class="feedCard">

                    <h3>${data.name}</h3>

                    <p>🏫 ${data.university}</p>

                    <p>📘 ${data.department}</p>

                    <p>📍 ${data.location}</p>

                </div>

                `;

            }

        });

        if (!found) {

            result.innerHTML =
                "<p>No Student Found.</p>";

        }

    } catch (error) {

        console.error(error);

    }

}

// ---------- Open Settings ----------

settingsBtn.addEventListener("click", async () => {

    const user = auth.currentUser;

    if (!user) return;

    try {

        const snapshot = await database
            .ref("users/" + user.uid)
            .once("value");

        if (!snapshot.exists()) return;

        const data = snapshot.val();

        showSettings();

        document.getElementById("updateName").value =
            data.name || "";

        document.getElementById("updateUniversity").value =
            data.university || "";

        document.getElementById("updateDepartment").value =
            data.department || "";

        document.getElementById("updateBatch").value =
            data.batch || "";

        document.getElementById("updateSession").value =
            data.session || "";

        document.getElementById("updateLocation").value =
            data.location || "";

        document.getElementById("updateInterests").value =
            data.interests || "";

        document.getElementById("updateAbout").value =
            data.about || "";

    } catch (error) {

        console.error(error);

    }

});

// ---------- Update Profile ----------

updateBtn.addEventListener("click", async () => {

    const user = auth.currentUser;

    if (!user) return;

    try {

        await database
            .ref("users/" + user.uid)
            .update({

                name: document.getElementById("updateName").value.trim(),

                university: document.getElementById("updateUniversity").value.trim(),

                department: document.getElementById("updateDepartment").value.trim(),

                batch: document.getElementById("updateBatch").value.trim(),

                session: document.getElementById("updateSession").value.trim(),

                location: document.getElementById("updateLocation").value.trim(),

                interests: document.getElementById("updateInterests").value.trim(),

                about: document.getElementById("updateAbout").value.trim()

            });

        alert("Profile Updated Successfully");

        showHome();

        loadMyProfile();

        loadFeed();

    } catch (error) {

        console.error(error);

        alert(error.message);

    }

});

// ---------- Search on Enter ----------

document
.getElementById("searchInput")
.addEventListener("keypress", function(e){

    if(e.key === "Enter"){

        searchStudent();

    }

});

// ---------- App Loaded ----------

console.log("Student Connect v2.0 Ready");
// ======================================
// Student Connect v2.0
// Online / Offline Status
// ======================================

// ---------- Update My Status ----------

auth.onAuthStateChanged((user) => {

    if (!user) return;

    const statusRef = database.ref("status/" + user.uid);

    const connectedRef = database.ref(".info/connected");

    connectedRef.on("value", (snapshot) => {

        if (snapshot.val() === false) return;

        statusRef.onDisconnect().set({

            online: false,
            lastSeen: firebase.database.ServerValue.TIMESTAMP

        });

        statusRef.set({

            online: true,
            lastSeen: firebase.database.ServerValue.TIMESTAMP

        });

    });

});

// ---------- Listen User Status ----------

function listenUserStatus(uid, elementId){

    database
        .ref("status/" + uid)
        .on("value", (snapshot)=>{

            const el = document.getElementById(elementId);

            if(!el) return;

            if(!snapshot.exists()){

                el.innerHTML =
                "<span class='offline'>⚪ Offline</span>";

                return;

            }

            const data = snapshot.val();

            if(data.online){

                el.innerHTML =
                "<span class='online'>🟢 Online</span>";

            }else{

                const date =
                new Date(data.lastSeen);

                el.innerHTML =
                "<span class='offline'>⚪ Last Seen : "
                + date.toLocaleString() +
                "</span>";

            }

        });

}
// ======================================
// Friend Request System
// Part 2B-2
// ======================================

// ---------- Send Friend Request ----------

async function sendFriendRequest(receiverUid){

    const user = auth.currentUser;

    if(!user) return;

    if(user.uid === receiverUid){

        alert("You can't send a request to yourself.");
        return;

    }

    try{

        await database
        .ref("friendRequests/" + receiverUid + "/" + user.uid)
        .set({

            senderUid: user.uid,
            status: "pending",
            timestamp: firebase.database.ServerValue.TIMESTAMP

        });

        alert("Friend Request Sent");

    }catch(error){

        console.error(error);
        alert(error.message);

    }

}
async function loadFriendRequests(){

    const user = auth.currentUser;

    if(!user) return;

    const container =
    document.getElementById("friendRequests");

    container.innerHTML = "";

    const snapshot = await database
    .ref("friendRequests/" + user.uid)
    .once("value");

    if(!snapshot.exists()){

        container.innerHTML = "No Requests";

        return;

    }

    snapshot.forEach(async(child)=>{

        const request = child.val();

        const senderUid = request.senderUid;

        const sender = await database
        .ref("users/" + senderUid)
        .once("value");

        if(!sender.exists()) return;

        const senderData = sender.val();

        container.innerHTML += `

        <div class="feedCard">

            <h4>${senderData.name}</h4>

            <button onclick="acceptFriendRequest('${senderUid}')">

            Accept

            </button>

            <button onclick="rejectFriendRequest('${senderUid}')">

            Reject

            </button>

        </div>

        `;

    });

}
async function acceptFriendRequest(senderUid){

    const myUid = auth.currentUser.uid;

    await database
    .ref("friends/" + myUid + "/" + senderUid)
    .set(true);

    await database
    .ref("friends/" + senderUid + "/" + myUid)
    .set(true);

    await database
    .ref("friendRequests/" + myUid + "/" + senderUid)
    .remove();

    alert("Friend Added");

    loadFriendRequests();

}
async function rejectFriendRequest(senderUid){

    const myUid = auth.currentUser.uid;

    await database
    .ref("friendRequests/" + myUid + "/" + senderUid)
    .remove();

    loadFriendRequests();

}