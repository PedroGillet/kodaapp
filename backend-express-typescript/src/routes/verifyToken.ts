// This is the middleware you provided. It checks for the "Bearer" token
import type { NextFunction, Request, Response } from "express";
import { FirebaseAuth } from "../firebase.js";
import type { CustomRequest } from "../interfaces/routes.js";

// in the Authorization header and verifies it with Firebase.
export const verifyToken = async (

  //req: Request, 
  req: CustomRequest,
  res: Response,
  next: NextFunction

) => {

  // 1. Check for the Authorization header
  const authHeader = req.headers.authorization;
  if (!authHeader) {
    // return res.status(401).send('Unauthorized: No Authorization header provided.');
    return res.status(401).json({
      'error': '!authHeader',
      'message': 'Unauthorized: No Authorization header provided.'
    })
  }

  // 2. Check for the "Bearer " prefix and extract the token
  const tokenParts = authHeader.split(' ');
  if (tokenParts.length !== 2 || tokenParts[0] !== 'Bearer') {
    // return res.status(401).send('Unauthorized: Invalid Authorization header format.');
    return res.status(401).json({
      error: `tokenParts.length !== 2 || tokenParts[0] !== 'Bearer'`,
      message: 'Unauthorized: Invalid Authorization header format.'
    });
  }

  const idToken = tokenParts[1];
  if (idToken === undefined) return;
  // if(req.userUid===undefined)return;

  // 3. Verify the token with Firebase Admin SDK
  try {
    // FirebaseAuth.verifyIdToken()
    const decodedToken = await FirebaseAuth.verifyIdToken(idToken);
    // console.log("decodedToken:", decodedToken);
    req.userUid = decodedToken.uid;
    next();
  } catch (error) {
    console.error('Error verifying Firebase ID token:', error);
    // res.status(401).send('Unauthorized: Invalid token.');
    res.status(401).json({
      error: 'other error',
      errorFromCatch: error,
      message: 'Unauthorized: Invalid token.'
    });
  }
};