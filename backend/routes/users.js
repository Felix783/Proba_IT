import { Router } from "express"
import mongoose from "mongoose"
import bcrypt from "bcryptjs"

const router = Router()
const User = mongoose.model("User", new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  username: { type: String, trim: true, maxlength: 20 },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  phone: { type: String, required: true, trim: true },
  passwordHash: { type: String, required: true },
  //password: {type: String, required: true}
}))

function randomName() {
  const words = ["Pixel", "Turbo", "Nova", "Byte", "Cosmic", "Ninja", "Echo", "Vortex"]
  const word = words[Math.floor(Math.random() * words.length)]
  const number = Math.floor(Math.random() * 9000) + 1000
  return word + number
}

function publicUser(user) {
  return { id: user.id, name: user.name, username: user.username, email: user.email }
}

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
      username: randomName(),
      email: cleanEmail,
      phone: phone.trim(),
      passwordHash: await bcrypt.hash(password, 10),
      //password,
    })
    return res.status(201).json({
      message: "Contul a fost creat cu succes.",
      user: publicUser(user),
    })
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({ message: "Acest email este deja inregistrat." })
    }
    console.error("Signup failed:", error)
    return res.status(500).json({ message: "Nu s-a putut crea contul." })
  }
})

router.post("/login", async (req, res) => {
  const { email, password } = req.body || {}

  if (typeof email !== "string" || typeof password !== "string" || !email.trim() || !password) {
    return res.status(400).json({ message: "Completeaza emailul si parola." })
  }

  try {
    const user = await User.findOne({ email: email.trim().toLowerCase() })
    const ok = user && (await bcrypt.compare(password, user.passwordHash))

    if (!ok) {
      return res.status(401).json({ message: "Email sau parola incorecte." })
    }
    if (!user.username) {
      user.username = randomName()
      await user.save()
    }

    return res.json({
      message: "Autentificare reusita.",
      user: publicUser(user),
    })
  } catch (error) {
    console.error("Login failed:", error)
    return res.status(500).json({ message: "Nu s-a putut face autentificarea." })
  }
})

router.patch("/users/:id", async (req, res) => {
  const { username } = req.body || {}

  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({ message: "Id invalid." })
  }
  if (typeof username !== "string" || !username.trim() || username.trim().length > 20) {
    return res.status(400).json({ message: "Numele trebuie sa aiba intre 1 si 20 de caractere." })
  }

  try {
    const user = await User.findByIdAndUpdate(
      req.params.id,
      { username: username.trim() },
      { new: true, runValidators: true }
    )
    if (!user) {
      return res.status(404).json({ message: "Utilizatorul nu exista." })
    }
    return res.json({ message: "Numele a fost actualizat.", user: publicUser(user) })
  } catch (error) {
    console.error("Update failed:", error)
    return res.status(500).json({ message: "Nu s-a putut actualiza numele." })
  }
})

export default router
