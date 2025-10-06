import multer from 'multer';
/**
 * Each route that need single file, we need multerMemoryStorage to hold the file
 */
export const multerMemoryStorage = multer({
    storage: multer.memoryStorage(),
    limits: {
        fileSize: 15 * 1024 * 1024, // 15MB file size limit
    }
});
//# sourceMappingURL=multer.js.map