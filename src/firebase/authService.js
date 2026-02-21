import { collection, getDocs, query, where } from "firebase/firestore";
import { db } from "./firebaseConfig";

export async function getQuestionsByLayer(layer) {
  const q = query(
    collection(db, "questions"),
    where("layer", "==", layer)
  );
  const snap = await getDocs(q);
  return snap.docs.map(d => ({ id: d.id, ...d.data() }));
}
