import { Router } from "express";
import { multerMemoryStorage } from "../multer.js";
import { DeleteNotification, GetCountNotReadedNotifications, LoadTheNotifications, SendNotification, SetTheNotificationReaded } from "../controllers/notifications/crud.js";
import { verifyToken } from "./verifyToken.js";
// import { DemoUserController } from "../controllers/users/crud.js";

const routes = Router();
/*routes.get('/', ()=>{
  console.log('Demo files route testing...');
});
routes.get('/demo', DemoUserController);*/
routes.post(
  "/SendNotification",
  verifyToken,
  multerMemoryStorage.none(),
  SendNotification
);
routes.post(
  "/LoadTheNotifications",
  verifyToken,
  multerMemoryStorage.none(),
  LoadTheNotifications
);
routes.post(
  "/DeleteNotification",
  verifyToken,
  multerMemoryStorage.none(),
  DeleteNotification
);
routes.post(
  "/SetTheNotificationReaded",
  verifyToken,
  multerMemoryStorage.none(),
  SetTheNotificationReaded
);
routes.post(
  "/GetCountNotReadedNotifications",
  verifyToken,
  multerMemoryStorage.none(),
  GetCountNotReadedNotifications
);





export default routes;