const mongoose = require('mongoose')

const itemSchema = new mongoose.Schema({
    itemName: {
        type: String,
        required: true
    },
    discription: {
        type: String,
        required: true
    },
    stars: {
        type:Number,
        min:1,
        max:5,
        default: 5
    },
    price: {
        type: Number,
        default: 5
    },
    quentity: {
        type: Number,
        default: 1
    },
    img:{
        type:String
    },
    kategory:{
        type:String,
        default:"home"
    }
}, { timestamps: true })

module.exports = mongoose.model('Item', itemSchema)