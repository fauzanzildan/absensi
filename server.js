const express = require("express")
const cors = require("cors")
const { createClient } = require("@supabase/supabase-js")

const app = express()
app.use(cors())
app.use(express.json())

// === Supabase ===
const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_KEY)

// === Admin Khusus ===
const admins = [
  { email: "muzamil123@ikmabk.com", password: "muzamil123" },
  { email: "ervin123@ikmabk.com", password: "ervin123" },
  { email: "prista123@ikmabk.com", password: "prista123" }
]

// === Root ===
app.get("/", (req, res) => res.send("Backend Ringan Absen Aktif 🚀"))

// === Absen Mahasiswa ===
app.post("/absen", async (req, res) => {
  const { nama, nim, prodi, kode } = req.body
  const { data, error } = await supabase.from("attendance").insert([{ nama, nim, prodi, kode }])
  if(error) return res.status(500).json({ error: error.message })
  res.json({ success:true, data })
})

// === Login Admin ===
app.post("/login-admin", (req, res) => {
  const { email, password } = req.body
  const admin = admins.find(a => a.email === email && a.password === password)
  if(admin) return res.json({ message:"Login berhasil" })
  res.status(401).json({ message:"Email atau password salah" })
})

// === Get Absen untuk Admin ===
app.get("/get-absen", async (req, res) => {
  const { data, error } = await supabase
    .from("attendance")
    .select("*")
    .order("created_at", { ascending:false })
  if(error) return res.status(500).json({ error: error.message })
  res.json(data)
})

const PORT = process.env.PORT || 3000
app.listen(PORT, () => console.log("Server ringan jalan di port", PORT))