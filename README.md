# 🌾 FoodBridge – Automated Food Redistribution Network

A multi-role web application to connect food donors, NGOs, and volunteers in real time.

---

## 📁 Project Structure

```
foodbridge/
├── index.html              ← Login / Register page
├── database.rules.json     ← Firebase security rules
├── css/
│   └── style.css           ← All styles
├── js/
│   ├── firebase-config.js  ← ⚠️ YOU MUST FILL THIS IN
│   └── utils.js            ← Shared utilities
└── pages/
    ├── donor.html          ← Donor dashboard
    ├── ngo.html            ← NGO dashboard
    └── volunteer.html      ← Volunteer dashboard
```

---

## 🚀 Setup Instructions

### Step 1: Create a Firebase Project

1. Go to [https://console.firebase.google.com/](https://console.firebase.google.com/)
2. Click **"Add project"** → Name it `FoodBridge`
3. Disable Google Analytics (optional) → **Create project**

---

### Step 2: Enable Authentication

1. In your Firebase project, click **Authentication** (left sidebar)
2. Click **"Get started"**
3. Click **Email/Password** → Enable it → **Save**

---

### Step 3: Create Realtime Database

1. Click **Realtime Database** (left sidebar)
2. Click **"Create database"**
3. Choose your region → Select **"Start in test mode"** → **Enable**
4. Copy the **database URL** (looks like: `https://your-project-default-rtdb.firebaseio.com`)

---

### Step 4: Set Database Security Rules

1. In Realtime Database, click the **"Rules"** tab
2. Replace the content with the contents of `database.rules.json`:
```json
{
  "rules": {
    "users": {
      "$uid": {
        ".read": "auth != null",
        ".write": "auth != null && auth.uid == $uid"
      }
    },
    "donations": {
      ".read": "auth != null",
      "$donationId": {
        ".write": "auth != null"
      }
    }
  }
}
```
3. Click **Publish**

---

### Step 5: Get Your Firebase Config

1. Go to **Project Settings** (gear icon ⚙️ at top left)
2. Scroll down to **"Your apps"**
3. Click **"Add app"** → Choose **Web (</> icon)**
4. Register your app (name it `FoodBridge Web`) → **Register app**
5. Copy the config object that looks like:

```javascript
const firebaseConfig = {
  apiKey: "AIza...",
  authDomain: "your-project.firebaseapp.com",
  databaseURL: "https://your-project-default-rtdb.firebaseio.com",
  projectId: "your-project",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abc123"
};
```

---

### Step 6: Update `js/firebase-config.js`

Open `js/firebase-config.js` and replace the placeholder values:

```javascript
const firebaseConfig = {
  apiKey: "YOUR_ACTUAL_API_KEY",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  databaseURL: "https://YOUR_PROJECT_ID-default-rtdb.firebaseio.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
};
```

---

### Step 7: Run the App

**Option A – Using VS Code Live Server (Recommended)**
1. Install [Visual Studio Code](https://code.visualstudio.com/)
2. Install the **Live Server** extension (by Ritwick Dey)
3. Right-click `index.html` → **"Open with Live Server"**
4. Your browser opens at `http://127.0.0.1:5500`

**Option B – Using Python**
```bash
cd foodbridge
python -m http.server 8080
```
Open: `http://localhost:8080`

**Option C – Using Node.js**
```bash
npm install -g serve
cd foodbridge
serve .
```
Open the URL shown in terminal.

---

## 🎭 User Roles & Testing

### Create test accounts in this order:

1. **Register as NGO** → manage donations
2. **Register as Volunteer** → deliver food  
3. **Register as Donor** → submit food

### Test the full flow:
1. Login as **Donor** → Submit a food donation
2. Login as **NGO** → Accept the donation → Assign a volunteer
3. Login as **Volunteer** → Start delivery (enables live location) → Mark as delivered
4. Login as **Donor** → Go to Track Delivery → See live map update

---

## 🗺️ Map Features

- **Donor page**: Click the map or press "Detect" to set pickup location
- **Track page**: Real-time volunteer location on map
- **NGO Monitor**: All active deliveries shown on one map
- **Volunteer Map**: Navigate to pickup location

Maps use **Leaflet.js** with **OpenStreetMap** tiles (no API key needed!)

---

## ⚡ Features Summary

| Feature | Donor | NGO | Volunteer |
|---------|-------|-----|-----------|
| Submit donation | ✅ | | |
| View own donations | ✅ | | |
| Track delivery on map | ✅ | | |
| View pending donations | | ✅ | |
| Accept donations | | ✅ | |
| Assign volunteers | | ✅ | |
| Monitor all deliveries | | ✅ | |
| View assigned deliveries | | | ✅ |
| Start/complete delivery | | | ✅ |
| Share live location | | | ✅ |

---

## 🛠️ Tech Stack

- **HTML, CSS, JavaScript** (Vanilla)
- **Firebase Authentication** – Login/Register
- **Firebase Realtime Database** – Data & live sync
- **Leaflet.js + OpenStreetMap** – Maps (free, no API key)
- **Geolocation API** – Capture/track location
- **Google Fonts** – Fraunces + DM Sans

---

## 🐛 Troubleshooting

**"Permission denied" errors**
→ Check your Firebase Database Rules are published correctly.

**Map doesn't load**
→ Make sure you're running via a local server (not just opening the HTML file directly).

**Location not detecting**
→ Browser requires HTTPS or localhost for geolocation. Use Live Server.

**Login fails**
→ Double-check your `firebase-config.js` values match your Firebase project.
"# foodbridge" 
