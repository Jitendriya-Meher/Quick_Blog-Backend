import express from "express";
import { adminLogin, approvedCommentById, deleteCommentById, getAllBlogAdmin, getAllCommentsAdmin, getDashboard } from "../controllers/adminController.js";
import auth from "../middleware/auth.js";

const adminRouter = express.Router();

adminRouter.post("/login", adminLogin);
adminRouter.post("/comments",auth, getAllCommentsAdmin);
adminRouter.get("/blogs", auth, getAllBlogAdmin);
adminRouter.post("/delete-comment", auth, deleteCommentById);
adminRouter.post("/approve-comment", auth, approvedCommentById);
adminRouter.get("/dashboard", auth, getDashboard);

export default adminRouter;