import {
  collection,
  doc,
  addDoc,
  updateDoc,
  deleteDoc,
  getDoc,
  getDocs,
  query,
  where,
  orderBy,
  limit,
  onSnapshot,
  serverTimestamp,
} from 'firebase/firestore';
import { ref, uploadBytesResumable, getDownloadURL } from 'firebase/storage';
import { db, storage } from '@fb/config';
import { COLLECTIONS, DONATION_STATUS, NOTIFICATION_TYPES } from '@constants';
import { v4 as uuidv4 } from 'uuid';
import { createNotification } from './notificationService';

/**
 * Create a new donation document
 */
export const createDonation = async (donationData, imageFiles = []) => {
  const donationId = uuidv4();
  const imageUrls = [];

  // Upload images
  for (const file of imageFiles) {
    const storageRef = ref(storage, `donations/${donationId}/${file.name}`);
    const snapshot = await uploadBytesResumable(storageRef, file);
    const url = await getDownloadURL(snapshot.ref);
    imageUrls.push(url);
  }

  const payload = {
    donationId,
    ...donationData,
    images: imageUrls,
    status: DONATION_STATUS.AVAILABLE,
    assignedNgoId: null,
    assignedVolunteerId: null,
    createdAt: serverTimestamp(),
  };

  await addDoc(collection(db, COLLECTIONS.DONATIONS), payload);

  // Notify nearby NGOs (stub — real implementation would query nearby NGOs)
  await createNotification({
    userId: donationData.donorId,
    title: 'Donation Posted!',
    message: `Your donation "${donationData.foodName}" is now live and visible to NGOs.`,
    type: NOTIFICATION_TYPES.SYSTEM,
  });

  return payload;
};

/**
 * Update donation status
 */
export const updateDonationStatus = async (docId, status, extraData = {}) => {
  const ref = doc(db, COLLECTIONS.DONATIONS, docId);
  await updateDoc(ref, { status, ...extraData });
};

/**
 * Claim a donation (NGO)
 */
export const claimDonation = async (docId, ngoId, donorId, foodName) => {
  const ref = doc(db, COLLECTIONS.DONATIONS, docId);
  await updateDoc(ref, {
    status: DONATION_STATUS.CLAIMED,
    assignedNgoId: ngoId,
  });

  // Notify donor
  await createNotification({
    userId: donorId,
    title: 'Donation Claimed!',
    message: `An NGO has claimed your donation: "${foodName}".`,
    type: NOTIFICATION_TYPES.DONATION_CLAIMED,
  });
};

/**
 * Assign volunteer to a donation
 */
export const assignVolunteer = async (docId, volunteerId, ngoId) => {
  const ref = doc(db, COLLECTIONS.DONATIONS, docId);
  await updateDoc(ref, { assignedVolunteerId: volunteerId });

  await createNotification({
    userId: volunteerId,
    title: 'New Pickup Task!',
    message: 'You have been assigned a food pickup task.',
    type: NOTIFICATION_TYPES.TASK_ASSIGNED,
  });
};

/**
 * Delete a donation
 */
export const deleteDonation = async (docId) => {
  await deleteDoc(doc(db, COLLECTIONS.DONATIONS, docId));
};

/**
 * Fetch donations for a specific donor
 */
export const getDonorDonations = async (donorId) => {
  const q = query(
    collection(db, COLLECTIONS.DONATIONS),
    where('donorId', '==', donorId),
    orderBy('createdAt', 'desc')
  );
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
};

/**
 * Real-time listener for all available donations
 */
export const subscribeToAvailableDonations = (callback) => {
  const q = query(
    collection(db, COLLECTIONS.DONATIONS),
    where('status', '==', DONATION_STATUS.AVAILABLE),
    orderBy('createdAt', 'desc')
  );
  return onSnapshot(q, (snap) => {
    const donations = snap.docs.map((d) => ({
      id: d.id,
      ...d.data(),
      createdAt: d.data().createdAt?.toDate?.()?.toISOString() ?? null,
    }));
    callback(donations);
  });
};

/**
 * Real-time listener for a donor's donations
 */
export const subscribeToDonorDonations = (donorId, callback) => {
  const q = query(
    collection(db, COLLECTIONS.DONATIONS),
    where('donorId', '==', donorId),
    orderBy('createdAt', 'desc')
  );
  return onSnapshot(q, (snap) => {
    const donations = snap.docs.map((d) => ({
      id: d.id,
      ...d.data(),
      createdAt: d.data().createdAt?.toDate?.()?.toISOString() ?? null,
    }));
    callback(donations);
  });
};

/**
 * Real-time listener for volunteer's assigned tasks
 */
export const subscribeToVolunteerTasks = (volunteerId, callback) => {
  const q = query(
    collection(db, COLLECTIONS.DONATIONS),
    where('assignedVolunteerId', '==', volunteerId)
  );
  return onSnapshot(q, (snap) => {
    const tasks = snap.docs.map((d) => ({
      id: d.id,
      ...d.data(),
      createdAt: d.data().createdAt?.toDate?.()?.toISOString() ?? null,
    }));
    callback(tasks);
  });
};

/**
 * Real-time listener for all donations (admin)
 */
export const subscribeToAllDonations = (callback) => {
  const q = query(
    collection(db, COLLECTIONS.DONATIONS),
    orderBy('createdAt', 'desc'),
    limit(100)
  );
  return onSnapshot(q, (snap) => {
    const donations = snap.docs.map((d) => ({
      id: d.id,
      ...d.data(),
      createdAt: d.data().createdAt?.toDate?.()?.toISOString() ?? null,
    }));
    callback(donations);
  });
};
