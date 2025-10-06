import { Router } from "express";
import { verifyToken } from "./verifyToken.js";
import { multerMemoryStorage } from "../multer.js";
import { AI_AskQuestionsAboutTheDocuments_Demo, AI_LoadAnswersForTheFiles, AICheckTheDocumentForDetails_Demo, AIGetInitialAnswers, AITestQuestionInit } from "../controllers/ai/index.js";
const routes = Router();
routes.get("/AICheckTheDocumentForDetails_Demo", AICheckTheDocumentForDetails_Demo);
routes.get("/AI_AskQuestionsAboutTheDocuments_Demo", AI_AskQuestionsAboutTheDocuments_Demo);
routes.get("/AITestQuestionInit", AITestQuestionInit);
routes.post('/AI_LoadAnswersForTheFiles', verifyToken, multerMemoryStorage.none(), AI_LoadAnswersForTheFiles);
routes.post('/AIGetInitialAnswers', verifyToken, multerMemoryStorage.none(), AIGetInitialAnswers);
export default routes;
//# sourceMappingURL=ai.js.map