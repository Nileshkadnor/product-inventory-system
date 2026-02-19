const ProductTable = ({ products = [], onDelete }) => {
  return (
    <table className="product-table">
      <thead>
        <tr>
          <th>Name</th>
          <th>Categories</th>
          <th>Quantity</th>
          <th>Added On</th>
          <th>Action</th>
        </tr>
      </thead>

      <tbody>
        {products.length === 0 ? (
          <tr>
            <td colSpan="5" style={{ textAlign: "center" }}>
              No products found
            </td>
          </tr>
        ) : (
          products.map((p) => (
            <tr key={p._id}>
              <td>{p.name}</td>
              <td>
                {p.categories?.map((cat) => (
                  <span key={cat._id} className="tag">
                    {cat.name}
                  </span>
                ))}
              </td>
              <td>{p.quantity}</td>
              <td>{new Date(p.createdAt).toLocaleDateString()}</td>
              <td>
                <button
                  onClick={() => onDelete(p._id)}
                  className="delete-btn"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))
        )}
      </tbody>
    </table>
  );
};

export default ProductTable;
