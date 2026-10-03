const mongoose = require("mongoose");
const MessageSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, "Name is required"],
            trim: true,
            maxlength: [100, "Name cannot exceed 100 characters"],
        },

        email: {
            type: String,
            required: [true, "Email is required"],
            lowercase: true,
            trim: true,
            match: [
                /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                "Invalid email address",
            ],
        },

        phone: {
            type: String,
            required: [true, "Phone is required"],
            trim: true,
            match: [
                /^\+?[1-9]\d{7,14}$/,
                "Invalid phone number",
            ],
        },

        message: {
            type: String,
            required: [true, "Message is required"],
            trim: true,
            maxlength: [1000, "Message cannot exceed 1000 characters"],
        },
    },
    {
        timestamps: true,
    }
);
const Message = mongoose.model("Message", MessageSchema);
module.exports = Message;