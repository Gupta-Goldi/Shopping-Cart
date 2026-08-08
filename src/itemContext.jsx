import { createContext, useContext, useState } from "react";
import CartModal from "../src/components/CartModal.jsx";

const itemContext = createContext();

//custom hook
function useValue(){
    const value = useContext(itemContext);
    return value;
}

//custom context
function CustomItemContext({children}){
    const [total, setTotal] = useState(0);
    const [item, setItem] = useState(0);
    const [showCart, setShowCart] = useState(false);
    const [cart, setCart] = useState([]);

    const handleAdd = (product) => {
      const index = cart.findIndex(c => c.id === product.id);

      if (index !== -1) {
        setCart(
          cart.map((item) =>
            item.id === product.id
              ? { ...item, qty: item.qty + 1 }
              : item
          )
        );
      } else {
        setCart([...cart, { ...product, qty: 1 }]);
      }

      setTotal((prevTotal) => prevTotal + product.price);
      setItem((prevItem) => prevItem + 1);
    };

    const handleRemove = (id) => {
      const index = cart.findIndex((item) => item.id === id);
      if (index !== -1) {
        cart[index].qty--;
        setItem(item - 1);
        setTotal(total - cart[index].price);
        if (cart[index].qty === 0) {
          cart.splice(index, 1);
        }
        setCart(cart);
      }
    };

    const handleReset = () => {
      setTotal(0);
      setItem(0);
      setCart([]);
    }

    const toggle = () =>{
      setShowCart(!showCart);
    }

  return (
    <itemContext.Provider value={{ total, item, handleAdd, handleRemove, handleReset, toggle, cart }}>
      {showCart && <CartModal />}
      {children}
    </itemContext.Provider>
  );
}

export {  useValue };
export default CustomItemContext;