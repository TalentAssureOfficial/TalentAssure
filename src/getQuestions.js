import { collection, getDocs } from "firebase/firestore";
import { db } from "./firebase/firebaseConfig";

export async function getQuestions() {
  const snapshot = await getDocs(collection(db, "questions"));

  const data = snapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data()
  }));

  return data;
}