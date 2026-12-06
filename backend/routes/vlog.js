import { Router } from "express"
import mongoose from "mongoose"

const router = Router()
const Vlog = mongoose.model("Vlog", new mongoose.Schema({
  videoName: { type: String, required: true, trim: true },
  description: { type: String, trim: true },
  tags: { type: String, required: true, trim: true },
}))

router.post("/", async (req, res) => {
  const { videoName, description = "", tags = "" } = req.body || {}

  if (
    typeof videoName !== "string" || !videoName.trim() ||
    typeof description !== "string" ||
    typeof tags !== "string" || !tags.trim()
  ) {
    return res.status(400).json({ message: "Completeaza toate campurile." })
  }

  try {
    const vlog = await Vlog.create({
      videoName: videoName.trim(),
      description: description.trim(),
      tags: tags.trim(),
    })

    return res.status(201).json({
      message: "Vlog-ul a fost salvat.",
      vlog,
    })
  } catch (error) {
    console.error("Vlog save failed:", error)
    return res.status(500).json({ message: "Nu s-a putut salva vlogul." })
  }
})

export default router