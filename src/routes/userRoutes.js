import { Router } from "express"
import { authenticate } from "../middleware/authenticate.js"
import { updateUserAvatar } from "../controllers/userController.js"
import { upload } from "../middleware/multer.js"

const router = Router()

/**
 * @swagger
 * /users/me/avatar:
 *   patch:
 *     tags:
 *       - User Routes
 *     summary: Update current user's avatar
 *     description: Uploads a new avatar for the authenticated user. Replaces the previous avatar if it exists.
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               avatar:
 *                 type: string
 *                 format: binary
 *                 description: New avatar image file
 *     responses:
 *       200:
 *         description: Avatar updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 url:
 *                   type: string
 *                   description: URL of the uploaded avatar
 *       400:
 *         description: No file provided
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *       401:
 *         description: Unauthorized (user not authenticated)
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 */


router.patch(
	"/users/me/avatar",
	authenticate,
	upload.single("avatar"),
	updateUserAvatar
)

export default router
