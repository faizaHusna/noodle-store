import AddButton from "./AddButton";

function NoodleItem({ item }) {
    return (
        <div style={{ 
            border: "1px solid #ccc",
            margin: "10px",
            padding: "10px",
            borderRadius:  "10px",
            width: "200px"
        }}>
            <img src={item.img} alt={item.name} style={{ width: "200px", height: "200px" }} />
            <h4>{item.name}</h4>
            <AddButton item={item.name} />
        </div>
    );
}

export default NoodleItem;