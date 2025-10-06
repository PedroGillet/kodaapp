import type { NextFunction, Response } from "express";
import type { CustomRequest } from "../../interfaces/routes.js";
export declare const LoadTheCategories: (req: CustomRequest, res: Response, next: NextFunction) => Promise<void>;
export declare const CreateDocumentCategory: (req: CustomRequest, res: Response, next: NextFunction) => Promise<void>;
export declare const AddCategoryToDocument: (req: CustomRequest, res: Response, next: NextFunction) => Promise<void>;
//# sourceMappingURL=categories.d.ts.map