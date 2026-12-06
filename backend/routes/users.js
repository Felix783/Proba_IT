import { Router } from "express"
import mongoose from "mongoose"
import bcrypt from "bcryptjs"

const router = Router()
const User = mongoose.model("User", new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  phone: { type: String, required: true, trim: true },
  //passwordHash: { type: String, required: true },
  password: { type: String, required: true },
}))

router.post("/signup", async (req, res) => {
  const { name, email, phone, password } = req.body || {}
  const fields = [name, email, phone, password]

  if (!fields.every((field) => typeof field === "string" && field.trim())) {
    return res.status(400).json({ message: "Completeaza toate campurile." })
  }

  const cleanEmail = email.trim().toLowerCase()
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
    return res.status(400).json({ message: "Adresa de email nu este valida." })
  }
  if (password.length < 8 || Buffer.byteLength(password, "utf8") > 72) {
    return res.status(400).json({ message: "Parola trebuie sa aiba cel putin 8 caractere." })
  }

  try {
    const user = await User.create({
      name: name.trim(),
      email: cleanEmail,
      phone: phone.trim(),
      //passwordhash: await bcrypt.hash(password, 10),
      password,
    })
    return res.status(201).json({
      message: "Contul a fost creat cu succes.",
      user: { id: user.id, name: user.name, email: user.email },
    })
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({ message: "Acest email este deja inregistrat." })
    }
    console.error("Signup failed:", error)
    return res.status(500).json({ message: "Nu s-a putut crea contul." })
  }
})

export default router
