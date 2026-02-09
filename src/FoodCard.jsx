import "./App.css";

function FoodCard({ food, onAddToCart }) {
  const handleAdd = () => {
    if (typeof onAddToCart === "function") {
      onAddToCart(food);
    }
  };

  return (
    <div className="foodCard ">
      <div className="foodImageWrapper">
        <img src={food.image} alt={food.name} className="foodImage" />
      </div>

      <div className="foodContent">
        <h5 className="foodTitle">{food.name}</h5>
        <p className="foodPrice">₹{food.price}</p>

        <button className="addBtn" onClick={handleAdd}>
          Add to Cart
        </button>
      </div>
    </div>
  );
}

export default FoodCard;
