const catchAsync = require("../../utils/catchAsync")
const Message = require("../../models/Message/Message.js")

exports.addMessage = catchAsync(async (req, res, next) => {
    const message = await Message.create(req.body);
    res.status(201).json({
        status: "success",
        data: {
            message
        },
    })
})
exports.getMessages = catchAsync(async (req, res, next) => {
    const queryObj = { ...req.query };
    let totalPages = 0;
    const excludeFields = ["page", "limit"];
    excludeFields.forEach((el) => delete queryObj[el]);
    const page = req.query.page * 1 || 1;
    const limit = req.query.limit * 1 || 100;
    const skip = (page - 1) * limit;
    let messages = await Message.find(queryObj).sort({ created_at: -1 }).skip(skip).limit(limit).select("-__v")
    if (req.query.page) {
        const allMessages = await Message.countDocuments(queryObj);
        totalPages = Math.ceil(allMessages / limit);
        if (skip >= allMessages) {
            return res.status(404).json({ message: "No messages found" })
        }
    }
    res.status(200).json({
        status: "success",
        data: {
            messages,
            totalPages
        },
    })
})

