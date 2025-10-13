// Test Firebase authentication and permissions
const { initializeApp } = require("firebase/app");
const { getFirestore, collection, getDocs } = require("firebase/firestore");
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

async function testWithAuth() {
  console.log("🔐 Testing Firebase with anonymous authentication...");

  try {
    // Sign in anonymously
    console.log("   Signing in anonymously...");
    const userCredential = await signInAnonymously(auth);
    console.log("   ✅ Signed in successfully");

    // Now try to read data
    console.log("   Reading emigrants collection...");
    const emigrantsRef = collection(db, "emigrants");
    const snapshot = await getDocs(emigrantsRef);

    console.log(`   ✅ Success! Found ${snapshot.docs.length} documents`);

    if (snapshot.docs.length > 0) {
      console.log("\n   First 3 records:");
      snapshot.docs.slice(0, 3).forEach((doc, index) => {
        const data = doc.data();
        console.log(
          `   ${index + 1}. Year: ${data.year}, Single: ${
            data.single
          }, Married: ${data.married}`
        );
      });
    }
  } catch (error) {
    console.error("   ❌ Error:", error.message);

    if (error.code === "permission-denied") {
      console.log(
        "\n🎯 DIAGNOSIS: Firebase security rules are blocking access"
      );
      console.log(
        "💡 SOLUTION: Update Firebase security rules to allow authenticated users"
      );
    }
  }
}

testWithAuth()
  .then(() => {
    console.log("\n✅ Test complete!");
    process.exit(0);
  })
  .catch((error) => {
    console.error("❌ Test failed:", error);
    process.exit(1);
  });

