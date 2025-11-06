import { celebrate } from "celebrate"
import { Router } from "express"
import {
	loginUserSchema,
	registerUserSchema,
	requestResetEmailSchema,
	resetPasswordSchema,
} from "../validations/authValidation.js"
import {
	getCurrentUser,
	loginUser,
	logoutUser,
	refreshUserSession,
	registerUser,
	requestResetEmail,
	resetPassword,
} from "../controllers/authController.js"
import { authenticate } from "../middleware/authenticate.js"

const router = Router()

/**
 * @swagger
 * components:
 *   schemas:
 *     User:
 *       type: object
 *       properties:
 *         _id:
 *           type: string
 *           description: User ID
 *         name:
 *           type: string
 *           description: Full name of the user
 *         phone:
 *           type: string
 *           description: Phone number
 *         avatar:
 *           type: string
 *           description: URL of the user's avatar
 *         avatar_id:
 *           type: string
 *           description: Cloudinary ID of the avatar
 *         createdAt:
 *           type: string
 *           format: date-time
 *           description: Date when the user was created
 *         updatedAt:
 *           type: string
 *           format: date-time
 *           description: Date when the user was last updated
 */

/**
 * @swagger
 * /auth/register:
 *   post:
 *     tags:
 *       - Auth Routes
 *     summary: Register a new user
 *     description: Creates a new user account with name, phone, and password
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - phone
 *               - password
 *             properties:
 *               name:
 *                 type: string
 *                 maxLength: 32
 *                 description: Full name of the user
 *               phone:
 *                 type: string
 *                 pattern: '^[0-9]{10}$'
 *                 description: Phone number with 10 digits
 *               password:
 *                 type: string
 *                 minLength: 8
 *                 maxLength: 64
 *                 description: "User password between 8 to 64 char."
 *     responses:
 *       201:
 *         description: User registered successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/User'
 *       400:
 *         description: User already exists
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 */

/**
 * @swagger
 * /auth/login:
 *   post:
 *     tags:
 *       - Auth Routes
 *     summary: Login user
 *     description: Authenticates user with phone and password
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - phone
 *               - password
 *             properties:
 *               phone:
 *                 type: string
 *               password:
 *                 type: string
 *                 description: "User password between 8 to 64 char."
 *     responses:
 *       200:
 *         description: User logged in successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/User'
 *       401:
 *         description: Invalid credentials
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 */

/**
 * @swagger
 * /auth/logout:
 *   post:
 *     tags:
 *       - Auth Routes
 *     summary: Logout user
 *     description: Logs out the user and deletes session cookies
 *     responses:
 *       204:
 *         description: Logged out successfully
 */

/**
 * @swagger
 * /auth/refresh:
 *   get:
 *     tags:
 *       - Auth Routes
 *     summary: Refresh user session
 *     description: Refreshes the user session using refresh token
 *     responses:
 *       200:
 *         description: Session refreshed successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *       401:
 *         description: Session not found or expired
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 */

/**
 * @swagger
 * /auth/me:
 *   get:
 *     tags:
 *       - Auth Routes
 *     summary: Get current user
 *     description: Returns the currently authenticated user
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Current user data
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/User'
 *       401:
 *         description: Unauthorized
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 */

/**
 * @swagger
 * /auth/request-reset-email:
 *   post:
 *     tags:
 *       - Auth Routes
 *     summary: Request password reset email
 *     description: Sends a password reset email if user exists
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *             properties:
 *               email:
 *                 type: string
 *                 format: email
 *     responses:
 *       200:
 *         description: Email sent if user exists
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *       404:
 *         description: User not found
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 */

/**
 * @swagger
 * /auth/reset-password:
 *   post:
 *     tags:
 *       - Auth Routes
 *     summary: Reset user password
 *     description: Resets user password using token sent via email
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - password
 *               - token
 *             properties:
 *               password:
 *                 type: string
 *                 minLength: 8
 *                 maxLength: 64
 *                 description: "User password between 8 to 64 char."
 *               token:
 *                 type: string
 *     responses:
 *       200:
 *         description: Password reset successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *       401:
 *         description: Invalid or expired token
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *       404:
 *         description: User not found
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 */


router.post("/auth/register", celebrate(registerUserSchema), registerUser)
router.post("/auth/login", celebrate(loginUserSchema), loginUser)
router.post("/auth/logout", logoutUser)
router.get("/auth/refresh", refreshUserSession)
router.get("/auth/me", authenticate, getCurrentUser)
router.post(
	"/auth/request-reset-email",
	celebrate(requestResetEmailSchema),
	requestResetEmail
)
router.post(
	"/auth/reset-password",
	celebrate(resetPasswordSchema),
	resetPassword
)

export default router
