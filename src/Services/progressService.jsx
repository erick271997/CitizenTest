
import {
  doc,
  getDoc,
  setDoc,
  increment,
  serverTimestamp,
} from 'firebase/firestore';

import { db } from '../Cofig/Config';

const defaultProgress = {
  answered: 0,
  correct: 0,
  incorrect: 0,
};

export async function saveAnswer(userId, isCorrect) {
  if (!userId) {
    throw new Error('Usuario no autenticado');
  }

  const progressRef = doc(
    db,
    'users',
    userId,
    'stats',
    'progress'
  );

  await setDoc(
    progressRef,
    {
      answered: increment(1),
      correct: increment(isCorrect ? 1 : 0),
      incorrect: increment(isCorrect ? 0 : 1),
      updatedAt: serverTimestamp(),
    },
    { merge: true }
  );
}

export async function getProgress(userId) {
  if (!userId) return defaultProgress;

  const progressRef = doc(
    db,
    'users',
    userId,
    'stats',
    'progress'
  );

  const snapshot = await getDoc(progressRef);

  if (!snapshot.exists()) return defaultProgress;

  return {
    ...defaultProgress,
    ...snapshot.data(),
  };
}
