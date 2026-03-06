const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors")

const ticketRoutes = require("./routes/tickets")

const app = express()

app.use(cors())
app.use(express.json())

mongoose.connect("mongodb://127.0.0.1:27017/tickets")

app.use("/api/tickets",ticketRoutes)

app.listen(5000,()=>{
console.log("Server running on port 5000")
})
