import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app.component';
import { provideFirebaseApp, initializeApp } from '@angular/fire/app';
import {AngularFireModule}  from '@angular/fire/compat';
import { AngularFireDatabaseModule } from '@angular/fire/compat/database';
import { AngularFirestoreModule } from '@angular/fire/compat/firestore';
import { provideFirestore, getFirestore } from '@angular/fire/firestore';
import { provideDatabase, getDatabase } from '@angular/fire/database';
import { importProvidersFrom } from '@angular/core';



const firebaseConfig ={
  apiKey: "AIzaSyA7keqqIBZQUiFOVGUD6pLAplbG1KYPTho",
  authDomain: "todo-b1cf2.firebaseapp.com",
  projectId: "todo-b1cf2",
  storageBucket: "todo-b1cf2.firebasestorage.app",
  messagingSenderId: "713350883373",
  appId: "1:713350883373:web:0bb4a0cf8327136c3870a4",
  measurementId: "G-B05ZEFTMSD"
}

// bootstrapApplication(AppComponent, appConfig)
//   .catch((err) => console.error(err));

//bootstrapApplication(AppComponent, {
//  providers: [
//    ...appConfig.providers,
//    provideFirebaseApp(() => initializeApp(firebaseConfig)),

//    provideFirestore(() => getFirestore()), // Firestore service for standalone components
//    provideDatabase(() => getDatabase()),

//    //AngularFireDatabaseModule, // Import specific Firebase module (for Database)
//    //AngularFirestoreModule,
//    //...appConfig.providers,  // Keep your appConfig providers
//  ],
//}).catch((err) => console.error(err));

bootstrapApplication(AppComponent, {
  providers: [
    ...appConfig.providers, // Keep your existing appConfig providers
    provideFirebaseApp(() => initializeApp(firebaseConfig)),
    provideFirestore(() => getFirestore()), // Firestore provider
    provideDatabase(() => getDatabase()),
  ],
}).catch((err) => console.error(err));







