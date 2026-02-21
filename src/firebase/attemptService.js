import { addDoc, collection } from "firebase/firestore";
import { db } from "./firebaseConfig";

export const saveAttempt = async (data) => {
  console.log("saveAttempt CALLED", data);
  await addDoc(collection(db, "testAttempts"), data);
};
