import { Router } from "express"
import { getAllGoods, getGoodById } from "../controllers/goodsController.js"
import {
	getAllGoodsSchema,
	goodIdSchema,
} from "../validations/goodsValidation.js"
import { celebrate } from "celebrate"

const router = Router()

/**
 * @swagger
 * /goods:
 *   get:
 *     tags:
 *        - Goods Routes
 *     summary: Get a list of goods
 *     description: Returns a list of goods with filtering and pagination
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           minimum: 1
 *           default: 1
 *         description: Page number
 *       - in: query
 *         name: perPage
 *         schema:
 *           type: integer
 *           minimum: 5
 *           maximum: 20
 *           default: 8
 *         description: Number of goods per page
 *       - in: query
 *         name: category
 *         schema:
 *           type: string
 *         description: Filter by category (ObjectId or name)
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *         description: Search query by name or description of the good
 *       - in: query
 *         name: sex
 *         schema:
 *           type: string
 *           enum: [male, female, unisex]
 *         description: Filter by sex
 *       - in: query
 *         name: price
 *         schema:
 *           type: string
 *         description: 'Price range in format: min,max'
 *       - in: query
 *         name: color
 *         schema:
 *           type: string
 *         description: Color of the good
 *       - in: query
 *         name: sizes
 *         schema:
 *           type: string
 *         description: 'Sizes of the good separated by commas, e.g., S,M,L'
 *     responses:
 *       200:
 *         description: List of goods with pagination
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 page:
 *                   type: integer
 *                 perPage:
 *                   type: integer
 *                 totalGoods:
 *                   type: integer
 *                 totalPages:
 *                   type: integer
 *                 goods:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       _id:
 *                         type: string
 *                       name:
 *                         type: string
 *                       category:
 *                         type: string
 *                       colors:
 *                         type: array
 *                         items:
 *                           type: string
 *                       sizes:
 *                         type: array
 *                         items:
 *                           type: string
 *                       sex:
 *                         type: string
 *                         enum: [male, female, unisex]
 *                       description:
 *                         type: string
 *                       price:
 *                         type: number
 *                       cover:
 *                         type: string
 */

router.get("/goods", celebrate(getAllGoodsSchema), getAllGoods)

/**
 * @swagger
 * /goods/{goodId}:
 *   get:
 *     tags:
 *         - Goods Routes
 *     summary: Get a single good by ID
 *     description: Returns a single good by its identifier
 *     parameters:
 *       - in: path
 *         name: goodId
 *         required: true
 *         schema:
 *           type: string
 *         description: Identifier of the good (ObjectId)
 *     responses:
 *       200:
 *         description: Good data
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 _id:
 *                   type: string
 *                 name:
 *                   type: string
 *                 category:
 *                   type: string
 *                 colors:
 *                   type: array
 *                   items:
 *                     type: string
 *                 sizes:
 *                   type: array
 *                   items:
 *                     type: string
 *                 sex:
 *                   type: string
 *                   enum: [male, female, unisex]
 *                 description:
 *                   type: string
 *                 price:
 *                   type: number
 *                 cover:
 *                   type: string
 *       404:
 *         description: Good not found
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 */

router.get("/goods/:goodId", celebrate(goodIdSchema), getGoodById)

export default router
