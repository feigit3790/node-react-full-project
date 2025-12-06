require("dotenv").config()
const express = require("express")
const cors = require("cors")
const corsOptions = require("./config/corsOptions")
const connectDB = require("./config/dbConn")
const { default: mongoose } = require("mongoose")
const app = express()
connectDB()


const PORT = process.env.PORT || 1234

app.use(cors(corsOptions))
app.use(express.json())
app.use(express.static("public"))

app.get("/", (req, res) => {
    res.send("home page")
})

app.use("/api/item", require("./routes/itemRoute"))
app.use("/api/auth", require("./routes/authRoute"))
app.use("/api/basket", require("./routes/basketRoute"))

mongoose.connection.once('open', () => {
    console.log('Connected to MongoDB')
    app.listen(PORT, () => console.log(`running on port ${PORT}`))
})

mongoose.connection.on('error', err => {
    console.log(err);
})
