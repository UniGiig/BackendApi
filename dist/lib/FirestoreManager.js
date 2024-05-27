"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.firestoreDb = exports.FirestoreDb = void 0;
const admin = require("firebase-admin");
const appUtils = require("../utils/appUtils");
const config = require("../config");
class FirestoreDb {
    constructor() {
        this.connectDb = () => {
            try {
                const serviceAccount = require(appUtils.basePath(config.SERVER.FIRESTORE.KEY_FILE_NAME));
                admin.initializeApp({
                    credential: admin.credential.cert(serviceAccount)
                });
                this.connection = admin;
                this.db = admin.firestore();
                console.log("Firestore Connected");
                return this.db;
            }
            catch (err) {
                console.log("Firestore Error", err);
                return err;
            }
        };
        this.fcm = () => {
            return this.connection;
        };
        this.listenObserver = async () => {
            try {
                // Write logic for listing events from firestore
            }
            catch (err) {
                return err;
            }
        };
    }
}
exports.FirestoreDb = FirestoreDb;
exports.firestoreDb = new FirestoreDb();
//# sourceMappingURL=FirestoreManager.js.map