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

    const handleRemove = (price) => {
      if (total <= 0) {
        return;
      }
      else if(total >= price){
        setTotal((prevState) => prevState - price);
        setItem(item - 1);
      }
    };

    const handleReset = () => {
      setTotal(0);
      setItem(0);
    }

    const toggle = () =>{
      setShowCart(!showCart);
    }

  return (
    <itemContext.Provider value={{ total, item, handleAdd, handleRemove, handleReset, toggle, cart }}>
      {showCart && <CartModal toggle={toggle} handleReset={handleReset} />}
      {children}
    </itemContext.Provider>
  );
}

export {  useValue };
export default CustomItemContext;