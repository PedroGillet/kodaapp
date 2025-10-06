import crypto from 'crypto';
import { FirebaseBucket, FirebaseStorage, FirestoreDB } from "../firebase.js";
import { Firebase_DeleteDoc, Firebase_GetDoc, Firebase_UpdateDoc } from "./firebase.js";
import config from '../config/config.js';
export const buffer_key_base64 = Buffer.from(config.files.CKEY, 'base64');
/**
 * Function to get MIME type by file extension.
 * @param {string} filename - The name of the file (e.g., 'document.pdf').
 * @returns {string|null} The MIME type string, or null if not found.
 */
export const getMimeTypeByExtension = (filename) => {
    // 1. Define the lookup map
    const mimeMap = {
        // Text/HTML/Code
        '.html': 'text/html',
        '.css': 'text/css',
        '.js': 'application/javascript',
        '.json': 'application/json',
        '.xml': 'application/xml',
        '.txt': 'text/plain',
        // Images
        '.png': 'image/png',
        '.jpg': 'image/jpeg',
        '.jpeg': 'image/jpeg',
        '.gif': 'image/gif',
        '.svg': 'image/svg+xml',
        '.webp': 'image/webp',
        // Audio/Video
        '.mp3': 'audio/mpeg',
        '.mp4': 'video/mp4',
        // Documents
        '.pdf': 'application/pdf',
        '.doc': 'application/msword',
        '.docx': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        '.xls': 'application/vnd.ms-excel',
        '.xlsx': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        '.zip': 'application/zip'
    };
    // 2. Extract the extension (including the dot)
    const lastDot = filename.lastIndexOf('.');
    if (lastDot === -1) {
        return null; // No extension found
    }
    const extension = filename.substring(lastDot).toLowerCase();
    // 3. Return the MIME type from the map
    return mimeMap[extension] || 'application/octet-stream'; // Default to a generic binary type
};
const docTypes = [
    'application/msword', // .doc
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document', // .docx
];
const excelTypes = [
    'application/vnd.ms-excel', // .xls
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', // .xlsx
];
export const checkFileTypeIfIsWordOrExcel = (file) => {
    // Check MIME type for a reliable check
    const isDoc = docTypes.includes(file.mimetype);
    const isExcel = excelTypes.includes(file.mimetype);
    // Check file extension as a fallback
    const ext = file.originalname.split('.').pop().toLowerCase();
    const isDocExt = ['doc', 'docx'].includes(ext);
    const isExcelExt = ['xls', 'xlsx'].includes(ext);
    if (isDoc || isDocExt) {
        return 'word';
    }
    if (isExcel || isExcelExt) {
        return 'excel';
    }
    return 'is-not-word-or-excel';
};
export const getDocument = async (userId, documentId) => {
    /*const documentSnap = await FirestoreDB
      .collection("users")
      .doc(userId)
      .collection("documents")
      .doc(documentId).get();
    const document = documentSnap.data();
    return document;*/
    const document = await Firebase_GetDoc(userId, "documents", documentId);
    return document;
};
export const updateDocument = async (userId, documentId, additionalData) => {
    /*await FirestoreDB
      .collection("users")
      .doc(userId)
      .collection("documents")
      .doc(documentId).update(additionalData);*/
    await Firebase_UpdateDoc(userId, "documents", documentId, additionalData);
    return null;
};
export const deleteDocument = async (userId, documentId) => {
    /*await FirestoreDB
      .collection("users")
      .doc(userId)
      .collection("documents")
      .doc(documentId).delete();*/
    await Firebase_DeleteDoc(userId, "documents", documentId);
};
export const deleteDocumentFolder = async (userId, fileName) => {
    // example path: /keUF1mZJ9WgpObDB3J1TWIVcz2j1/documents/1758351895291-15MbSamplePdfFile.pdf
    await FirebaseBucket.deleteFiles({
        prefix: `/${userId}/documents/${fileName}`
    });
};
export const getDecryptedDocument = async (userId, document) => {
    try {
        // FirebaseStorage.bucket().file().
        // FirebaseBucket.file()
        const file = FirebaseBucket.file(`${userId}/documents/${document.fileName}/document.crypted`);
        const [fileExists] = await file.exists();
        if (!fileExists || document.iv === undefined || document.iv === "") {
            console.log("getDecryptedDocument results with null, document don't exist");
            return {
                error: true,
                buffer: null,
            };
        }
        // Download the file directly into a buffer
        const encryptedBufferArray = await file.download();
        // console.log("encryptedBufferArray downloaded:", encryptedBufferArray);
        const encryptedBuffer = encryptedBufferArray[0];
        console.log(`config.files.algorithm:${config.files.algorithm}, document.iv:${document.iv}`);
        const iv = Buffer.from(document.iv, 'base64');
        const decipher = crypto.createDecipheriv(config.files.algorithm, buffer_key_base64, iv);
        let decryptedBuffer = decipher.update(encryptedBuffer);
        decryptedBuffer = Buffer.concat([decryptedBuffer, decipher.final()]);
        return {
            buffer: decryptedBuffer,
            mimeType: getMimeTypeByExtension(document.fileName)
        };
    }
    catch (error) {
        console.log("getDecryptedDocument result with system error:");
        console.log(error);
        return {
            error: true,
            errorFromServer: error,
            buffer: null,
        };
    }
};
//# sourceMappingURL=files.js.map