import { useEffect, useState } from "react";
import api from "../api/axios";

export default function CategoryFilter({ selected, setSelected }) {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const { data } = await api.get("/categories");
        setCategories(data);
      } catch (err) {
        console.error("Failed to load categories");
      }
    };

    fetchCategories();
  }, []);

  const handleChange = (e) => {
    const options = Array.from(e.target.selectedOptions);
    const values = options.map((opt) => opt.value);
    setSelected(values);
  };

  return (
    <div className="filter-container">
      <label>Filter by Categories</label>

      <select
        multiple
        value={selected}
        onChange={handleChange}
        className="multi-select"
      >
        {categories.map((cat) => (
          <option key={cat._id} value={cat._id}>
            {cat.name}
          </option>
        ))}
      </select>
    </div>
  );
}
