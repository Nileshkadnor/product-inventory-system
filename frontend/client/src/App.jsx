import ProductPage from "./pages/ProductPage";
import { Toaster } from "react-hot-toast";
import "./styles/global.css";

function App() {
  return (
    <>
      <Toaster />
      <ProductPage />
    </>
  );
}

export default App;
