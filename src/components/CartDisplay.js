import { useContext } from "react";
import { NoodleContext } from "../context/NoodleContext";

function CartDisplay() {
    const { cart, cartItems } = useContext(NoodleContext);

    return (
        <div style={{ textAlign: "center" }}>
            <h2>Total Item: {cart}</h2>
            <h3>Cart Items</h3>
            <ul style={{ listStyle: "none", padding: 0, margin: "0 auto", display: "inline-block", textAlign: "center" }}>
                {cartItems.length === 0 ? (
                    <li>Keranjang kosong</li>
                ) : (
                    cartItems.map((item, index) => (
                        <li key={index}>{item}</li>
                    ))
                )}
            </ul>
        </div>
    );
}

export default CartDisplay;