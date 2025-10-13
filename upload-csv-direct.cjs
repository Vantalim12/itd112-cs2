// Direct CSV upload script (run after fixing Firebase auth)
const fs = require("fs");
const { initializeApp } = require("firebase/app");
const {
  getFirestore,
  collection,
  writeBatch,
  doc,
} = require("firebase/firestore");
const { getAuth, signInAnonymously } = require("firebase/auth");

const firebaseConfig = {
  apiKey: "AIzaSyBTd1YGH2LGmvSdIHLhoY9AMuSMIbZ5q6o",
  authDomain: "filipinoemigrantsdb-21c54.firebaseapp.com",
  projectId: "filipinoemigrantsdb-21c54",
  storageBucket: "filipinoemigrantsdb-21c54.firebasestorage.app",
  messagingSenderId: "96472317522",
  appId: "1:96472317522:web:938690338ad3e5d89ce98b",
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);

// CSV parsing function (same as in your app)
function parseCivilStatusData(csvText) {
  const lines = csvText.trim().split("\n");
  const data = [];

  // Start from line 3 (skip headers) and exclude last few lines (totals, source)
  for (let i = 3; i < lines.length - 4; i++) {
    const line = lines[i].trim();
    if (!line) continue;

    // Better CSV parsing that handles quoted fields with commas
    const values = [];
    let current = "";
    let inQuotes = false;

    for (let j = 0; j < line.length; j++) {
      const char = line[j];

      if (char === '"') {
        inQuotes = !inQuotes;
      } else if (char === "," && !inQuotes) {
        values.push(current.trim().replace(/[" ]/g, ""));
        current = "";
      } else {
        current += char;
      }
    }
    values.push(current.trim().replace(/[" ]/g, ""));

    if (values[0] && !isNaN(parseInt(values[0]))) {
      data.push({
        year: parseInt(values[0]),
        single: parseInt(values[1].replace(/,/g, "")) || 0,
        married: parseInt(values[2].replace(/,/g, "")) || 0,
        widower: parseInt(values[3].replace(/,/g, "")) || 0,
        separated: parseInt(values[4].replace(/,/g, "")) || 0,
        divorced: parseInt(values[5].replace(/,/g, "")) || 0,
        notReported: parseInt(values[6].replace(/,/g, "")) || 0,
      });
    }
  }

  return data;
}

async function uploadCSVData() {
  console.log("📤 Uploading CSV data directly to Firebase...");

  try {
    // Sign in anonymously
    console.log("   🔐 Authenticating...");
    await signInAnonymously(auth);
    console.log("   ✅ Authenticated successfully");

    // Read and parse CSV
    console.log("   📖 Reading CSV file...");
    const csvContent = fs.readFileSync(
      "Emigrant-1988-2020-CivilStatus.csv",
      "utf8"
    );
    const data = parseCivilStatusData(csvContent);
    console.log(`   ✅ Parsed ${data.length} records`);

    // Upload to Firebase
    console.log("   📤 Uploading to Firebase...");
    const batch = writeBatch(db);
    const collectionRef = collection(db, "emigrants");

    data.forEach((record) => {
      const docRef = doc(collectionRef);
      batch.set(docRef, record);
    });

    await batch.commit();
    console.log(`   ✅ Successfully uploaded ${data.length} records!`);

    // Show sample data
    console.log("\n   📊 Sample uploaded data:");
    data.slice(0, 3).forEach((record, index) => {
      console.log(
        `   ${index + 1}. ${record.year}: Single=${record.single}, Married=${
          record.married
        }, Widower=${record.widower}`
      );
    });

    console.log("\n🎉 Upload complete! Refresh your app to see the data.");
  } catch (error) {
    console.error("❌ Error:", error.message);

    if (error.code === "auth/admin-restricted-operation") {
      console.log(
        "\n🎯 SOLUTION: Enable anonymous authentication in Firebase Console"
      );
      console.log(
        "   1. Go to Firebase Console → Authentication → Sign-in method"
      );
      console.log('   2. Enable "Anonymous" provider');
      console.log("   3. Run this script again");
    } else if (error.code === "permission-denied") {
      console.log("\n🎯 SOLUTION: Update Firestore security rules");
      console.log("   1. Go to Firebase Console → Firestore → Rules");
      console.log(
        "   2. Allow authenticated users: allow read, write: if request.auth != null;"
      );
    }
  }
}

uploadCSVData()
  .then(() => {
    process.exit(0);
  })
  .catch((error) => {
    console.error("❌ Upload failed:", error);
    process.exit(1);
  });

