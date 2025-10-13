// Fix script to clean up your Firebase database
// Run this with: node fix-database.cjs

const { initializeApp } = require("firebase/app");
const {
  getFirestore,
  collection,
  getDocs,
  writeBatch,
  doc,
} = require("firebase/firestore");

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

async function deleteAllFromCollection(collectionName) {
  console.log(
    `🗑️  Deleting all documents from ${collectionName} collection...`
  );

  const collectionRef = collection(db, collectionName);
  const snapshot = await getDocs(collectionRef);

  if (snapshot.empty) {
    console.log(`   No documents found in ${collectionName}`);
    return 0;
  }

  const batch = writeBatch(db);
  let count = 0;

  snapshot.docs.forEach((document) => {
    batch.delete(doc(db, collectionName, document.id));
    count++;
  });

  await batch.commit();
  console.log(`   ✅ Deleted ${count} documents from ${collectionName}`);
  return count;
}

async function deleteZeroRecords() {
  console.log("🗑️  Deleting zero-value records from emigrants collection...");

  const collectionRef = collection(db, "emigrants");
  const snapshot = await getDocs(collectionRef);

  if (snapshot.empty) {
    console.log("   No documents found in emigrants collection");
    return 0;
  }

  const batch = writeBatch(db);
  let count = 0;

  snapshot.docs.forEach((document) => {
    const data = document.data();
    // Check if all values are zero
    if (
      data.year === 0 &&
      data.single === 0 &&
      data.married === 0 &&
      data.widower === 0 &&
      data.separated === 0 &&
      data.divorced === 0 &&
      data.notReported === 0
    ) {
      batch.delete(doc(db, "emigrants", document.id));
      count++;
    }
  });

  if (count > 0) {
    await batch.commit();
    console.log(`   ✅ Deleted ${count} zero-value records`);
  } else {
    console.log("   No zero-value records found");
  }

  return count;
}

async function migrateCivilStatusToEmigrants() {
  console.log("📦 Migrating data from civilStatus to emigrants collection...");

  const civilStatusRef = collection(db, "civilStatus");
  const snapshot = await getDocs(civilStatusRef);

  if (snapshot.empty) {
    console.log("   No documents found in civilStatus collection");
    return 0;
  }

  const batch = writeBatch(db);
  const emigrantsRef = collection(db, "emigrants");
  let count = 0;

  snapshot.docs.forEach((document) => {
    const data = document.data();
    const newDocRef = doc(emigrantsRef);
    batch.set(newDocRef, data);
    count++;
  });

  await batch.commit();
  console.log(`   ✅ Migrated ${count} records from civilStatus to emigrants`);
  return count;
}

async function main() {
  console.log("🔧 Firebase Database Fix Tool\n");
  console.log("Choose an option:");
  console.log("1. Delete ALL emigrants data (clean slate)");
  console.log("2. Delete only zero-value records");
  console.log("3. Migrate civilStatus → emigrants");
  console.log("4. Delete ALL data from ALL collections");
  console.log("5. Exit");

  // For automation, let's do option 1 (clean slate)
  const choice = "1";

  try {
    switch (choice) {
      case "1":
        await deleteAllFromCollection("emigrants");
        break;
      case "2":
        await deleteZeroRecords();
        break;
      case "3":
        await migrateCivilStatusToEmigrants();
        break;
      case "4":
        await deleteAllFromCollection("emigrants");
        await deleteAllFromCollection("civilStatus");
        await deleteAllFromCollection("sexData");
        await deleteAllFromCollection("countryData");
        await deleteAllFromCollection("ageData");
        break;
      case "5":
        console.log("Goodbye!");
        break;
      default:
        console.log("Invalid choice");
    }

    console.log("\n✅ Operation completed!");
    console.log(
      "💡 Next step: Upload your CSV file using the Real Data Uploader in your app"
    );
  } catch (error) {
    console.error("❌ Error:", error.message);
  }
}

main()
  .then(() => {
    process.exit(0);
  })
  .catch((error) => {
    console.error("❌ Fix failed:", error);
    process.exit(1);
  });

