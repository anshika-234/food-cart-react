function AddToCart({ qty, setQty, food }) {
  const handleQty = (e) => {
    setQty(e.target.value);
  };

  return (
    <div>
      <h1>Add to Cart Items</h1>
      <div>
        <p>{food.name}</p>
        <input type="number" value={qty} onChange={handleQty} />
      </div>
    </div>
  );
}

export default AddToCart;
