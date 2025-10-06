import crypto, {} from 'crypto';
// import { Storage } from '@google-cloud/storage';
// import { Firestore } from '@google-cloud/firestore';
// import { ref, get, child } from "firebase/database";
// import path from 'path';
// import fs from 'fs';
import config from "../../config/config.js";
import { CreateThumbFromFile } from "./creatingThumbFromFile.js";
import { FirebaseBucket, FirestoreDB } from "../../firebase.js";
import { buffer_key_base64, getDocument, updateDocument } from "../../hooks/files.js";
import { GetInfoAboutImageDocument } from "../../hooks/ai/analize.js";
// import { GetInfoAboutImageDocument } from "./aianalize.js";
// import { Firestore } from "firebase-admin/firestore";
// import { config } from "dotenv";
// not good solution :)
// const signedUrls = {};
// Encryption details
/**
 * results: {"iv": {"data": [75, 154, 15, 246, 133, 60, 195, 186, 2, 166, 200, 134, 246, 72, 195, 136], "type": "Buffer"}, "key": {"data": [236, 110, 147, 77, 94, 88, 48, 28, 60, 124, 170, 72, 198, 21, 117, 132, 34, 249, 95, 199, 54, 248, 57, 62, 173, 110, 236, 20, 16, 167, 226, 9], "type": "Buffer"}, "message": "Crypting done"}
 */
