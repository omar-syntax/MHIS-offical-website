import { cert, getApps, initializeApp, type App } from "firebase-admin/app";
import { getFirestore, type Firestore } from "firebase-admin/firestore";
import { getAuth, type Auth } from "firebase-admin/auth";
import { createCmsFirestoreConfig, type CmsFirestoreConfig } from "@/lib/cms/firestore";

type FirebaseServerServices = {
  app: App;
  firestore: Firestore;
  auth: Auth;
  config: CmsFirestoreConfig;
};

let cached: FirebaseServerServices | null = null;

export function getServerFirebaseServices(): FirebaseServerServices | null {
  if (cached) return cached;

  const config = createCmsFirestoreConfig(process.env);
  if (!config) return null;

  const app =
    getApps()[0] ??
    initializeApp({
      credential: cert({
        projectId: config.projectId,
        clientEmail: config.clientEmail,
        privateKey: config.privateKey,
      }),
      projectId: config.projectId,
    });

  const firestore = getFirestore(app, config.databaseId);
  if (config.emulatorHost) {
    firestore.settings({
      host: config.emulatorHost,
      ssl: false,
    });
  }

  const auth = getAuth(app);

  cached = { app, firestore, auth, config };
  return cached;
}
