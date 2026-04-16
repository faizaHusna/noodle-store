import { NoodleProvider } from "./context/NoodleContext";
import NoodleList from "./components/NoodleList";
import CartDisplay from "./components/CartDisplay";
import ResetCart from "./components/ResetCart";

function App() {  
    return (
        <NoodleProvider>
            <div style={{textAlign: "center"}}>
                <h1> Global Noodle Store</h1>

                <ResetCart />
                
                <NoodleList />

                <CartDisplay />
            </div>
        </NoodleProvider>
    );
}

  export default App;