import { Schema, model } from "mongoose"

const goodSchema = new Schema(
	{
		name: {
			type: String,
			required: true,
		},
		category: {
			type: Schema.Types.ObjectId,
			required: true,
			ref: "Category",
		},
		small_text: {
			type: String,
			required: true,
		},
		colors: {
			type: [String],
			required: true,
		},
		sizes: {
			type: [String],
			required: true,
		},
		sex: {
			type: String,
			enum: ["male", "female", "unisex"],
			required: true,
		},
		description: {
			type: String,
			required: true,
		},
		price: {
			type: Number,
			required: true,
		},
		reviews: [
			{
				type: Schema.Types.ObjectId,
				ref: "Review",
			},
		],
		cover: {
			type: String,
			required: false,
			default:
				"https://res.cloudinary.com/dsbovd5fz/image/upload/v1762346739/Cover_eiuykj.png",
		},
	},
	{
		timestamps: true,
		versionKey: false,
	}
)

goodSchema.pre(["find", "findOne"], function (next) {
	this.populate("category", "name")
	next()
})

goodSchema.index(
	{ name: "text", small_text: "text", description: "text" },
	{
		name: "GoodTextIndex",
		weights: { name: 10, small_text: 8, description: 6 },
		default_language: "english",
	}
)

export const Good = model("Good", goodSchema)
