import { Joi, Segments } from "celebrate"

export const updateUserDataSchema = {
	[Segments.QUERY]: Joi.object({
		firstName: Joi.string().min(2).max(32),
		lastName: Joi.string().min(2).max(32),
		phone: Joi.string().regex(/^[0-9]{10,13}$/),
		city: Joi.string(),
		postalOffice: Joi.number().min(1),
	}),
}
