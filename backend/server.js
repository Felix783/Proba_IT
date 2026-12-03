import express from "express"
import mongoose from "mongoose"

const app = express()
const Port = 6969

app.listen(Port, () => {
  console.log("Server is running on port")
})