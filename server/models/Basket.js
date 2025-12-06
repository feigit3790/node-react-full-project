const mongoose = require('mongoose')
const basketSchema = new mongoose.Schema({
    userId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'User',
        require:true
    },
    product:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'Item',
        require:true
    },
    quantity:{
        type:Number,
        default:1,
        min:1
    }
}, { timestamps: true })

module.exports = mongoose.model('Basket', basketSchema)