import { initializeApp } from 'firebase/app';

import { getAuth } from 'firebase/auth';

import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {

  apiKey: 'AIzaSyAj4RUADb81q149cphsulTQC0xW8b4VsHA',

  authDomain: 'gestor-videos-b0126.firebaseapp.com',

  projectId: 'gestor-videos-b0126',

  storageBucket: 'gestor-videos-b0126.firebasestorage.app',

  messagingSenderId: '96023003495',

  appId: '1:96023003495:web:d2f16a880d3426fb13efc2'

};

const app = initializeApp(firebaseConfig);

const auth = getAuth(app);

const db = getFirestore(app);

export { auth, db };