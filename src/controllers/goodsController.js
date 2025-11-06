import createHttpError from "http-errors"
import { Good } from "../models/good.js"
import { Category } from "../models/category.js" // eslint-disable-line

export const getAllGoods = async (req, res) => {
	const {
		page = 1,
		perPage = 10,
		category,
		search,
		sex,
		price,
		color,
		sizes,
	} = req.query
	const skip = (page - 1) * perPage

	const goodQuery = Good.find()

	if (sex) {
		goodQuery.where("sex").equals(sex)
	}

	if (color) {
		goodQuery.in("colors", [color])
	}

	if (sizes) {
		goodQuery.in("sizes", sizes.split(","))
	}

	if (price) {
		const priceFrom = price.split(",")[0]
		const priceTo = price.split(",")[1]
		goodQuery.where("price").gte(priceFrom).lte(priceTo)
	}

	if (search) {
		goodQuery.where({ $text: { $search: search } })
	}

	if (category) {
		goodQuery.where("category").equals(category)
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
