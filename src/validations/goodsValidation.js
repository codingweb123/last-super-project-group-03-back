import { Joi, Segments } from "celebrate"
import { isValidObjectId } from "mongoose"

export const objectIdValidator = (value, helpers) => {
	return !isValidObjectId(value) ? helpers.message("Invalid id format") : value
}

export const goodIdSchema = {
	[Segments.PARAMS]: Joi.object({
		goodId: Joi.string().custom(objectIdValidator).required(),
	}),
}

export const getAllGoodsSchema = {
	[Segments.QUERY]: Joi.object({
		category: Joi.string(),
		page: Joi.number().integer().min(1).default(1),
		perPage: Joi.number().integer().min(5).max(20).default(8),
		search: Joi.string().trim().allow(""),
		gender: Joi.string().valid("men", "women", "unisex"),
		price: Joi.string(),
		color: Joi.string(),
		sizes: Joi.string(),
	}),
}

export const getCategoriesSchema = {
	[Segments.QUERY]: Joi.object({
		page: Joi.number().integer().min(1).default(1),
		perPage: Joi.number().integer().min(4).max(20).default(4),
	}),
}

export const getFeedbacksSchema = {
	[Segments.QUERY]: Joi.object({
		page: Joi.number().integer().min(1).default(1),
		perPage: Joi.number().integer().min(6).max(20).default(6),
		goodId: Joi.string().custom(objectIdValidator),
	}),
}

export const createFeedbackSchema = {
	[Segments.BODY]: Joi.object({
		page: Joi.number().integer().min(1).default(1),
		perPage: Joi.number().integer().min(6).max(20).default(6),
		goodId: Joi.string().custom(objectIdValidator),
	}),
}
