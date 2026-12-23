
import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// Configuración de Firebase
const firebaseConfig = {
  apiKey: "AIzaSyCitNrkrTkMArm83gclYSw9fMl4qSKtESE",
  authDomain: "citizentest-e1260.firebaseapp.com",
  projectId: "citizentest-e1260",
  storageBucket: "citizentest-e1260.firebasestorage.app",
  messagingSenderId: "905280484267",
  appId: "1:905280484267:web:8ee2ecea3dea4b1a6e98ee",
  measurementId: "G-8T3DQZ44YF"
};

// Inicializar Firebase
const app = getApps().length
  ? getApp()
  : initializeApp(firebaseConfig);

// Exportar servicios
export const auth = getAuth(app);
export const db = getFirestore(app);
