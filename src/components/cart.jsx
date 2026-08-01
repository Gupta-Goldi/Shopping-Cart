import {styles} from "../styles/cart.module.css";
import cartItems from "./cartItems";


function cart(items){
    return(
        <div className={styles.wrapper}>
            {
                items.map(item => (
                    <cartItems
                        key={item.id}
                        name={item.name}
                        count={item.count}
                        price={item.price}
                    />
                ))
            }
        </div>
    )
}

export default cart;