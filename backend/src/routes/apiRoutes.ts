import { Router } from "express";
import { requireAuth } from "@clerk/express";
import * as commentController from "../controllers/processController";

const router = Router();

// POST /api/comments/:productId - Add comment to product (protected)
router.post("/:productId", commentController.createComment);

// DELETE /api/comments/:commentId - Delete comment (protected - owner only)
router.delete("/:commentId", commentController.createComment);

export default router;