import type { Request } from 'express';
// import { File } from 'multer'; // Assuming you have @types/multer installed

// The interface takes a generic type T, which will be the type of the body.
// It extends Request<Params, ResBody, T, ReqQuery>
// We use 'any' for the parts we don't care about typing (Params, ResBody, ReqQuery)
// and use T for the ReqBody position.
export interface CustomRequest extends Request<any, any, any, any> {
  file?: any,

  // for verification of the token
  userUid?: string
}