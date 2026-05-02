import { collection, getDocs } from "firebase/firestore";
import { db } from "./firebase/firebaseConfig";

export async function getQuestions() {
  const snapshot = await getDocs(collection(db, "questions"));

  return snapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data()
  }));
}

export function getRandom(all, role, layer, count) {
  const filtered = all.filter(
    (q) => q.role === role && q.layer === layer
  );

  const shuffled = [...filtered].sort(() => 0.5 - Math.random());

  return shuffled.slice(0, count);
}