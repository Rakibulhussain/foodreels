const mongoose = require('mongoose');

// Define schema correctly
const saveSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "user",
        required: true
    },
    food: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "food",
        required: true
    }
}, { timestamps: true });  // correct spelling: 'timestamps'

const saveModel = mongoose.model("save", saveSchema);

module.exports = saveModel;
