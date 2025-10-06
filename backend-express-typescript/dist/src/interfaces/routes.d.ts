import type { Request } from 'express';
export interface CustomRequest extends Request<any, any, any, any> {
    file?: any;
    userUid?: string;
}
//# sourceMappingURL=routes.d.ts.map