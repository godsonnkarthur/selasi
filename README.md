# Selasi's Traditional Market – Ordering App

Customers use `index.html`; staff use `admin.html`. Hosted free on GitHub Pages, data in Firebase.

## Setup
1. **Firebase**: console.firebase.google.com > Add project.
   - Build > **Firestore Database** > Create database (production mode).
   - Build > **Authentication** > Sign-in method > enable **Email/Password**; then Users > Add user for each staff email (the same emails listed in `firestore.rules`).
   - Firestore > **Rules** > paste `firestore.rules` > Publish.
   - Project settings > Your apps > add **Web app** > copy the config into `firebase-config.js`.
2. **GitHub**: create a repo, upload all files in this folder to the root.
   Settings > Pages > Deploy from branch `main` / root. Site: `https://USERNAME.github.io/REPO/`, admin: `.../admin.html`.
3. Firebase > Authentication > Settings > **Authorized domains** > add `USERNAME.github.io`.

## Customising
- Items/categories: edit `products.js`. Staff emails: edit `firestore.rules` (re-publish).
- Prices are not shown; staff confirm them with the customer by phone/WhatsApp.
