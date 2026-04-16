import { useContext } from "react";
import { NoodleContext } from "../context/NoodleContext";

function AddButton({ item }) {
    const { addToCart } = useContext(NoodleContext);

    return (
        <button onClick={() => addToCart(item)} >
            Tambah ke Keranjang
        </button>
    );
}

export default AddButton;