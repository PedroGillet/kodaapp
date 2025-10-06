// import { Storage } from "@google-cloud/storage";
// import FirebaseAdmin from 'firebase-admin';
// import multer from 'multer';
// import path from 'path';
// import fs from 'fs';
// import pdftojson from 'pdf2json';
// import axios from 'axios';
// import sharp from 'sharp';
// import os from 'os';

// import crypto from 'crypto';


import type { NextFunction, Request, Response } from "express";
// import config from "../../config/config.js";
import { deleteDocument, deleteDocumentFolder, updateDocument } from "../../hooks/files.js";
import type { CustomRequest } from "../../interfaces/routes.js";
// import multer from 'multer';



/*const upload = multer({
  storage: multer.memoryStorage(), // Store the file in memory,
  limits: {
    fileSize: 15 * 1024 * 1024, // 15MB file size limit
  }
});*/

export const DemoFileController = (

  // req: Request,
  req: CustomRequest,
  res: Response,
  next: NextFunction

) => {

  console.log('Custom test controller from files crud :) ');
  // res.json({test:2});
  res.status(200).json({ message: 'File data sent successfully 5.' });
  // next();
}



/*export const AnalizeTheUploadedFile = async (

  req: Request,
  res: Response,
  next: NextFunction

) => {

  console.log('request analizing started 4');

  // analize the file
  const file = req.file;
  if (!file) {
    return res.status(400).json({ message: 'Not file uploaded' });
  }

  // console.log("file:", file);

  try {
    const fileMimeType = file.mimetype;
    let requestPayload;

    const generationConfig = {
      responseMimeType: "application/json",
      responseSchema: {
        type: "OBJECT",
        properties: {
          documentType: { type: "STRING" },
          dateIssued: { type: "STRING" },
          dateEnd: { type: "STRING" },
          summary: { type: "STRING" }
        }
      }
    };

    let filePath = file.path;
    const fileBuffer = file.buffer;
    console.log("file:", file);

    let tempFilePath;

    // --- New: Write the buffer to a temporary file if no path exists ---
    console.log("os.tmpdir():", os.tmpdir());
    if (!filePath && fileBuffer) {
      tempFilePath = path.join(os.tmpdir(), `temp-upload-${Date.now()}-${file.originalname}`);
      await fs.promises.writeFile(tempFilePath, fileBuffer);
      filePath = tempFilePath;
    }

    if (fileMimeType.startsWith('image/')) {
      try {
        // --- New: Resize the image before converting to Base64 ---
        let processedImageBuffer;
        if (filePath) {
          processedImageBuffer = await sharp(filePath).resize(500).toBuffer();
        } else {
          console.log('Processing file buffer');
          processedImageBuffer = await sharp(fileBuffer).resize(500).toBuffer();
        }
        const imageData = processedImageBuffer.toString('base64');
        console.log('End the sharp resizing script');


        requestPayload = {
          contents: [
            {
              parts: [
                { text: "Analyze this image. Identify the type of document, its issued date, and end date. If the information is not present, use 'N/A'. Provide a short summary of the document content as well." },
                { inlineData: { mimeType: fileMimeType, data: imageData } }
              ]
            }
          ],
          generationConfig
        };
      } catch (sharpError) {
        console.error('Error processing image with Sharp:', sharpError);
        return res.status(400).send('Error processing the image file. It may be corrupted or an unsupported format.');
      }
    }

    else if (fileMimeType === 'application/pdf') {
      // For PDFs, parse the text content with pdftojson.
      const pdfJson = await pdftojson(file.path);
      let textData = '';
      if (pdfJson && pdfJson.pages) {
        pdfJson.pages.forEach(page => {
          if (page.text) {
            textData += page.text + '\n';
          }
        });
      }
      requestPayload = {
        contents: [
          {
            parts: [
              { text: `Analyze the following document and identify the type of document, its issued date, and end date. If the information is not present, use 'N/A'. Provide a short summary of the document content as well.\n\n${textData}` }
            ]
          }
        ],
        generationConfig
      };
    } else {
      // For other file types, return an error.
      return res.status(400).send('Unsupported file type for analysis.');
    }

    // Make the API call to Gemini.
    const apiKey = config.google.gemini.key;
    const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-05-20:generateContent?key=${apiKey}`;

    console.log("Starting the contact with AI");
    const response = await axios.post(apiUrl, requestPayload, {
      headers: {
        'Content-Type': 'application/json'
      }
    });
    console.log('Ending the contact with AI');

    const analysis = response.data.candidates[0].content.parts[0].text;
    const parsedAnalysis = JSON.parse(analysis);
    return res.status(200).json(parsedAnalysis);

  } catch (error) {
    console.error('Error during file analysis:', error);
    res.status(500).json({ message: "An error occurred during file analysis." });
  } finally {
    // Clean up the temporary file.
    if (file.path) {
      fs.unlink(file.path, (err) => {
        if (err) console.error('Error deleting temporary file:');
      });
    }
  }



  // return res.status(200).json({message: "Request is finished"});

}*/


//DeleteDocument
/**
 * DeleteDocument will delete the document folder,
 * also will delete the document object from firebase database
 * @param req 
 * @param res 
 * @param next 
 */
export const DeleteDocument = async (

  // req: Request,
  req: CustomRequest,
  res: Response,
  next: NextFunction

) => {


  try {
    await deleteDocument(
      req.body.userId,
      req.body.documentId
    );
  }
  catch (error) {
    console.log('Delete document error:', error);
    return res.status(500).json({
      error: true,
      errorFromServer: error,
      message: 'Deleting document error'
    });
  }

  try {
    await deleteDocumentFolder(
      req.body.userId,
      req.body.fileName
    );
  }
  catch (errorDeletingFolder) {
    console.log('Delete document folder error:', errorDeletingFolder);
    return res.status(500).json({
      error: true,
      errorFromServer: errorDeletingFolder,
      message: 'Deleting document folder error'
    });
  }


  return res.status(200).json({
    success: true,
    message: 'Document is deleted',
    documentId: req.body.documentId,
    userId: req.body.userId
  });
}

export const SetDocumentOpened = async (

  // req: Request,
  req: CustomRequest,
  res: Response,
  next: NextFunction

) => {
  try {
    await updateDocument(req.body.userId, req.body.documentId, { opened: true });
    return res.status(200).json({
      success: true,
      message: `The Document ${req.body.documentId} from user ${req.body.userId} is set to be opened now :)`
    });
  }
  catch (error) {
    res.status(500).json({
      error: true,
      message: `The Document ${req.body.documentId} from user ${req.body.userId} can't be set to be opened :(, there is some error.`,
      errorFromService: error
    });
  }
}
