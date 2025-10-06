import { Router } from "express";
import { AddChatItem } from "../controllers/chat/crud.js";
import { multerMemoryStorage } from "../multer.js";
import { verifyToken } from "./verifyToken.js";
const routes = Router();
routes.post("/AddChatItem", verifyToken, multerMemoryStorage.none(), AddChatItem);
export default routes;
//# sourceMappingURL=chat.js.map