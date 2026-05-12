import {
  collection,
  doc,
  getDoc,
  getDocs,
  updateDoc,
  query,
  orderBy,
  where,
  limit,
  serverTimestamp,
} from 'firebase/firestore';
import { ref, uploadBytesResumable, getDownloadURL } from 'firebase/storage';
import { db, storage } from '@fb/config';
import { COLLECTIONS } from '@constants';

/**
 * Get a user profile by UID
 */
export const getUserById = async (uid) => {
  const snap = await getDoc(doc(db, COLLECTIONS.USERS, uid));
  return snap.exists() ? { id: snap.id, ...snap.data() } : null;
};

/**
 * Update user profile
 */
export const updateUserProfile = async (uid, data) => {
  await updateDoc(doc(db, COLLECTIONS.USERS, uid), {
    ...data,
    updatedAt: serverTimestamp(),
  });
};

/**
 * Upload user avatar
 */
export const uploadAvatar = async (uid, file) => {
  const storageRef = ref(storage, `avatars/${uid}/${file.name}`);
  const snapshot = await uploadBytesResumable(storageRef, file);
  const url = await getDownloadURL(snapshot.ref);
  await updateDoc(doc(db, COLLECTIONS.USERS, uid), { photoURL: url });
  return url;
};

/**
 * Get all users (admin only)
 */
export const getAllUsers = async (roleFilter = null, pageLimit = 50) => {
  let q;
  if (roleFilter) {
    q = query(
      collection(db, COLLECTIONS.USERS),
      where('role', '==', roleFilter),
      orderBy('createdAt', 'desc'),
      limit(pageLimit)
    );
  } else {
    q = query(collection(db, COLLECTIONS.USERS), orderBy('createdAt', 'desc'), limit(pageLimit));
  }
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({
    id: d.id,
    ...d.data(),
    createdAt: d.data().createdAt?.toDate?.()?.toISOString() ?? null,
  }));
};

/**
 * Verify an NGO (admin only)
 */
export const verifyNGO = async (uid) => {
  await updateDoc(doc(db, COLLECTIONS.USERS, uid), { verified: true });
};

/**
 * Suspend a user (admin only)
 */
export const suspendUser = async (uid) => {
  await updateDoc(doc(db, COLLECTIONS.USERS, uid), { suspended: true });
};
