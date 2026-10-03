const mongoose = require('mongoose')
const MessageSchema = new mongoose.Schema({
    name: { type: String, required: [true, "Name is required"] },
    email: {
        type: String,
        required: [true, "Email is required"],
        lowercase: true,
        trim: true,
        match: [
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
            "Invalid email address"
        ]
    },
    phone: {
        type: String,
        required: [true, "Phone is required"],
        match: [
            /^\+?[1-9]\d{7,14}$/,
            "Invalid phone number"
        ]
    },
    message: { type: String, required: [true, "Message is required"] },

}, {
    timestamps: true
});

const Message = mongoose.model("Message", MessageSchema);
module.exports = Message;