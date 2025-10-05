import { db } from "../firebase";
import { collection, addDoc, writeBatch, doc } from "firebase/firestore";

const emigrantsCollection = collection(db, "emigrants");

// Bulk upload emigrants data
export const bulkUploadEmigrants = async (dataArray) => {
  const batch = writeBatch(db);
  const results = [];

  for (const data of dataArray) {
    const docRef = doc(emigrantsCollection);
    batch.set(docRef, data);
    results.push(docRef.id);
  }

  await batch.commit();
  return results;
};

// Sample Filipino emigrants dataset (2015-2024)
export const sampleEmigrantsData = [
  {
    year: 2015,
    single: 45231,
    married: 38492,
    widower: 2341,
    separated: 1823,
    divorced: 892,
    notReported: 3421,
  },
  {
    year: 2016,
    single: 47856,
    married: 39821,
    widower: 2198,
    separated: 1956,
    divorced: 945,
    notReported: 3215,
  },
  {
    year: 2017,
    single: 50123,
    married: 41234,
    widower: 2087,
    separated: 2134,
    divorced: 1023,
    notReported: 2987,
  },
  {
    year: 2018,
    single: 52467,
    married: 42891,
    widower: 1945,
    separated: 2287,
    divorced: 1156,
    notReported: 2734,
  },
  {
    year: 2019,
    single: 54892,
    married: 44567,
    widower: 1823,
    separated: 2456,
    divorced: 1289,
    notReported: 2512,
  },
  {
    year: 2020,
    single: 41234,
    married: 35678,
    widower: 1567,
    separated: 1987,
    divorced: 1045,
    notReported: 2134,
  },
  {
    year: 2021,
    single: 43567,
    married: 37234,
    widower: 1645,
    separated: 2098,
    divorced: 1123,
    notReported: 2245,
  },
  {
    year: 2022,
    single: 56234,
    married: 46789,
    widower: 1734,
    separated: 2567,
    divorced: 1345,
    notReported: 2387,
  },
  {
    year: 2023,
    single: 58967,
    married: 48234,
    widower: 1698,
    separated: 2678,
    divorced: 1432,
    notReported: 2289,
  },
  {
    year: 2024,
    single: 61234,
    married: 49876,
    widower: 1623,
    separated: 2789,
    divorced: 1534,
    notReported: 2178,
  },
];

// Parse CSV data
export const parseCSVData = (csvText) => {
  const lines = csvText.trim().split("\n");
  const headers = lines[0].split(",").map((h) => h.trim());

  const data = [];
  for (let i = 1; i < lines.length; i++) {
    const values = lines[i].split(",").map((v) => v.trim());
    const entry = {};

    headers.forEach((header, index) => {
      const value = values[index];
      // Convert to number for numeric fields
      if (
        header === "year" ||
        header === "single" ||
        header === "married" ||
        header === "widower" ||
        header === "separated" ||
        header === "divorced" ||
        header === "notReported"
      ) {
        entry[header] = parseInt(value) || 0;
      } else {
        entry[header] = value;
      }
    });

    data.push(entry);
  }

  return data;
};
