import { useEffect, useState } from "react";
import { getProducts, createProduct, deleteProduct } from "../api/product.api";
import ProductForm from "../components/ProductForm";
import ProductTable from "../components/ProductTable";
import Pagination from "../components/Pagination";
import SearchBar from "../components/SearchBar";
import useDebounce from "../hooks/useDebounce";
import toast from "react-hot-toast";

export default function ProductPage() {
  const [products, setProducts] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);

  const debouncedSearch = useDebounce(search);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const { data } = await getProducts({
        page,
        search: debouncedSearch
      });

      setProducts(data.products);
      setTotalPages(data.totalPages);
    } catch (err) {
      toast.error("Failed to fetch products");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [page, debouncedSearch]);

  const handleCreate = async (formData) => {
    try {
      await createProduct(formData);
      toast.success("Product Created");
      fetchProducts();
    } catch (err) {
      toast.error(err.response?.data?.message || "Error");
    }
  };

  const handleDelete = async (id) => {
    await deleteProduct(id);
    toast.success("Deleted Successfully");
    fetchProducts();
  };

  return (
    <div className="container">
      <h1>Product Inventory</h1>

      <ProductForm onSubmit={handleCreate} />
      <SearchBar value={search} onChange={setSearch} />

      {loading ? (
        <p>Loading...</p>
      ) : (
        <ProductTable products={products} onDelete={handleDelete} />
      )}

      <Pagination page={page} totalPages={totalPages} setPage={setPage} />
    </div>
  );
}
