import React from "react";
import styles from "../styles/CartModal.module.css";
import { useValue } from "../itemContext.jsx";

function CartModal({toggle, handleReset}) {
  const {total, cart} = useValue();

  return (
    <div className={styles.cartModal}>
      <div className={styles.closeButton} onClick={toggle}>
        Close
      </div>
      <div className={styles.clearButton} onClick={handleReset}>
        Clear
      </div>
      <div className={styles.itemContainer}>
        {cart.map(i => {
          return (
            <div className={styles.cartCard} key={i.id}>
              <h1>{i.name}</h1>
              <h3>{i.qty}</h3>
              <h3>{i.qty * i.price}</h3>
            </div>
          )
        })}
      </div>
      <div className={styles.total}>
        <div className={styles.totalText}>Total</div>
        <div className={styles.totalPrice}>&#x20B9; {total}</div>
      </div>
    </div>
  );
}

export default CartModal;
