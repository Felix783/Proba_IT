import { Router } from "express"
import mongoose from "mongoose"

const router = Router()
const Vlog = mongoose.model("Vlog", new mongoose.Schema({
  videoName: { type: String, required: true, trim: true },
  description: { type: String, trim: true },
  tags: { type: String, required: true, trim: true },
  owner: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  likes: { type: Number, default: 0 },
  views: { type: Number, default: 0 },
}))

function escapeRegex(text) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
}

function publicVlog(vlog) {
  return {
    id: vlog.id,
    title: vlog.videoName,
    description: vlog.description,
    tags: String(vlog.tags || "").split(",").map((tag) => tag.trim()).filter(Boolean),
    likes: vlog.likes,
    views: vlog.views,
    owner: vlog.owner,
  }
}

router.get("/", async (req, res) => {
  const { q, owner } = req.query
  const filter = {}

  if (typeof owner === "string" && owner) {
    if (!mongoose.isValidObjectId(owner)) {
      return res.status(400).json({ message: "Id invalid." })
    }
    filter.owner = owner
  }

  if (typeof q === "string" && q.trim()) {
    const regex = new RegExp(escapeRegex(q.trim()), "i")
    filter.$or = [{ videoName: regex }, { tags: regex }]
  }

  try {
    const vlogs = await Vlog.find(filter).sort({ _id: -1 }).limit(100)
    return res.json(vlogs.map(publicVlog))
  } catch (error) {
    console.error("Vlog list failed:", error)
    return res.status(500).json({ message: "Nu s-au putut incarca vlogurile." })
  }
})

router.post("/", async (req, res) => {
  const { videoName, description = "", tags = "", owner } = req.body || {}

  if (
    typeof videoName !== "string" || !videoName.trim() ||
    typeof description !== "string" ||
    typeof tags !== "string" || !tags.trim()
  ) {
    return res.status(400).json({ message: "Completeaza toate campurile." })
  }
  if (typeof owner !== "string" || !mongoose.isValidObjectId(owner)) {
    return res.status(400).json({ message: "Trebuie sa fii autentificat ca sa postezi." })
  }

  try {
    const vlog = await Vlog.create({
      videoName: videoName.trim(),
      description: description.trim(),
      tags: tags.trim(),
      owner,
    })

    return res.status(201).json({
      message: "Vlog-ul a fost salvat.",
      vlog: publicVlog(vlog),
    })
  } catch (error) {
    console.error("Vlog save failed:", error)
    return res.status(500).json({ message: "Nu s-a putut salva vlogul." })
  }
})

export default router