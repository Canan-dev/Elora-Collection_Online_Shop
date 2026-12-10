/**
 * ELORA COLLECTIONS — FIREBASE CLOUD SYNC CONFIGURATION
 *
 * Replace the placeholder values below with your Firebase project's
 * Web App configuration from:
 * Firebase Console -> Project Settings -> Your apps -> Web app (</>)
 */
(function () {
  'use strict';

  var firebaseConfig = {
    apiKey: 'AIzaSyCXFQe_hWj3PaQbys95W8_Q828bJLa_wRo',
    authDomain: 'elora-collections.firebaseapp.com',
    projectId: 'elora-collections',
    storageBucket: 'elora-collections.firebasestorage.app',
    messagingSenderId: '132473956257',
    appId: '1:132473956257:web:f39f2b126a66edc70d8de0',
    measurementId: 'G-H2F7T1V97T'
  };

  var COLLECTION_NAME = 'products';
  var CLOUDINARY_CLOUD_NAME = 'wioix72z';
  var CLOUDINARY_UPLOAD_PRESET = 'ml_default';
  var db = null;
  var auth = null;

  function isConfigured() {
    return Boolean(
      typeof window.firebase !== 'undefined' &&
      firebaseConfig.apiKey &&
      firebaseConfig.apiKey !== 'YOUR_API_KEY' &&
      firebaseConfig.projectId &&
      firebaseConfig.projectId !== 'YOUR_PROJECT_ID'
    );
  }

  function getDb() {
    if (!isConfigured()) return null;
    if (!db) {
      if (!window.firebase.apps.length) {
        window.firebase.initializeApp(firebaseConfig);
      }
      db = window.firebase.firestore();
    }
    return db;
  }

  function getAuth() {
    if (!isConfigured() || typeof window.firebase.auth !== 'function') return null;
    if (!auth) {
      if (!window.firebase.apps.length) {
        window.firebase.initializeApp(firebaseConfig);
      }
      auth = window.firebase.auth();
    }
    return auth;
  }

  function sortProducts(list) {
    return list.slice().sort(function (a, b) {
      var timeA = typeof a.createdAt === 'number' ? a.createdAt : 0;
      var timeB = typeof b.createdAt === 'number' ? b.createdAt : 0;
      if (timeA !== timeB) return timeB - timeA;
      var orderA = typeof a.sortOrder === 'number' ? a.sortOrder : 9999;
      var orderB = typeof b.sortOrder === 'number' ? b.sortOrder : 9999;
      return orderA - orderB;
    });
  }

  window.eloraFirebase = {
    isConfigured: isConfigured,

    /**
     * Real-time listener for the products collection.
     * Fires immediately and whenever any product is added, edited, or deleted.
     */
    subscribeProducts: function (onUpdate, onError) {
      var database = getDb();
      if (!database) return null;

      return database.collection(COLLECTION_NAME).onSnapshot(
        function (snapshot) {
          var items = [];
          snapshot.forEach(function (doc) {
            var data = doc.data();
            if (data && data.title) {
              data.id = data.id || doc.id;
              items.push(data);
            }
          });
          onUpdate(sortProducts(items), snapshot.empty);
        },
        function (err) {
          console.error('Firebase Firestore listener error:', err);
          if (typeof onError === 'function') onError(err);
        }
      );
    },

    /**
     * Seeds default boutique products into Firestore once if the collection is empty.
     */
    seedDefaultProducts: function (defaultProducts) {
      var database = getDb();
      if (!database || !Array.isArray(defaultProducts) || defaultProducts.length === 0) {
        return Promise.resolve();
      }

      var batch = database.batch();
      var baseTime = Date.now();
      defaultProducts.forEach(function (product, index) {
        var docRef = database.collection(COLLECTION_NAME).doc(product.id);
        var payload = Object.assign({}, product, {
          sortOrder: index,
          createdAt: baseTime - index * 1000
        });
        batch.set(docRef, payload);
      });
      return batch.commit();
    },

    /**
     * Creates or updates a single product in Firestore.
     */
    saveProduct: function (product) {
      var database = getDb();
      if (!database) return Promise.reject(new Error('Firebase is not configured.'));
      return database.collection(COLLECTION_NAME).doc(product.id).set(product);
    },

    /**
     * Deletes a single product from Firestore.
     */
    deleteProduct: function (productId) {
      var database = getDb();
      if (!database) return Promise.reject(new Error('Firebase is not configured.'));
      return database.collection(COLLECTION_NAME).doc(productId).delete();
    },

    /**
     * Firebase Email/Password Authentication helpers
     */
    onAuthStateChanged: function (callback) {
      var authInstance = getAuth();
      if (!authInstance) return null;
      return authInstance.onAuthStateChanged(callback);
    },

    signIn: function (email, password) {
      var authInstance = getAuth();
      if (!authInstance) return Promise.reject(new Error('Firebase Auth is not initialized.'));
      return authInstance.signInWithEmailAndPassword(email, password);
    },

    signOut: function () {
      var authInstance = getAuth();
      if (!authInstance) return Promise.resolve();
      return authInstance.signOut();
    },

    getCurrentUser: function () {
      var authInstance = getAuth();
      return authInstance ? authInstance.currentUser : null;
    },

    /**
     * Uploads an image file to Cloudinary (cloud: wioix72z).
     * Resolves with the secure_url if successful.
     */
    uploadImageToCloudinary: function (file) {
      var formData = new FormData();
      formData.append('file', file);
      formData.append('upload_preset', CLOUDINARY_UPLOAD_PRESET);

      return fetch('https://api.cloudinary.com/v1_1/' + CLOUDINARY_CLOUD_NAME + '/image/upload', {
        method: 'POST',
        body: formData
      }).then(function (res) {
        if (!res.ok) {
          throw new Error('Cloudinary upload failed (' + res.status + ')');
        }
        return res.json();
      }).then(function (data) {
        if (!data || !data.secure_url) {
          throw new Error('Invalid Cloudinary response');
        }
        return data.secure_url;
      });
    }
  };
})();
