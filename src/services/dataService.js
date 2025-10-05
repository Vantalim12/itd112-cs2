import { db } from "../firebase";
import { collection, getDocs } from "firebase/firestore";

// Fetch Civil Status data
export const getCivilStatusData = async () => {
  const snapshot = await getDocs(collection(db, "civilStatus"));
  return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
};

// Fetch Sex data
export const getSexData = async () => {
  const snapshot = await getDocs(collection(db, "sexData"));
  return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
};

// Fetch Country data
export const getCountryData = async () => {
  const snapshot = await getDocs(collection(db, "countryData"));
  return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
};

// Fetch Age data
export const getAgeData = async () => {
  const snapshot = await getDocs(collection(db, "ageData"));
  return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
};

// Aggregate country totals for choropleth
export const getCountryTotals = (countryData) => {
  const totals = {
    USA: 0,
    Canada: 0,
    Japan: 0,
    Australia: 0,
    Italy: 0,
    "New Zealand": 0,
    "United Kingdom": 0,
    Germany: 0,
    "South Korea": 0,
    Spain: 0,
    Others: 0,
  };

  countryData.forEach((yearData) => {
    totals.USA += yearData.usa || 0;
    totals.Canada += yearData.canada || 0;
    totals.Japan += yearData.japan || 0;
    totals.Australia += yearData.australia || 0;
    totals.Italy += yearData.italy || 0;
    totals["New Zealand"] += yearData.newZealand || 0;
    totals["United Kingdom"] += yearData.unitedKingdom || 0;
    totals.Germany += yearData.germany || 0;
    totals["South Korea"] += yearData.southKorea || 0;
    totals.Spain += yearData.spain || 0;
    totals.Others += yearData.others || 0;
  });

  return Object.entries(totals).map(([country, total]) => ({
    country,
    total,
  }));
};
