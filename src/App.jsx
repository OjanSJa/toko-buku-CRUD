import { useEffect, useState } from "react"
import "./App.css"

// Import Assets Lokal
import bumiManusia from "./assets/bumi-manusia.jpg"
import dilan from "./assets/dilan.jpg"
import gatra from "./assets/gatra.jpg"
import habibie from "./assets/habibie.jpg"
import laskarPelangi from "./assets/laskar-pelangi.jpg"
import mieAyam from "./assets/mie-ayam.jpg"
import negeri5Menara from "./assets/negeri-5-menara.jpg"
import onePiece from "./assets/one-piece.jpg"
import perahuKertas from "./assets/perahu-kertas.jpg"
import sangPemimpi from "./assets/sang-pemimpi.jpg"

import Header from "./components/Header"
import Main from "./components/Main"
import Footer from "./components/Footer"
import ProductCard from "./components/ProductCard"
import Login from "./components/Login"
import AddProduct from "./components/AddProduct"

function App() {
  const [isLogin, setIsLogin] = useState(false)
  const [user, setUser] = useState(null)
  const [products, setProducts] = useState([])
  const [error, setError] = useState("")

  const imageMap = {
    "Bumi Manusia": bumiManusia,
    "Dilan": dilan,
    "GATRA": gatra,
    "Habibie": habibie,
    "Laskar Pelangi": laskarPelangi,
    "Mie Ayam": mieAyam,
    "Negeri 5 Menara": negeri5Menara,
    "One Piece": onePiece,
    "Perahu Kertas": perahuKertas,
    "Sang Pemimpi": sangPemimpi
  }

  const fetchProducts = async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) return;

      const res = await fetch("http://localhost:3000/products", {
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await res.json();
      
      if (Array.isArray(data)) {
        setProducts(data);
        setError("");
      } else {
        setError(data.message || "Gagal memuat produk");
      }
    } catch (err) {
      setError("Koneksi ke server terputus");
      console.error(err);
    }
  }

  // Cek session login saat halaman dimuat
  useEffect(() => {
    const token = localStorage.getItem("token");
    const savedUser = localStorage.getItem("user");
    if (token && savedUser) {
      setIsLogin(true);
      setUser(JSON.parse(savedUser));
    }
  }, []);

  useEffect(() => {
    if (isLogin) fetchProducts();
  }, [isLogin]);

  const handleLoginSuccess = (userData) => {
    setUser(userData);
    setIsLogin(true);
    localStorage.setItem("user", JSON.stringify(userData));
  };

  const handleLogout = () => {
    localStorage.clear();
    window.location.reload();
  };

  if (!isLogin) {
    return <Login onLogin={handleLoginSuccess} />
  }

  return (
    <div className="container">
      <Header />
      <div className="user-info" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <h1>TOKO BUKU</h1>
          <p>Selamat datang <b>{user?.username}</b> ({user?.role})</p>
        </div>
        <button onClick={handleLogout} style={{ backgroundColor: "#e74c3c", color: "white", padding: "5px 15px", border: "none", borderRadius: "5px", cursor: "pointer" }}>Logout</button>
      </div>

      <Main />

      {/* Form Tambah Produk khusus Admin */}
      {user?.role === "admin" && <AddProduct onProductAdded={fetchProducts} />}

      <div className="product-page">
        <h2>Daftar Koleksi</h2>
        {error && <p style={{ color: "red", fontWeight: "bold" }}>{error}</p>}
        
        <div className="product-list" style={{ display: "flex", flexWrap: "wrap", gap: "20px", justifyContent: "center", padding: "20px" }}>
          {Array.isArray(products) && products.length > 0 ? (
            products.map((p) => {
              // Logika Gambar Aman: Cek server uploads -> Cek assets lokal -> Placeholder
              const imgSource = p.image 
                ? `http://localhost:3000/uploads/${p.image}` 
                : (imageMap[p.title] || "https://via.placeholder.com/150");

              return (
                <ProductCard
                  key={p.id}
                  id={p.id}
                  name={p.title}
                  description={p.author}
                  price={Number(p.price) || 0}
                  image={imgSource}
                  isAdmin={user?.role === "admin"}
                  onDelete={fetchProducts}
                  onUpdate={fetchProducts}
                />
              )
            })
          ) : (
            <p>Tidak ada produk untuk ditampilkan.</p>
          )}
        </div>
      </div>
      <Footer />
    </div>
  )
}

export default App