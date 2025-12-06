const Basket = require("../models/Basket")

const addProductToBasket = async (req, res) => {
    const userId = req.user._id
    const { product, quantity } = req.body
    if (!product || !quantity) {
        return res.status(400).json({ message: "productId and quantity are require" })
    }
    const basket = await Basket.findOne({ userId, product }).exec()
    if (basket !== null) {
        basket.quantity += quantity
        await basket.save()
        return res.json(basket.quantity)
    }
    const basket1 = await Basket.create({ userId, product, quantity })
    await basket1.save()
    res.json(basket1)
}

const getBasket = async (req, res) => {
    const userId = req.user._id
    const basket = await Basket.find({ userId }).populate("product")
    if (!basket) {
        return res.status(404).json({ message: "no basket found" })
    }
    res.json(basket)
}

const deleteItemFromBasket = async (req, res) => {
    const userId = req.user._id
    const { _id } = req.params
    const baskett=await Basket.findOne({userId,product:_id})
    if(baskett){
        if(baskett.quantity>1){
            baskett.quantity=baskett.quantity-1
            await baskett.save()
        }
        else{
            await Basket.findOneAndDelete({userId,product:_id})
        }
    }
    res.json(baskett)
}

const deleteBasket = async (req, res) => {
    const userId = req.user._id
    const basket = await Basket.findOneAndDelete({ userId })
    if (!basket) {
        return res.status(400).json({ message: "basket not found" })
    }
    res.send("basket deleted!!")
}

module.exports = { addProductToBasket, getBasket, deleteItemFromBasket, deleteBasket }