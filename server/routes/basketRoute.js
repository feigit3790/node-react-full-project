const express = require("express")
const router = express.Router()
const basketController = require("../controller/basketController")
const verifyJWT = require("../middleware/verifyJWT")

router.use(verifyJWT)
router.post("/", basketController.addProductToBasket)
router.get("/", basketController.getBasket)
router.delete("/:_id", basketController.deleteItemFromBasket)
router.delete("/", basketController.deleteBasket)

module.exports = router