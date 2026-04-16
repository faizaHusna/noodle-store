import { useContext } from "react";
import { NoodleContext } from "../context/NoodleContext";

function ResetCart() {
    const { resetCart } = useContext(NoodleContext);

    return <button onClick={resetCart} >
        Reset Keranjang
    </button>
}

export default ResetCart;