import { Router } from "express";
import { GetUserDetails, UpdateTheDetails } from "../controllers/users/crud.js";
import { multerMemoryStorage } from "../multer.js";
import { verifyToken } from "./verifyToken.js";
// import { DemoUserController } from "../controllers/users/crud.js";
const routes = Router();
routes.get('/', (res, req) => {
    console.log('Demo files route testing...');
    req.status(200).json({
        message: "It is working good :)"
    });
});
// routes.get('/demo', DemoUserController);
routes.post("/GetUserDetails", verifyToken, multerMemoryStorage.none(), GetUserDetails);
routes.post("/UpdateTheDetails", verifyToken, multerMemoryStorage.single("file"), UpdateTheDetails);
export default routes;
//# sourceMappingURL=users.js.map