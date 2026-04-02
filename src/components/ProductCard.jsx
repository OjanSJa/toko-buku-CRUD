import React, { useState } from "react";

function ProductCard({ id, name, description, price, image, isAdmin, onDelete, onUpdate }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(name);
  const [editAuthor, setEditAuthor] = useState(description);
  const [editPrice, setEditPrice] = useState(price);

  const handleDelete = async () => {
    if (window.confirm(`Yakin ingin menghapus "${name}"?`)) {
      try {
        const token = localStorage.getItem("token");
        const res = await fetch(`http://localhost:3000/products/${id}`, {
          method: "DELETE",
          headers: { Authorization: `Bearer ${token}` }
        });
        if (res.ok) {
          alert("Produk berhasil dihapus");
          onDelete();
        }
      } catch (err) {
        alert("Terjadi kesalahan koneksi");
      }
    }
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("token");
      
      const res = await fetch(`http://localhost:3000/products/${id}`, {
        method: "PUT",
        headers: { 
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}` 
        },
        body: JSON.stringify({
          title: editTitle,
          author: editAuthor,
          price: Number(editPrice), // Paksa jadi angka agar DB tidak error
          stock: 10
        })
      });

      if (res.ok) {
        alert("Produk berhasil diperbarui");
        setIsEditing(false);
        onUpdate(); 
      } else {
        const errorData = await res.json();
        alert("Gagal: " + errorData.message);
      }
    } catch (err) {
      alert("Kesalahan koneksi ke server. Pastikan backend jalan di port 3000.");
    }
  };

  if (isEditing) {
    return (
      <div className="product-card" style={{ border: "2px solid #3498db", padding: "15px", borderRadius: "10px", width: "220px", background: "#f9f9f9" }}>
        <h4 style={{ margin: "0 0 10px 0", color: "#3498db" }}>Edit Produk</h4>
        <form onSubmit={handleUpdate} style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
          <input type="text" value={editTitle} onChange={(e) => setEditTitle(e.target.value)} placeholder="Judul" required />
          <input type="text" value={editAuthor} onChange={(e) => setEditAuthor(e.target.value)} placeholder="Penulis" required />
          <input type="number" value={editPrice} onChange={(e) => setEditPrice(e.target.value)} placeholder="Harga" required />
          
          <div style={{ display: "flex", gap: "5px", marginTop: "5px" }}>
            <button type="submit" style={{ flex: 1, backgroundColor: "#2ecc71", color: "white", border: "none", padding: "8px", borderRadius: "4px", cursor: "pointer" }}>Simpan</button>
            <button type="button" onClick={() => setIsEditing(false)} style={{ flex: 1, backgroundColor: "#95a5a6", color: "white", border: "none", padding: "8px", borderRadius: "4px", cursor: "pointer" }}>Batal</button>
          </div>
        </form>
      </div>
    );
  }

  return (
    <div className="product-card" style={{ border: "1px solid #ddd", padding: "15px", borderRadius: "10px", width: "220px", textAlign: "center", background: "white", boxShadow: "0 2px 5px rgba(0,0,0,0.1)" }}>
      <img src={image} alt={name} style={{ width: "100%", height: "250px", objectFit: "cover", borderRadius: "5px" }} />
      <h3 style={{ fontSize: "1.1rem", margin: "10px 0", height: "45px", overflow: "hidden" }}>{name}</h3>
      <p style={{ fontSize: "0.85rem", color: "#666", marginBottom: "5px" }}>{description}</p>
      <p style={{ fontWeight: "bold", color: "#2c3e50" }}>Rp {Number(price).toLocaleString("id-ID")}</p>
      
      {isAdmin && (
        <div style={{ display: "flex", gap: "5px", marginTop: "15px" }}>
          <button onClick={() => setIsEditing(true)} style={{ flex: 1, backgroundColor: "#f1c40f", color: "black", border: "none", padding: "8px", borderRadius: "5px", cursor: "pointer", fontWeight: "bold" }}>Edit</button>
          <button onClick={handleDelete} style={{ flex: 1, backgroundColor: "#e74c3c", color: "white", border: "none", padding: "8px", borderRadius: "5px", cursor: "pointer", fontWeight: "bold" }}>Hapus</button>
        </div>
      )}
    </div>
  );
}

export default ProductCard;