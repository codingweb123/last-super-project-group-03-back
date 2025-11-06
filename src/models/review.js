import { Schema, model } from "mongoose"

const reviewSchema = new Schema(
	{
		name: {
			type: String,
			required: true,
			trim: true,
		},
		text: {
			type: String,
			required: true,
		},
		rating: {
			type: Number,
			required: true,
		},
		good: {
			type: Schema.Types.ObjectId,
			ref: "Good",
			required: true,
		},
	},
	{
		timestamps: true,
		versionKey: false,
	}
)

export const Review = model("Review", reviewSchema)
