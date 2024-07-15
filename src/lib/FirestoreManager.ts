"use strict";

import * as admin from "firebase-admin";
import * as appUtils from "../utils/appUtils";
import * as config from "../config";

export class FirestoreDb {

	db: any;
	public connection: any;
	constructor() { }

	connectDb = () => {
		try {
			const serviceAccount = require(appUtils.basePath(config.SERVER.FIRESTORE.KEY_FILE_NAME));

			admin.initializeApp({
				credential: admin.credential.cert(serviceAccount)
			});
			this.connection = admin;

			this.db = admin.firestore();
			console.log("Firestore Connected");
			return this.db;
		} catch (err) {
			console.log("Firestore Error", err);
			return err;
		}
	}

	fcm = () => {
		return this.connection;
	}

	listenObserver = async () => {
		try {
			// Write logic for listing events from firestore
            
		} catch (err) {
			return err;
		}
	}

	
	
}

export const firestoreDb = new FirestoreDb();