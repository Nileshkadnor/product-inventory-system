import { useState, useEffect } from "react";
import api from "../api/axios";

export default function ProductForm({ onSubmit }) {
  const [categories, setCategories] = useState([]);
  const [selectedCategories, setSelectedCategories] = useState([]);

  const [form, setForm] = useState({
    name: "",
    description: "",
    quantity: 0,
  });

  useEffect(() => {
    const fetchCategories = async () => {
      const { data } = await api.get("/categories");
      setCategories(data);
    };
    fetchCategories();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleCategoryChange = (e) => {
    const options = Array.from(e.target.selectedOptions);
    const values = options.map((opt) => opt.value);
    setSelectedCategories(values);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    onSubmit({
      ...form,
      quantity: Number(form.quantity),
      categories: selectedCategories,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="product-form">
      <input
        name="name"
        placeholder="Product Name"
        onChange={handleChange}
        required
      />

      <textarea
        name="description"
        placeholder="Description"
        onChange={handleChange}
      />

      <input
        name="quantity"
        type="number"
        placeholder="Quantity"
        onChange={handleChange}
        required
      />

      <select multiple onChange={handleCategoryChange}>
        {categories.map((cat) => (
          <option key={cat._id} value={cat._id}>
            {cat.name}
          </option>
        ))}
      </select>

      <button type="submit">Add Product</button>
    </form>
  );
}
