# Firebase Security Rules for Anonymous Uploads

To enable anonymous uploads while keeping Google authentication active, you need to update your Firebase Firestore security rules.

## Current Issue

The error `auth/operation-not-allowed` indicates that Google Sign-In is not enabled in your Firebase project, and your current security rules likely require authentication for all operations.

## Solution Steps

### 1. Enable Google Sign-In in Firebase Console

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project
3. Navigate to **Authentication** → **Sign-in method**
4. Enable **Google** as a sign-in provider
5. Add your domain to authorized domains if needed

### 2. Update Firestore Security Rules

Go to **Firestore Database** → **Rules** and update your rules to:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Allow anonymous users to write to emigrants collection
    match /emigrants/{document} {
      allow read, write: if true; // Allow anonymous access for uploads
    }

    // Allow anonymous users to write to real data collections
    match /civilStatus/{document} {
      allow read, write: if true; // Allow anonymous access for uploads
    }

    match /sexData/{document} {
      allow read, write: if true; // Allow anonymous access for uploads
    }

    match /countryData/{document} {
      allow read, write: if true; // Allow anonymous access for uploads
    }

    match /ageData/{document} {
      allow read, write: if true; // Allow anonymous access for uploads
    }

    // Optional: More restrictive rules for authenticated users
    match /userData/{document} {
      allow read, write: if request.auth != null; // Require authentication
    }
  }
}
```

### 3. Alternative: More Secure Rules (Recommended)

If you want to be more secure while still allowing anonymous uploads:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Allow anonymous users to create documents (upload) but not delete
    match /emigrants/{document} {
      allow read: if true; // Anyone can read
      allow create: if true; // Anyone can upload new data
      allow update, delete: if request.auth != null; // Only authenticated users can modify/delete
    }

    match /civilStatus/{document} {
      allow read: if true;
      allow create: if true;
      allow update, delete: if request.auth != null;
    }

    match /sexData/{document} {
      allow read: if true;
      allow create: if true;
      allow update, delete: if request.auth != null;
    }

    match /countryData/{document} {
      allow read: if true;
      allow create: if true;
      allow update, delete: if request.auth != null;
    }

    match /ageData/{document} {
      allow read: if true;
      allow create: if true;
      allow update, delete: if request.auth != null;
    }
  }
}
```

### 4. Test the Changes

1. Save the rules in Firebase Console
2. Test anonymous upload in your app
3. Test Google Sign-In functionality
4. Verify that authenticated users can still manage data

## Security Considerations

- **Anonymous uploads**: Allow anyone to add data, which is good for data collection
- **Authenticated management**: Require login for editing/deleting data
- **Rate limiting**: Consider implementing rate limiting for anonymous uploads
- **Data validation**: Ensure your app validates data before uploading

## Troubleshooting

### If Google Sign-In still doesn't work:

1. Check that Google provider is enabled
2. Verify your domain is in authorized domains
3. Check browser console for additional errors
4. Ensure Firebase configuration is correct

### If anonymous uploads don't work:

1. Verify security rules are saved
2. Check Firestore rules syntax
3. Test with Firebase console directly
4. Check browser network tab for errors

## Benefits of This Approach

✅ **Anonymous users can upload data** - No sign-in required for data contribution
✅ **Authenticated users get full access** - Sign in for analytics and management
✅ **Data security** - Anonymous users can't delete or modify existing data
✅ **Flexible access** - Users can choose their level of engagement
✅ **Easy data collection** - Reduces barriers to data contribution

This setup allows your website to collect data from anonymous users while providing enhanced features for authenticated users.
