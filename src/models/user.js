import { Schema, model } from "mongoose"

const userSchema = new Schema(
	{
		name: {
			type: String,
			required: true,
			trim: true,
		},
		phone: {
			type: String,
			required: true,
			unique: true,
			trim: true,
		},
		password: {
			type: String,
			required: true,
		},
		avatar: {
			type: String,
			required: false,
			default: "https://ac.goit.global/fullstack/react/default-avatar.jpg",
		},
		avatar_id: {
			type: String,
			required: false,
			default: "",
		},
	},
	{
		timestamps: true,
		versionKey: false,
	}
)

userSchema.methods.toJson = () => {
	const object = this.toObject()
	delete object.password
	return object
}

export const User = model("User", userSchema)
