const Item = require("../models/Item")

const createNewItem = async (req, res) => {
    const { itemName, discription, stars, quentity, img, kategory } = req.body
    if (!itemName || !discription) {
        return res.status(400).send("itemName and discription are required!!")
    }
    const item = await Item.create({ itemName, discription, stars, quentity, img, kategory })
    res.json(item)
}

const getAllIems = async (req, res) => {
    const item = await Item.find().lean()
    if (!item?.length) {
        return res.status(400).send("no item found")
    }
    res.json(item)
}

const getItemById = async (req, res) => {
    const { id } = req.params
    const item = await Item.findById(id).lean()
    if (!item) {
        return res.status(400).send("no item found")
    }
    res.json(item)
}

const deleteItem = async (req, res) => {
    const { _id } = req.params
    const item = await Item.findById(_id).exec()
    if (!item) {
        return res.status(400).send("item not found")
    }
    const result = await item.deleteOne()
    res.send("deleted!!")
}

const updateItem = async (req, res) => {
    const { _id, itemName, discription, stars, quentity, img, kategory } = req.body
    if (!_id || !itemName || !discription) {
        return res.status(400).send("id, itemName and discription are required!!")
    }
    const item = await Item.findById(_id).exec()
    if (!item) {
        return res.status(400).send("item not found")
    }
    item.itemName = itemName
    item.discription = discription
    item.stars = stars
    item.quentity = quentity
    item.img = img
    item.kategory = kategory
    const updateItems = await item.save()
    res.json({item})
}


module.exports = { createNewItem, getAllIems, getItemById, deleteItem, updateItem }
