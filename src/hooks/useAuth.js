import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from '@fb/config';
import { getUserProfile } from '@services/authService';
import { setUser, setUserData, setAuthLoading, clearAuth, selectUser, selectUserData, selectAuthLoading, selectRole, selectIsAuthenticated } from '@redux/slices/authSlice';

/**
 * Core auth hook — initializes Firebase auth listener and syncs to Redux
 * Must be called once at the app root
 */
export const useAuthInit = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(setAuthLoading(true));

    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        const serializable = {
          uid: firebaseUser.uid,
          email: firebaseUser.email,
          displayName: firebaseUser.displayName,
          photoURL: firebaseUser.photoURL,
        };
        dispatch(setUser(serializable));

        try {
          const profile = await getUserProfile(firebaseUser.uid);
          if (profile) {
            // Convert Firestore timestamp to plain value for Redux
            const cleanProfile = {
              ...profile,
              createdAt: profile.createdAt?.toDate?.()?.toISOString() ?? profile.createdAt ?? null,
            };
            dispatch(setUserData(cleanProfile));
          }
        } catch (err) {
          console.error('Failed to fetch user profile:', err);
        }
      } else {
        dispatch(clearAuth());
      }
    });

    return () => unsubscribe();
  }, [dispatch]);
};

/**
 * Convenience hook to access auth state throughout the app
 */
export const useAuth = () => {
  const user = useSelector(selectUser);
  const userData = useSelector(selectUserData);
  const loading = useSelector(selectAuthLoading);
  const role = useSelector(selectRole);
  const isAuthenticated = useSelector(selectIsAuthenticated);

  return { user, userData, loading, role, isAuthenticated };
};
