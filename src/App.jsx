import { useState, useEffect } from "react";
import foodData from "./foodData.js";
import FoodCard from "./FoodCard.jsx";
import Footer from "./Footer.jsx";
import "./App.css";

function App() {
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem("cart");
    return savedCart ? JSON.parse(savedCart) : [];
  });

  const [page, setPage] = useState(false);

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const addToCart = (food) => {
    const existingItem = cart.find((item) => item.id === food.id);

    if (existingItem) {
      const updatedCart = cart.map((item) =>
        item.id === food.id ? { ...item, qty: item.qty + 1 } : item,
      );
      setCart(updatedCart);
    } else {
      setCart([...cart, { ...food, qty: 1 }]);
    }
  };

  const increaseQty = (id) => {
    const updatedCart = cart.map((item) =>
      item.id === id ? { ...item, qty: item.qty + 1 } : item,
    );
    setCart(updatedCart);
  };

  const decreaseQty = (id) => {
    const updatedCart = cart
      .map((item) => (item.id === id ? { ...item, qty: item.qty - 1 } : item))
      .filter((item) => item.qty > 0);

    setCart(updatedCart);
  };

  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <div className="container-fluid mt-2 p-5 justify-content-center foodapp">
      <div className="navBar">
        <button className="btn btn-dark" onClick={() => setPage(!page)}>
          {page ? "← Back to Menu" : "Go to Cart"}
        </button>
      </div>

      {page ? (
        <CartPage
          cart={cart}
          totalPrice={totalPrice}
          increaseQty={increaseQty}
          decreaseQty={decreaseQty}
        />
      ) : (
        <div className="row justify-content-center mt-5">
          {foodData.map((food) => (
            <div key={food.id} className="col-lg-3 col-md-4 col-sm-6 mb-4">
              <FoodCard food={food} onAddToCart={addToCart} />
            </div>
          ))}
        </div>
      )}
      <Footer />
    </div>
  );
}

// ================= CART PAGE =================

function CartPage({ cart, totalPrice, increaseQty, decreaseQty }) {
  return (
    <div className="cartPage">
      <div className="cartBox">
        {cart.length === 0 ? (
          <div className="emptyCartBox">
            <h3>Your cart is empty 🛒</h3>
            <p>Add some items to continue</p>
          </div>
        ) : (
          <>
            <h3>Your Cart</h3>

            {cart.map((item) => (
              <div key={item.id} className="cartItem">
                <span className="cartItemName">{item.name}</span>

                <div className="qtyControls">
                  <button onClick={() => decreaseQty(item.id)}>−</button>
                  <span>{item.qty}</span>
                  <button onClick={() => increaseQty(item.id)}>+</button>
                </div>

                <span className="cartItemPrice">₹{item.price * item.qty}</span>
              </div>
            ))}

            <div className="cartTotal">Total: ₹{totalPrice}</div>
          </>
        )}
      </div>
    </div>
  );
}

export default App;
