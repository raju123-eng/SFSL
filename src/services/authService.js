import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  sendPasswordResetEmail,
  GoogleAuthProvider,
  signInWithPopup,
  updateProfile,
} from 'firebase/auth';
import { doc, setDoc, getDoc, serverTimestamp } from 'firebase/firestore';
import { auth, db } from '@fb/config';
import { COLLECTIONS, ROLES } from '@constants';

const googleProvider = new GoogleAuthProvider();

/**
 * Register a new user with email and password
 */
export const registerWithEmail = async ({ name, email, password, role, phone, organizationName }) => {
  const credential = await createUserWithEmailAndPassword(auth, email, password);
  const user = credential.user;

  await updateProfile(user, { displayName: name });

  const userData = {
    uid: user.uid,
    name,
    email,
    role: role || ROLES.DONOR,
    phone: phone || '',
    organizationName: organizationName || '',
    verified: role === ROLES.ADMIN ? true : role === ROLES.NGO ? false : true,
    photoURL: '',
    createdAt: serverTimestamp(),
  };

  await setDoc(doc(db, COLLECTIONS.USERS, user.uid), userData);
  return { user, userData };
};

/**
 * Sign in with email and password
 */
export const loginWithEmail = async (email, password) => {
  const credential = await signInWithEmailAndPassword(auth, email, password);
  const userDoc = await getDoc(doc(db, COLLECTIONS.USERS, credential.user.uid));
  return { user: credential.user, userData: userDoc.data() };
};

/**
 * Google sign-in (handles both new and returning users)
 */
export const loginWithGoogle = async (role = ROLES.DONOR) => {
  const credential = await signInWithPopup(auth, googleProvider);
  const user = credential.user;

  const userRef = doc(db, COLLECTIONS.USERS, user.uid);
  const userSnap = await getDoc(userRef);

  let userData;
  if (!userSnap.exists()) {
    userData = {
      uid: user.uid,
      name: user.displayName || '',
      email: user.email || '',
      role,
      phone: user.phoneNumber || '',
      organizationName: '',
      verified: true,
      photoURL: user.photoURL || '',
      createdAt: serverTimestamp(),
    };
    await setDoc(userRef, userData);
  } else {
    userData = userSnap.data();
  }

  return { user, userData };
};

/**
 * Sign out the current user
 */
export const logout = () => signOut(auth);

/**
 * Send password reset email
 */
export const resetPassword = (email) => sendPasswordResetEmail(auth, email);

/**
 * Fetch user profile from Firestore
 */
export const getUserProfile = async (uid) => {
  const snap = await getDoc(doc(db, COLLECTIONS.USERS, uid));
  return snap.exists() ? snap.data() : null;
};
