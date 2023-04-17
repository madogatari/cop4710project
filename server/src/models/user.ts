import { InferSchemaType, Schema, model } from "mongoose";

const userSchema = new Schema({
    username: {type: String, required: true, unique: true},
    password: { type: String, required: false },
});

type User = InferSchemaType<typeof userSchema>;

export default model<User>("User", userSchema);