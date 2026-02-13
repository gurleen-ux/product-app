import React from "react";
import ProductCard from "./ProductCard";

function App() {
  return (
    <div style={{ display: "flex", gap: "20px", padding: "20px" }}>
      <ProductCard
        image="https://picsum.photos/200"
        name="Headphones"
        price={1999}
        inStock={true}
      />

      <ProductCard
        image="https://picsum.photos/201"
        name="Smart Watch"
        price={2999}
        inStock={false}
      />
    </div>
  );
}

export default App;
