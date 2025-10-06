// import bodyParser from 'body-parser';
import jscanify from 'jscanify';
import { createCanvas, loadImage } from 'canvas';
// import multer from 'multer';
import fs from 'fs';
/*export const fileForScanningBuffer = multer({
  storage: multer.memoryStorage()
});*/
let scanner;
let cv; // Declare a variable to hold the OpenCV object
// Instantiate the scanner and then load OpenCV
const tempScanner = new jscanify();
// Initialize the scanner with loadOpenCV, which gives us access to the cv object
tempScanner.loadOpenCV((loadedCv) => {
    cv = loadedCv;
    scanner = new jscanify();
    console.log('Jscanify scanner initialized and ready.');
});
const exampleDocumentForScanning = 'assets/images/camera-capture-692645512.jpg';
// const exampleDocumentForScanning = 'assets/images/example-for-scanning.jpg';
export const DocumentScanning = async (
// req: Request,
req, res, next) => {
    // const scanner = new jscanify();
    try {
        if (!req.file) {
            return res.status(400).json({
                message: 'No file uploaded.'
            });
        }
        /* it is saving the temporary file*/
        /**/ fs.writeFile(`assets/images/${req.file.originalname}`, req.file.buffer, (err) => {
            if (err) {
                console.log('Error uploading the file');
            }
            console.log('File is uploaded');
        });
        const imageBuffer = req.file.buffer;
        // live
        const image = await loadImage(imageBuffer);
        // testing
        // const image = await loadImage(exampleDocumentForScanning);
        console.log(`image.width:${image.width}, image.height:${image.height}`);
        // Convert the HTMLImageElement to a Canvas
        const canvas = createCanvas(image.width, image.height);
        const ctx = canvas.getContext('2d');
        ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
        // **Manual Conversion from Canvas to OpenCV Mat**
        // Get the pixel data from the canvas
        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        // Use cv.matFromImageData to create a Mat object
        const imageMat = cv.matFromImageData(imageData);
        // Now, pass the Mat object to the scanner
        const documentContour = scanner.findPaperContour(imageMat);
        if (!documentContour) {
            return res.status(404).json({
                message: 'No document-like object found in the image.'
            });
        }
        const cornerPoints = scanner.getCornerPoints(documentContour);
        cornerPoints.imageWidth = image.width;
        cornerPoints.imageHeight = image.height;
        res.status(200).json({
            documentContour: documentContour,
            cornerPoints: cornerPoints
        });
        // Use the found corner points to extract the straightened document
        /*const extractedCanvas = scanner.extractPaper(image, 800, 1000, cornerPoints);
    
        // Convert the resulting canvas to a buffer
        const outputBuffer = extractedCanvas.toBuffer('image/jpeg');
    
        // Send the processed image back to the client
        res.setHeader('Content-Type', 'image/jpeg');
        res.send(outputBuffer);*/
    }
    catch (error) {
        console.error('Error processing image:', error);
        res.status(500).json({
            message: 'Internal Server Error.',
            error: error,
        });
    }
};
//# sourceMappingURL=scanning.js.map