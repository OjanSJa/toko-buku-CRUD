import { useState } from "react"

function Login({ onLogin }) {
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError("")
    setLoading(true)

    try {
      const response = await fetch("http://localhost:3000/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ username, password })
      })

      let data = {}
      try {
        data = await response.json()
      } catch {}

      if (response.ok) {
        alert(`Login berhasil!\n\nSelamat datang ${data.username || username}\nAnda login sebagai ${data.role || "user"}`)

        // ✅ PERBAIKAN: Mengambil accessToken dari response body
        if (data.accessToken) {
          localStorage.setItem("token", data.accessToken)
        }

        onLogin({
          username: data.username || username,
          role: data.role || "user"
        })
      } else {
        alert(data.message || "Login gagal")
        setError(data.message || "Login gagal")
      }
    } catch (err) {
      alert("Server tidak dapat dihubungi")
      setError("Server tidak dapat dihubungi")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="login-wrapper">
      <div className="login-box">
        <h2>Login Toko Buku</h2>
        <form className="login-form" onSubmit={handleSubmit}>
          <input type="text" placeholder="Username" value={username} onChange={(e) => setUsername(e.target.value)} required />
          <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required />
          {error && <div className="login-error" style={{color: "red"}}>{error}</div>}
          <button type="submit" disabled={loading}>{loading ? "Loading..." : "Login"}</button>
        </form>
      </div>
    </div>
  )
}

export default Login