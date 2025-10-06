import { Router } from "express";
import {
  // AnalizeTheUploadedFile, 
  // CreateThumbnailForAFile, 
  DeleteDocument,
  DemoFileController,
  SetDocumentOpened,
  // UploadDocumentToFirebase 
} from "../controllers/files/crud.js";
// import multer from 'multer';
import { AlgoliaLoadCountNewDocuments, AlgoliaLoadFiles, LoadAlgoliaTheCountOfTheDocumentsThatShouldRenew } from "../controllers/files/algolia.js";
import {
  DocumentScanning,
  // fileForScanningBuffer 
} from "../controllers/files/scanning.js";
import {
  ExpressCryptAndUploadTheFile,
  GetTemporaryFileURLToken,
  GetTheFile,
  // GetTheThumbnail 
} from "../controllers/files/crypting.js";
import { verifyToken } from "./verifyToken.js";
import { multerMemoryStorage } from "../multer.js";
import { AddCategoryToDocument, CreateDocumentCategory, LoadTheCategories } from "../controllers/files/categories.js";
// import { AI_AskQuestionsAboutTheDocuments_Demo, AI_LoadAnswersForTheFiles, AICheckTheDocumentForDetails_Demo } from "../controllers/files/aianalize.js";

const routes = Router();
routes.get('/', () => {
  console.log('Demo files route testing...');
});
routes.get('/demo2', DemoFileController);
routes.post('/demo2', DemoFileController);
// routes.post()

/**
 * Each route that need single file, we need multerMemoryStorage to hold the file
 */
/*const multerMemoryStorage = multer({
  storage: multer.memoryStorage()
});*/
// multerMemoryStorage



/*routes.post(
  "/UploadDocumentToFirebase",
  verifyToken,
  multerMemoryStorage.single('document'),
  UploadDocumentToFirebase
);
routes.post(
  '/CreateThumbnailForAFile',
  verifyToken,
  multerMemoryStorage.single('document'),
  CreateThumbnailForAFile
);
routes.post(
  '/AnalizeTheUploadedFile',
  verifyToken,
  multerMemoryStorage.single('document'),
  AnalizeTheUploadedFile
);*/
/*routes.get(
  '/AnalizeTheUploadedFile',
  verifyToken,
  // multerMemoryStorage.single('document'),
  AnalizeTheUploadedFile
);*/
routes.post(
  '/DocumentScanning',
  verifyToken,
  multerMemoryStorage.single('CameraCaptureForScanning'),
  DocumentScanning
);
// when we use form data, to get the post variable we must set upload, now we don't have file so we set multerMemoryStorage.none :)
routes.post(
  '/AlgoliaLoadFiles',
  verifyToken,
  multerMemoryStorage.none(),
  AlgoliaLoadFiles
);
routes.post(
  '/AlgoliaLoadCountNewDocuments',
  verifyToken,
  multerMemoryStorage.none(),
  AlgoliaLoadCountNewDocuments
);
routes.post(
  '/LoadAlgoliaTheCountOfTheDocumentsThatShouldRenew',
  verifyToken,
  multerMemoryStorage.none(),
  LoadAlgoliaTheCountOfTheDocumentsThatShouldRenew
);
// routes.get("/UploadDocumentToFirebase", UploadDocumentToFirebase);
routes.post(
  '/ExpressCryptAndUploadTheFile',
  verifyToken,
  multerMemoryStorage.single('file'),
  // when file is attached we can't use multerMemoryStorage.none()
  // multerMemoryStorage.none(),
  ExpressCryptAndUploadTheFile
);
routes.post(
  '/GetTemporaryFileURLToken',
  verifyToken,
  multerMemoryStorage.none(),
  GetTemporaryFileURLToken
);
routes.post(
  '/DeleteDocument',
  verifyToken,
  multerMemoryStorage.none(),
  DeleteDocument
);
routes.post(
  '/SetDocumentOpened',
  verifyToken,
  multerMemoryStorage.none(),
  SetDocumentOpened
);







routes.get(
  '/GetTheFile',
  GetTheFile
);
/*routes.get(
  '/GetTheThumbnail',
  // when we use form data, to get the post variable we must set upload, now we don't have file so we set multerMemoryStorage.none :)
  // multerMemoryStorage.none(),
  GetTheThumbnail
);*/
/*routes.post(
  '/GetTheFile',
  // when we use form data, to get the post variable we must set upload, now we don't have file so we set multerMemoryStorage.none :)
  multerMemoryStorage.none(),
  GetTheFile
);*/



routes.post(
  '/LoadTheCategories',
  verifyToken,
  multerMemoryStorage.none(),
  LoadTheCategories
);
routes.post(
  '/CreateDocumentCategory',
  verifyToken,
  multerMemoryStorage.none(),
  CreateDocumentCategory
);
routes.post(
  '/AddCategoryToDocument',
  verifyToken,
  multerMemoryStorage.none(),
  AddCategoryToDocument
);



export default routes;