// const algorithm = 'aes-256-cbc';
// const key = crypto.randomBytes(32);
// should be hidden from public
/*const key = Buffer.from(
  config.files.CKEY,
  'base64'
);*/
// console.log("config.files.CKEY:", config.files.CKEY);
/*const key = { "data": [236, 110, 147, 77, 94, 88, 48, 28, 60, 124, 170, 72, 198, 21, 117, 132, 34, 249, 95, 199, 54, 248, 57, 62, 173, 110, 236, 20, 16, 167, 226, 9], "type": "Buffer" };
const iv = { "data": [75, 154, 15, 246, 133, 60, 195, 186, 2, 166, 200, 134, 246, 72, 195, 136], "type": "Buffer" };*/
/*// bucket.
const gsc = new Storage({
  projectId: "koda-zlatkoflash",
  keyFilename: `${path.dirname('')}/firebase/admin.key-koda-zlatkoflash-firebase-adminsdk-fbsvc-f98e8bbc95.json`
});
const bucket = gsc.bucket("koda-zlatkoflash.firebasestorage.app");

*/
/*const firstoreDb = new Firestore({
  projectId: "koda-zlatkoflash",
  keyFilename: `${path.dirname('')}/firebase/admin.key-koda-zlatkoflash-firebase-adminsdk-fbsvc-f98e8bbc95.json`
});*/
export const ExpressCryptAndUploadTheFile = async (
// req: Request,
req, res, next) => {
    if (req.file === undefined || !req.file) {
        return res.status(400).json({
            message: "File don't attached"
        });
    }
    const fileBuffer = req.file.buffer;
    /**
     * Saving the file to the server for testing purposes
     */
    // this is when the file is image, it is only for testing purposes
    // await fs.writeFileSync("./assets/files-temp/example-credit-card-2.jpg", fileBuffer);
    try {
        // iv can be stored to firebase database, can be public
        const iv = crypto.randomBytes(16);
        // 1. Encrypt the in-memory Buffer
        const cipher = crypto.createCipheriv(config.files.algorithm, buffer_key_base64, iv);
        const encryptedBuffer = Buffer.concat([cipher.update(fileBuffer), cipher.final()]);
        // 2. Define the destination file name
        /*const destinationFileName = `encrypted/${Date.now()}-${req.file.originalname}`;
        
        // 3. Upload the encrypted Buffer to Google Cloud Storage
        const file = FirebaseBucket.file(destinationFileName);
        await file.save(encryptedBuffer);*/
        /*res.status(200).send({
          message: `File encrypted and uploaded to ${destinationFileName} successfully!`,
        });*/
        // saving the crypted file to firebase storage
        // testing:
        // const file = FirebaseBucket.file("encyrpted/example.pdf.crypted");
        // live:
        console.log("req.body.userId:", req.body.userId);
        const file = FirebaseBucket.file(`${req.body.userId}/documents/${req.file.originalname}/document.crypted`);
        await file.save(encryptedBuffer);
        const thumbnailBuffer = await CreateThumbFromFile(req.file);
        // console.log("thumbnailBuffer:", thumbnailBuffer);
        if (thumbnailBuffer !== null) {
            // if thumbanilBuffer is not null save it
            try {
                // testing
                // the saving is for tesitng only purposes
                // fs.writeFileSync(`assets/images/thumb-test-${Math.round(Math.random() * 1000000)}.jpg`, thumbnailBuffer);
                // now here we need to encrypt the thumbnail and pipe to the firestore store :)
                const fileThumbnail = FirebaseBucket.file(`${req.body.userId}/documents/${req.file.originalname}/thumbnail-document.crypted`);
                // encrypted, how it should be uploaded
                const cipherT = crypto.createCipheriv(config.files.algorithm, buffer_key_base64, iv);
                const thumbnailBufferEncrypted = Buffer.concat([
                    cipherT.update(thumbnailBuffer),
                    cipherT.final()
                ]);
                await fileThumbnail.save(thumbnailBufferEncrypted);
                // original file
                // await fileThumbnail.save(thumbnailBuffer);
            }
            catch (error) {
                console.log('writing the thumbnail sync have error: ', error);
            }
        }
        else {
            console.log('Thumbnail buffer is null');
        }
        let ai_sum = {
            ai_have_sum: false
        };
        if (req.file.mimetype.startsWith('image/')) {
            // ai_sum.haveSum = true;
            const AIResult = await GetInfoAboutImageDocument(req.file.buffer, req.file.mimetype);
            if (AIResult.success === true) {
                // ai_sum.haveSum = true;
                ai_sum = {
                    ai_have_sum: true,
                    ...AIResult.parsedAIResult
                };
            }
        }
        console.log("ai_sum:", ai_sum);
        // saving the document in the database
        const resultAddingDocument = await FirestoreDB.collection(`users/${req.body.userId}/documents`).add({
            userId: req.body.userId,
            fileNameOriginal: req.body.fileName,
            fileName: req.body.fileNameCached,
            createdAt: new Date(),
            size: req.file.size,
            // iv is for scrypting, public value, without it can't the file be decrypted.
            iv: iv.toString('base64'),
            // can be device-folder, or scan-capture or other if we define :)
            documentGettingType: req.body.documentGettingType,
            /*AIInfo: (
              file.mimetype.startsWith('image/')
              ?
      
            )*/
            ...ai_sum,
        });
        console.log("Document resultAddingDocument.id:", resultAddingDocument.id);
        /**
         * testing loading the file and saving to local disk
         */
        /*const remoteFileStream = FirebaseBucket.file("encyrpted/example.pdf.crypted").createReadStream();
        const localWriteStream = fs.createWriteStream('assets/crypted-test/example.pdf.crypted');
        remoteFileStream.pipe(localWriteStream);
        // Handle stream completion and errors
        localWriteStream.on('finish', () => {
          // res.status(200).send(`File saved to ${localFilePath}`);
          console.log("The file is downloaded and saved in local storage");
        });*/
        // it is working
        // Loading the file testing end
        /**
         * Decrypting the file and saving to local storage
         */
        /*const localWriteStreamDecrypted = fs.createWriteStream('assets/crypted-test/example.pdf');
        const decipher = crypto.createDecipheriv(config.files.algorithm, key, iv);
        remoteFileStream.pipe(decipher).pipe(localWriteStreamDecrypted);
        localWriteStreamDecrypted.on('finish', () => {
          console.log('Finishing saving the file completed');
        });*/
        // this is working too
        //Decrypting ended
        return res.status(200).json({
            finished: true,
            "message": "Crypting done",
            createdDocumentId: resultAddingDocument.id
            // key: key,
            // keyHex: key.toString("hex"),
            // keyBase64: key.toString("base64"),
            // iv: iv,
            // ivHex: iv.toString('hex'),
            // ivBase64: iv.toString("base64"),
        });
    }
    catch (error) {
        console.error('Error during file processing and upload:', error);
        return res.status(500).send('Error during file processing and upload.');
    }
};
export const GetTemporaryFileURLToken = async (
// req: Request,
req, res, next) => {
    try {
        /*const documentSnap = await FirestoreDB
        .collection("users")
        .doc(req.body.userId)
        .collection("documents")
        .doc(req.body.documentId).get();
      const document = documentSnap.data();*/
        const document = await getDocument(req.body.userId, req.body.documentId);
        /**
         * Now we set setUrlToTheDocumentToBePublic to be true, when we will load the document: thumb, the file or anything setUrlToTheDocumentToBePublic will convert to false, this is preventing public urls
         */
        await updateDocument(req.body.userId, req.body.documentId, {
            UrlToTheDecryptedSource_TemporaryPublic: true
        });
    }
    catch (error) {
        return res.status(500).json({
            error: true,
            message: 'Unable to get the document object or update UrlToTheDecryptedSource_TemporaryPublic to true',
            errorFromSystem: error
        });
    }
    return res.status(200).json({
        message: 'Returning temporary url completed',
        documentId: req.body.documentId,
        document: document
    });
};
export const GetTheFile = async (
// req: Request,
req, res, next) => {
    try {
        // signedUrls[`value-${Math.random()}`] = true;
        // console.log('signedUrls:', signedUrls);
        /*const documentSnap = await FirestoreDB
          .collection("users")
          .doc(req.query.userId as string)
          .collection("documents")
          .doc(req.query.documentId as string).get();
        const document = documentSnap.data();*/
        const document = await getDocument(req.query.userId, req.query.documentId);
        if (document.UrlToTheDecryptedSource_TemporaryPublic !== true) {
            return res.status(500).json({
                error: true,
                message: "Not authorized to view this file"
            });
        }
        else {
            // if not errors we set back UrlToTheDecryptedSource_TemporaryPublic to false :)
            /*await FirestoreDB
              .collection("users")
              .doc(req.query.userId as string)
              .collection("documents")
              .doc(req.query.documentId as string).update({
                UrlToTheDecryptedSource_TemporaryPublic: false
              });*/
            await updateDocument(req.query.userId, req.query.documentId, {
                UrlToTheDecryptedSource_TemporaryPublic: false
            });
        }
        console.log("setting the UrlToTheDecryptedSource_TemporaryPublic to false compeleted!!!");
        const file = FirebaseBucket.file(`${req.query.userId}/documents/${req.query.fileName}/thumbnail-document.crypted`);
        const [fileExists] = await file.exists();
        if (!fileExists || req.query.iv === undefined) {
            console.log('iv is not existing');
            return res.status(500).json({
                error: true,
                message: 'The thumbnail still don\'t exist'
            });
        }
        // Download the file directly into a buffer
        const encryptedBufferArray = await file.download();
        // console.log("encryptedBufferArray downloaded:", encryptedBufferArray);
        const encryptedBuffer = encryptedBufferArray[0];
        // console.log("encryptedBuffer:", encryptedBuffer);
        // Decrypt the buffer
        // console.log("req.body.iv:", req.query.iv);
        const iv = Buffer.from(req.query.iv, 'base64');
        const decipher = crypto.createDecipheriv(config.files.algorithm, buffer_key_base64, iv);
        let decryptedBuffer = decipher.update(encryptedBuffer);
        decryptedBuffer = Buffer.concat([decryptedBuffer, decipher.final()]);
        // when there is file it is generating the thumbnail, it is working good
        // await fs.writeFileSync('./assets/files-temp/thumbnail-test.jpg', decryptedBuffer);
        // Set the Content-Type header to tell the client it's an image
        // You'll need to know the original file type to set the correct header
        res.setHeader('Content-Type', 'image/jpeg');
        // console.log("decryptedBuffer:", decryptedBuffer);
        // Send the decrypted buffer back to the client
        return res.status(200).send(decryptedBuffer);
    }
    catch (error) {
        console.log("error loading the thumbnail:", error);
        return res.status(500).json({
            message: 'Error Loading the thumbnail',
            error: error
        });
    }
    /*return res.status(200).json({
      // body: req.query,
      userId: req.query.userId,
      fileName: req.query.fileName
    });*/
};
//# sourceMappingURL=crypting.js.map