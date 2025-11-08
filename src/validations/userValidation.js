import { Joi, Segments } from "celebrate"

export const updateUserDataSchema = {
	[Segments.QUERY]: Joi.object({
		firstName: Joi.string().min(2).max(32).required(),
		lastName: Joi.string().min(2).max(32).required(),
		phone: Joi.string()
			.regex(/^[0-9]{10,13}$/)
			.required(),
		city: Joi.string().required(),
		postalOffice: Joi.number().min(1).required(),
	}),
}
