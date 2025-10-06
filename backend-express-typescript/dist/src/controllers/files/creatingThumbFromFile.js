import sharp from 'sharp';
// import PDFPoppler from 'pdf-poppler';
// import Poppler from 'pdf-poppler-js';
// import libre from 'node-libreoffice-convert';
import fs from 'fs';
import util from 'util';
import { exec } from 'child_process';
// promise should return: 
// error: ExecException | null, stdout: string, stderr: string
const execAsync = util.promisify(exec);
/**
 * for libreoffice-convert you need to install in the system: LibreOffice :), in digital ocean you shoudl install libre office too :)
 * libre was not working good
 */
// import libre from 'libreoffice-convert';
import path from 'path';
// libre.convertWithOptionsAsync = util.promisify(libre.convertWithOptions);
// convert.convert()
/**
 * For pdf2pic it should be installed:
 * GraphicsMagick
 * and
 * Ghostscript
 * Link with description for installint graphicsMagick and Ghostscript:
 * https://github.com/yakovmeister/pdf2image/blob/HEAD/docs/gm-installation.md
 * my windows system installation:
 * C:\Program Files\GraphicsMagick-1.3.45-Q16
 * Ghost folder:
 * C:\ghostpcl-9.52-win64 but this folder was not working, i went to install ghoscript and we have now program for it: C:\Program Files\gs\gs10.06.0 and it was working :)
 *
 * Don't forget for the express we will use DigitalOcean as hosting
 */
import { fromBuffer, fromPath } from 'pdf2pic';
import { checkFileTypeIfIsWordOrExcel } from '../../hooks/files.js';
const image_thumbnail_width = 400;
const image_thumbnail_height = 400;
export const GetThumbFromPDFFile = async (PDFBuffer) => {
    const options = {
        density: 100,
        // savePath: './assets/images', // Required, but the file won't be saved with this method
        format: 'jpg',
        size: `${image_thumbnail_width}x${image_thumbnail_height}`
    };
    // const PDF2Pic = (await import('pdf2pic')).default;
    // const pdf2pic = new PDF2Pic(options);
    // const pdf2pic = new PDF2Pic(options);
    // PDF2Pic.fromBase64().setOptions()
    // return null;
    const convert = await fromBuffer(PDFBuffer, options);
    // const convert = await fromPath(file.url, options);
    // return null;
    const result = await convert(1, { responseType: "buffer" });
    console.log("result 222:", result);
    console.log("result.buffer 333: ", result.buffer);
    return result.buffer;
};
export const CreateThumbFromFile = async (file) => {
    let thumbnailBuffer;
    if (file.mimetype.startsWith('image/')) {
        // creating thumbnail when the file is image
        try {
            thumbnailBuffer = await sharp(file.buffer)
                .resize(image_thumbnail_width, image_thumbnail_height) // Resize to 200x200
                .jpeg({ quality: 100 }) // Convert to JPEG format
                .toBuffer(); // Convert the processed image to a buffer
            return thumbnailBuffer;
        }
        catch (error) {
            console.log('Error creating thumbnail with sharp:', error);
            return null;
        }
    }
    else if (file.mimetype === 'application/pdf') {
        // official website for pdf2pic: https://www.npmjs.com/package/pdf2pic
        try {
            // 
            const thumbnailBuffer = await GetThumbFromPDFFile(file.buffer);
            return thumbnailBuffer;
        }
        catch (error) {
            console.log("generating thumnail from pdf have error:", error);
            return null;
        }
    }
    else if (checkFileTypeIfIsWordOrExcel(file) !== 'is-not-word-or-excel') {
        try {
            // here we do the thumbnail for word or excel
            // convert.convert()
            let convertedBuffer = null;
            /*await new Promise((resolve, reject) => {
      
              console.log('file for converting:', file);
      
              convert.convert(file.buffer, '.jpg', undefined, (err, result) => {
                if (err) return reject(err);
                console.log("result convert office:", result);
                convertedBuffer = result;
                resolve({});
              });
            });*/
            console.log("file.buffer for libre office 222:", file.buffer);
            let sofficePath = '';
            // for my local windows
            sofficePath = 'C:\\Program Files\\LibreOffice\\program\\soffice.exe';
            // sofficePath = ''; // here need to set the path for digital ocean
            const tempInputPath = `./assets/files-temp/${file.originalname}`;
            await fs.writeFileSync(tempInputPath, file.buffer);
            const tempDir = './assets/temp-convert/';
            const tempNewPDFCreatedPath = `${tempDir}${path.parse(file.originalname).name}.pdf`;
            const commandToConvertTheDocumentToPDF = `"${sofficePath}" --headless --convert-to pdf "${tempInputPath}" --outdir "${tempDir}"`;
            const { stdout, stderr } = await execAsync(commandToConvertTheDocumentToPDF);
            console.log(`After exce properties: stdout: ${stdout}, stderr:${stderr}`);
            const fileThumbnailPDF = await fs.readFileSync(tempNewPDFCreatedPath);
            await fs.unlinkSync(tempNewPDFCreatedPath);
            await fs.unlinkSync(tempInputPath);
            const thumbnailBuffer = await GetThumbFromPDFFile(fileThumbnailPDF);
            return thumbnailBuffer;
            /*if (convertedBuffer !== null && convertedBuffer !== undefined) {
              thumbnailBuffer = await sharp(convertedBuffer)
                .resize(image_thumbnail_width, image_thumbnail_height) // Resize to 200x200
                .jpeg({ quality: 100 }) // Convert to JPEG format
                .toBuffer(); // Convert the processed image to a buffer
              return thumbnailBuffer;
            }
            else {
              return null;
            }*/
            return null;
        }
        catch (error) {
            console.log('error converting microsopth document in thumbnail:', error);
            return null;
        }
    }
    return null;
};
//# sourceMappingURL=creatingThumbFromFile.js.map