import { Schema, model } from "mongoose"

const goodSchema = new Schema(
	{
		name: {
			type: String,
			required: true,
		},
		image: {
			type: String,
			required: false,
			default:
				"https://res.cloudinary.com/dsbovd5fz/image/upload/v1762346739/Cover_eiuykj.png",
		},
		category: {
			type: Schema.Types.ObjectId,
			required: true,
			ref: "Category",
		},
		prevDescription: {
			type: String,
			required: true,
		},
		colors: {
			type: [String],
			enum: ["white", "black", "grey", "blue", "green", "red", "pastel"],
			required: true,
		},
		sizes: {
			type: [String],
			enum: ["XXS", "XS", "S", "M", "L", "XL", "XXL"],
			required: true,
		},
		gender: {
			type: String,
			enum: ["men", "women", "unisex"],
			required: true,
		},
		description: {
			type: String,
			required: true,
		},
		price: {
			value: {
				type: Number,
				required: true,
				min: 0,
			},
			currency: {
				type: String,
				enum: ["грн"],
				default: "грн",
			},
		},
		feedbacks: [
			{
				type: Schema.Types.ObjectId,
				ref: "Feedback",
			},
		],
		characteristics: [
			{
				type: String,
			},
		],
	},
	{
		timestamps: true,
		versionKey: false,
	}
)

goodSchema.pre(["find", "findOne"], function (next) {
	this.populate("category", "name")
	this.populate("feedbacks", "rate author description date")
	next()
})

goodSchema.index(
	{ name: "text", prevDescription: "text", description: "text" },
	{
		name: "GoodTextIndex",
		weights: { name: 10, prevDescription: 8, description: 6 },
		default_language: "english",
	}
)

export const Good = model("Good", goodSchema)
