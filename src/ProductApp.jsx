import { useEffect, useState } from "react";
import { getProducts, addProduct } from "./API/ProductApi";

function ProductApp() {
  const [products, setProducts] = useState([]);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");

  const loadProducts = async () => {
    try {
      const data = await getProducts();
      setProducts(data);
    } catch (err) {
      console.error(err);
      alert("Gagal mengambil produk!");
    }
  };

  const handleAdd = async () => {
    if (!name || !price) return;

    const newProduct = { name, price: Number(price) };

    try {
      await addProduct(newProduct);
      loadProducts();
      setName("");
      setPrice("");
    } catch (err) {
      alert("Gagal menambah produk");
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  return (
    <div>
      <h1>Manajemen Produk 🛒</h1>

      <h2>Tambah Produk</h2>
      <input
        placeholder="Nama Produk"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        placeholder="Harga"
        type="number"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
      />

      <button onClick={handleAdd}>Tambah</button>

      <h2>Daftar Produk</h2>
      {products.length === 0 ? (
        <p>Tidak ada produk.</p>
      ) : (
        <ul>
          {products.map((p, i) => (
            <li key={i}>
              {p.name} - Rp{p.price}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default ProductApp;
