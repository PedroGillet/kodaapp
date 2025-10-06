import type { NextFunction, Response } from "express";
import type { CustomRequest } from "../../interfaces/routes.js";
export declare const SendNotification: (req: CustomRequest, res: Response, next: NextFunction) => Promise<Response<any, Record<string, any>>>;
export declare const LoadTheNotifications: (req: CustomRequest, res: Response, next: NextFunction) => Promise<Response<any, Record<string, any>>>;
export declare const DeleteNotification: (req: CustomRequest, res: Response, next: NextFunction) => Promise<Response<any, Record<string, any>>>;
export declare const SetTheNotificationReaded: (req: CustomRequest, res: Response, next: NextFunction) => Promise<Response<any, Record<string, any>>>;
export declare const GetCountNotReadedNotifications: (req: CustomRequest, res: Response, next: NextFunction) => Promise<Response<any, Record<string, any>> | undefined>;
//# sourceMappingURL=crud.d.ts.map