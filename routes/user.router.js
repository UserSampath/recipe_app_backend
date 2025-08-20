import express from "express";
const router = express.Router();
import userController from "./../controllers/user.controller.js";

router.post("/register", userController.registerUser);
router.post("/login", userController.userLogin);
router.get("/getUser/:id", userController.getUserById);


export default router;
