import { initializeApp, cert } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";
import { readFileSync } from "node:fs";

const serviceAccount = JSON.parse(
    readFileSync("serviceAccountKey.json", "utf8")
);

initializeApp({
    credential: cert(serviceAccount)
});

const db = getFirestore();

async function uploadTestData(): Promise<void> {

    const records = JSON.parse(
        readFileSync("testData.json", "utf8")
    );

    for (const record of records) {

        await db.collection("expenses").add(record);
    }

    console.log("Test data uploaded successfully.");
}

uploadTestData();


//npx tsx uploadTestData.ts