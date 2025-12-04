import { db } from '../config/firebase.config.js';
import { collection, getDocs, getDoc, doc, addDoc, deleteDoc, Timestamp } from 'firebase/firestore';

const COLLECTION = 'products';

const getAll = async () => {
  const querySnapshot = await getDocs(collection(db, COLLECTION));
  return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
};

const getById = async (id) => {
  const ref = doc(db, COLLECTION, id);
  const snap = await getDoc(ref);
  if (!snap.exists()) return null;
  return { id: snap.id, ...snap.data() };
};

const create = async (data) => {
  const nuevo = {
    ...data,
    createdAt: Timestamp.now(),
  };
  const docRef = await addDoc(collection(db, COLLECTION), nuevo);
  return { id: docRef.id, ...nuevo };
};

const del = async (id) => {
  const ref = doc(db, COLLECTION, id);
  await deleteDoc(ref);
  return true;
};

export default {
  getAll,
  getById,
  create,
  delete: del
};
