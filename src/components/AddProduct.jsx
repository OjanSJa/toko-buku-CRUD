import { useState } from "react";

function AddProduct({ onProductAdded }) {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");

    const formData = new FormData();
    formData.append("title", title);
    formData.append("author", author);
    formData.append("price", price);
    formData.append("category_id", 1); 
    
    if (image) {
      formData.append("image", image); // Gambar bersifat opsional
    }

    try {
      const response = await fetch("http://localhost:3000/products", {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
        body: formData 
      });

      if (response.ok) {
        alert("Produk Berhasil Ditambah!");
        
        // Reset form input
        setTitle("");
        setAuthor("");
        setPrice("");
        setImage(null);
        e.target.reset(); // Reset tampilan input file

        // Panggil fungsi refresh dari App.jsx tanpa reload halaman
        if (onProductAdded) onProductAdded(); 
      } else {
        const errorData = await response.json();
        alert("Gagal: " + errorData.message);
      }
    } catch (err) {
      alert("Terjadi kesalahan sistem");
    }
  };

  return (
    <div className="add-product-box" style={{ margin: "20px 0", padding: "15px", border: "1px solid #ccc" }}>
      <h3>Tambah Produk (Admin)</h3>
      <form onSubmit={handleSubmit}>
        <input type="text" placeholder="Judul" value={title} onChange={(e) => setTitle(e.target.value)} required />
        <input type="text" placeholder="Penulis" value={author} onChange={(e) => setAuthor(e.target.value)} required />
        <input type="number" placeholder="Harga" value={price} onChange={(e) => setPrice(e.target.value)} required />
        <input type="file" accept="image/*" onChange={(e) => setImage(e.target.files[0])} />
        <button type="submit">Simpan Produk</button>
      </form>
    </div>
  );
}

export default AddProduct;