import React, { useEffect, useState } from "react";
import axios from "axios";
import formBg from "./images/form.jpg";

const Form = () => {
  const [formData, setFormData] = useState({ name: "", price: "", description: "" });
  const [products, setProducts] = useState([]);
  const [editId, setEditId] = useState(null);

  // Fetch all products
  const fetchProducts = async () => {
    try {
      const res = await axios.get("http://localhost:3001/products");
      setProducts(res.data);
    } catch (err) {
      console.error(err);
    } 
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Handle submit (Add or Update)
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editId) {
        await axios.put(`http://localhost:3001/update-product/${editId}`, formData);
        alert("Product updated successfully!");
      } else {
        await axios.post("http://localhost:3001/add-product", formData);
        alert("Product added successfully!");
      }
      setFormData({ name: "", price: "", description: "" });
      setEditId(null);
      fetchProducts();
    } catch (err) {
      console.error(err);
      alert("Error saving product");
    }
  };

  // Handle Edit
  const handleEdit = (product) => {
    setFormData({
      name: product.name,
      price: product.price,
      description: product.description,
    });
    setEditId(product.id);
  };

  // Handle Delete
  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      await axios.delete(`http://localhost:3001/delete-product/${id}`);
      alert("Product deleted!");
      fetchProducts();
    }
  };

  const pageStyle = {
    backgroundImage: `url(${formBg})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
    minHeight: "100vh",
    padding: "20px",
  };

  return (
    <div style={pageStyle}>
      <div
        className="card shadow p-4 mb-4 mx-auto"
        style={{ backgroundColor: "rgba(255, 255, 255, 0.95)", maxWidth: "500px" }}
      >
        <h3 className="text-center mb-3">
          {editId ? "✏️ Edit Product" : "Add Product"}
        </h3>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Product Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="form-control"
              required
            />
          </div>
          <div className="mb-3">
            <label className="form-label">Price</label>
            <input
              type="number"
              name="price"
              value={formData.price}
              onChange={handleChange}
              className="form-control"
              required
            />
          </div>
          <div className="mb-3">
            <label className="form-label">Description</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              className="form-control"
              rows="3"
            ></textarea>
          </div>
          <button type="submit" className="btn btn-success w-100">
            {editId ? "Update Product" : "Add Product"}
          </button>
        </form>
      </div>

      {/*Product List */}
      <div className="container mt-4">
        <h3 className="text-center text-light mb-3">📋 Product List</h3>
        <div className="table-responsive">
          <table className="table table-bordered table-striped table-hover bg-white rounded-3">
            <thead className="table-success text-center">
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Price (₹)</th>
                <th>Description</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody className="text-center">
              {products.length === 0 ? (
                <tr>
                  <td colSpan="5">No products available</td>
                </tr>
              ) : (
                products.map((product) => (
                  <tr key={product.id}>
                    <td>{product.id}</td>
                    <td>{product.name}</td>
                    <td>{product.price}</td>
                    <td>{product.description}</td>
                    <td>
                      <button
                        className="btn btn-warning btn-sm me-2"
                        onClick={() => handleEdit(product)}
                      >
                       Edit
                      </button>
                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => handleDelete(product.id)}
                      >
                       Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Form;
