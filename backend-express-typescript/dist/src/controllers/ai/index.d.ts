import type { NextFunction, Response } from "express";
import type { CustomRequest } from "../../interfaces/routes.js";
export declare const AICheckTheDocumentForDetails_Demo: (req: CustomRequest, res: Response, next: NextFunction) => Promise<Response<any, Record<string, any>>>;
export declare const AI_AskQuestionsAboutTheDocuments_Demo: (req: CustomRequest, res: Response, next: NextFunction) => Promise<Response<any, Record<string, any>>>;
/**
 * This action will use gemini and will analize the files
 * @param req
 * @param res
 * @param next
 */
export declare const AI_LoadAnswersForTheFiles: (req: CustomRequest, res: Response, next: NextFunction) => Promise<Response<any, Record<string, any>>>;
export declare const AITestQuestionInit: (req: CustomRequest, res: Response, next: NextFunction) => Promise<Response<any, Record<string, any>>>;
export declare const AIGetInitialAnswers: (req: CustomRequest, res: Response, next: NextFunction) => Promise<Response<any, Record<string, any>>>;
//# sourceMappingURL=index.d.ts.map