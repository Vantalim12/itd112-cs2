import { db } from "../firebase";
import { collection, getDocs, writeBatch, doc } from "firebase/firestore";

/**
 * Delete all documents from a collection
 */
export const deleteAllFromCollection = async (collectionName) => {
  const collectionRef = collection(db, collectionName);
  const snapshot = await getDocs(collectionRef);

  if (snapshot.empty) {
    console.log(`No documents found in ${collectionName}`);
    return 0;
  }

  const batch = writeBatch(db);
  let count = 0;

  snapshot.docs.forEach((document) => {
    batch.delete(doc(db, collectionName, document.id));
    count++;
  });

  await batch.commit();
  console.log(`Deleted ${count} documents from ${collectionName}`);
  return count;
};

/**
 * Delete all zero-value records from emigrants collection
 */
export const deleteZeroRecords = async () => {
  const collectionRef = collection(db, "emigrants");
  const snapshot = await getDocs(collectionRef);

  if (snapshot.empty) {
    console.log("No documents found in emigrants collection");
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
    console.log(
      `Deleted ${count} zero-value records from emigrants collection`
    );
  } else {
    console.log("No zero-value records found");
  }

  return count;
};

/**
 * Copy data from civilStatus collection to emigrants collection
 */
export const migrateCivilStatusToEmigrants = async () => {
  const civilStatusRef = collection(db, "civilStatus");
  const snapshot = await getDocs(civilStatusRef);

  if (snapshot.empty) {
    console.log("No documents found in civilStatus collection");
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
  console.log(`Migrated ${count} records from civilStatus to emigrants`);
  return count;
};
