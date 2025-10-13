import { db } from "../firebase";
import { collection, writeBatch, doc } from "firebase/firestore";
import {
  parseCivilStatusData,
  parseSexData,
  parseCountryData,
  parseAgeData,
} from "./dataParser";

/**
 * Upload parsed data to different collections in Firebase
 */

// Upload Civil Status data
export const uploadCivilStatusData = async (data) => {
  const batch = writeBatch(db);
  const collectionRef = collection(db, "emigrants"); // Changed from "civilStatus" to "emigrants"

  data.forEach((record) => {
    const docRef = doc(collectionRef);
    batch.set(docRef, record);
  });

  await batch.commit();
  return data.length;
};

// Upload Sex data
export const uploadSexData = async (data) => {
  const batch = writeBatch(db);
  const collectionRef = collection(db, "sexData");

  data.forEach((record) => {
    const docRef = doc(collectionRef);
    batch.set(docRef, record);
  });

  await batch.commit();
  return data.length;
};

// Upload Country data
export const uploadCountryData = async (data) => {
  const batch = writeBatch(db);
  const collectionRef = collection(db, "countryData");

  data.forEach((record) => {
    const docRef = doc(collectionRef);
    batch.set(docRef, record);
  });

  await batch.commit();
  return data.length;
};

// Upload Age data
export const uploadAgeData = async (data) => {
  const batch = writeBatch(db);
  const collectionRef = collection(db, "ageData");

  data.forEach((record) => {
    const docRef = doc(collectionRef);
    batch.set(docRef, record);
  });

  await batch.commit();
  return data.length;
};

/**
 * Upload all datasets from CSV files
 */
export const uploadAllRealData = async (csvFiles) => {
  const results = {
    civilStatus: 0,
    sex: 0,
    country: 0,
    age: 0,
  };

  try {
    // Parse and upload Civil Status data
    if (csvFiles.civilStatus) {
      const civilStatusData = parseCivilStatusData(csvFiles.civilStatus);
      results.civilStatus = await uploadCivilStatusData(civilStatusData);
    }

    // Parse and upload Sex data
    if (csvFiles.sex) {
      const sexData = parseSexData(csvFiles.sex);
      results.sex = await uploadSexData(sexData);
    }

    // Parse and upload Country data
    if (csvFiles.country) {
      const countryData = parseCountryData(csvFiles.country);
      results.country = await uploadCountryData(countryData);
    }

    // Parse and upload Age data
    if (csvFiles.age) {
      const ageData = parseAgeData(csvFiles.age);
      results.age = await uploadAgeData(ageData);
    }

    return results;
  } catch (error) {
    console.error("Error uploading real data:", error);
    throw error;
  }
};

/**
 * Read CSV file content
 */
export const readCSVFile = (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => resolve(e.target.result);
    reader.onerror = (e) => reject(e);
    reader.readAsText(file);
  });
};
