// Debug script to check what's actually in your Firebase database
// Run this with: node debug-firebase.cjs

const { initializeApp } = require("firebase/app");
const { getFirestore, collection, getDocs } = require("firebase/firestore");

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

async function debugDatabase() {
  console.log("🔍 Checking Firebase Database...\n");

  try {
    // Check emigrants collection
    console.log('📊 Checking "emigrants" collection:');
    const emigrantsRef = collection(db, "emigrants");
    const emigrantsSnapshot = await getDocs(emigrantsRef);

    console.log(`   Total documents: ${emigrantsSnapshot.docs.length}`);

    if (emigrantsSnapshot.docs.length > 0) {
      console.log("\n   First 5 records:");
      emigrantsSnapshot.docs.slice(0, 5).forEach((doc, index) => {
        const data = doc.data();
        console.log(
          `   ${index + 1}. Year: ${data.year}, Single: ${
            data.single
          }, Married: ${data.married}, Widower: ${data.widower}`
        );
      });

      if (emigrantsSnapshot.docs.length > 5) {
        console.log(
          `   ... and ${emigrantsSnapshot.docs.length - 5} more records`
        );
      }
    } else {
      console.log("   ❌ No documents found in emigrants collection");
    }

    // Check civilStatus collection
    console.log('\n📊 Checking "civilStatus" collection:');
    const civilStatusRef = collection(db, "civilStatus");
    const civilStatusSnapshot = await getDocs(civilStatusRef);

    console.log(`   Total documents: ${civilStatusSnapshot.docs.length}`);

    if (civilStatusSnapshot.docs.length > 0) {
      console.log("\n   First 5 records:");
      civilStatusSnapshot.docs.slice(0, 5).forEach((doc, index) => {
        const data = doc.data();
        console.log(
          `   ${index + 1}. Year: ${data.year}, Single: ${
            data.single
          }, Married: ${data.married}, Widower: ${data.widower}`
        );
      });

      if (civilStatusSnapshot.docs.length > 5) {
        console.log(
          `   ... and ${civilStatusSnapshot.docs.length - 5} more records`
        );
      }
    } else {
      console.log("   ❌ No documents found in civilStatus collection");
    }

    // Check other collections
    const collections = ["sexData", "countryData", "ageData"];
    for (const collectionName of collections) {
      console.log(`\n📊 Checking "${collectionName}" collection:`);
      const ref = collection(db, collectionName);
      const snapshot = await getDocs(ref);
      console.log(`   Total documents: ${snapshot.docs.length}`);
    }

    console.log("\n🎯 Analysis:");
    if (
      emigrantsSnapshot.docs.length === 0 &&
      civilStatusSnapshot.docs.length > 0
    ) {
      console.log(
        "   ❌ PROBLEM FOUND: Data is in civilStatus collection but app reads from emigrants!"
      );
      console.log(
        '   💡 SOLUTION: Use "Migrate civilStatus → emigrants" button in your app'
      );
    } else if (emigrantsSnapshot.docs.length > 0) {
      const zeroRecords = emigrantsSnapshot.docs.filter((doc) => {
        const data = doc.data();
        return data.year === 0 && data.single === 0 && data.married === 0;
      });

      if (zeroRecords.length > 0) {
        console.log(
          `   ❌ PROBLEM FOUND: ${zeroRecords.length} zero-value records in emigrants collection`
        );
        console.log(
          '   💡 SOLUTION: Use "Delete Zero Records" button in your app'
        );
      } else {
        console.log("   ✅ Data looks good in emigrants collection");
      }
    } else {
      console.log("   ❌ PROBLEM FOUND: No data in any collection");
      console.log(
        "   💡 SOLUTION: Upload your CSV file using the Real Data Uploader"
      );
    }
  } catch (error) {
    console.error("❌ Error checking database:", error.message);
  }
}

debugDatabase()
  .then(() => {
    console.log("\n✅ Debug complete!");
    process.exit(0);
  })
  .catch((error) => {
    console.error("❌ Debug failed:", error);
    process.exit(1);
  });

