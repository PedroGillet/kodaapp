export declare const buffer_key_base64: Buffer<ArrayBuffer>;
/**
 * Function to get MIME type by file extension.
 * @param {string} filename - The name of the file (e.g., 'document.pdf').
 * @returns {string|null} The MIME type string, or null if not found.
 */
export declare const getMimeTypeByExtension: (filename: string) => any;
export declare const checkFileTypeIfIsWordOrExcel: (file: any) => "word" | "excel" | "is-not-word-or-excel";
export declare const getDocument: (userId: string, documentId: string) => Promise<FirebaseFirestore.DocumentData | undefined>;
export declare const updateDocument: (userId: string, documentId: string, additionalData: any) => Promise<null>;
export declare const deleteDocument: (userId: string, documentId: string) => Promise<void>;
export declare const deleteDocumentFolder: (userId: string, fileName: string) => Promise<void>;
export declare const getDecryptedDocument: (userId: string, document: {
    fileName: string;
    iv: string;
}) => Promise<{
    error: boolean;
    buffer: null;
    mimeType?: never;
    errorFromServer?: never;
} | {
    buffer: Buffer<ArrayBufferLike>;
    mimeType: any;
    error?: never;
    errorFromServer?: never;
} | {
    error: boolean;
    errorFromServer: unknown;
    buffer: null;
    mimeType?: never;
}>;
//# sourceMappingURL=files.d.ts.map