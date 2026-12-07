import express from "express"
import "dotenv/config"
import connectDB from "./config/db.js"
import userRoutes from "./routes/users.js"
import vlogRoutes from "./routes/vlog.js"

const app = express()
const port = Number(process.env.PORT) || 6969

app.use((req, res, next) => {
  res.setHeader("Access-Control-Allow-Origin", "http://localhost:5173")
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, PATCH, OPTIONS")
  res.setHeader("Access-Control-Allow-Headers", "Content-Type")
  if (req.method === "OPTIONS") return res.sendStatus(204)
  next()
})
app.use(express.json())
app.use("/api", userRoutes)
app.use("/api/vlogs", vlogRoutes)

const startServer = async () => {
  await connectDB()
  app.listen(port, () => console.log(`Server is running on port ${port}`))
}

startServer()
