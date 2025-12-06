const express=require("express")
const router=express.Router()
const itemController =require("../controller/itemController")
const verifyJWTAdmin = require("../middleware/verifyJWTAdmin")

router.get("/",itemController.getAllIems)
router.get("/:id",itemController.getItemById)

//admin
router.use(verifyJWTAdmin)
router.post("/",itemController.createNewItem)
router.delete("/:_id",itemController.deleteItem)
router.put("/",itemController.updateItem)


module.exports=router