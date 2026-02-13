import React from "react";
import "./ProductCard.css";

function ProductCard({ image, name, price, inStock }) {
  return (
    <div className="card">
      <img src={image} alt={name} className="product-img" />

      <h2>{name}</h2>
      <p className="price">₹ {price}</p>

      {inStock ? (
        <p className="green">In Stock</p>
      ) : (
        <p className="red">Out of Stock</p>
      )}

      <button disabled={!inStock}>
        {inStock ? "Add to Cart" : "Unavailable"}
      </button>
    </div>
  );
}

export default ProductCard;
