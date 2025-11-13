import createHttpError from "http-errors"
import { Good } from "../models/good.js"
import { Category } from "../models/category.js"
import { Feedback } from "../models/feedback.js"

export async function getAllGoods(req, res) {
	const {
		page = 1,
		perPage = 8,
		category,
		search,
		gender,
		price,
		color,
		sizes,
		sort,
	} = req.query
	const skip = (page - 1) * perPage

	const goodQuery = Good.find()

	if (gender) {
		goodQuery.where("gender").equals(gender)
	}

	if (color) {
		goodQuery.in("colors", color)
	}

	if (sizes) {
		goodQuery.in("sizes", sizes.split(","))
	}

	if (price) {
		const priceFrom = price.split(",")[0]
		const priceTo = price.split(",")[1]
		if (priceFrom > 19999 || priceFrom < 0) {
			throw createHttpError(
				400,
				"price from must be not less than 0 or larger than 19999"
			)
		}
		if (priceTo > 20000 || priceFrom < 1) {
			throw createHttpError(
				400,
				"price to must be not less than 1 or larger than 20000"
			)
		}
		goodQuery.where("price.value").gte(priceFrom).lte(priceTo)
	}

	if (search) {
		goodQuery.where({ $text: { $search: search } })
	}

	if (category) {
		goodQuery.where("category").equals(category)
	}

	if (sort) {
		goodQuery.sort({ stars: "desc", feedbacks: "desc" })
	}

	const [totalGoods, goods] = await Promise.all([
		goodQuery.clone().countDocuments(),
		goodQuery.skip(skip).limit(perPage),
	])

	const totalPages = Math.ceil(totalGoods / perPage)
	res.status(200).json({
		page,
		perPage,
		totalGoods,
		totalPages,
		goods,
	})
}

export const getGoodById = async (req, res) => {
	const { goodId } = req.params

	const good = await Good.findOne({
		_id: goodId,
	})

	if (!good) {
		throw createHttpError(404, "Good not found")
	}

	res.status(200).json(good)
}

export const getCategories = async (req, res) => {
	const { page = 1, perPage = 6 } = req.query
	const skip = (page - 1) * perPage

	const categoryQuery = Category.find()

	const [totalCategories, categories] = await Promise.all([
		categoryQuery.clone().countDocuments(),
		categoryQuery.skip(skip).limit(perPage),
	])

	const totalPages = Math.ceil(totalCategories / perPage)
	res.status(200).json({
		page,
		perPage,
		totalCategories,
		totalPages,
		categories,
	})
}

export const getFeedbacks = async (req, res) => {
	const { page = 1, perPage = 6, goodId } = req.query
	const skip = (page - 1) * perPage

	const feedbackQuery = Feedback.find()

	if (goodId) {
		feedbackQuery.where("goodId").equals(goodId)
	}

	feedbackQuery.populate("goodId", "name")

	const [totalFeedbacks, feedbacks] = await Promise.all([
		feedbackQuery.clone().countDocuments(),
		feedbackQuery.skip(skip).limit(perPage),
	])

	const totalPages = Math.ceil(totalFeedbacks / perPage)
	res.status(200).json({
		page,
		perPage,
		totalFeedbacks,
		totalPages,
		feedbacks,
	})
}

export const createFeedback = async (req, res) => {
	const { author, description, rate, goodId } = req.body

	const date = new Date().toISOString().split("T")[0]

	const feedback = await Feedback.create({
		author,
		date,
		description,
		rate,
		goodId,
	})

	res.status(201).json(feedback)
}
