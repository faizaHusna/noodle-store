import NoodleItem from "./NoodleItem";

function NoodleList() {
    const noodles = [
        { name: "Ramen Jepang", img: "https://static.japan-food.guide/uploads/article/cover_image/000/000/008/b339d4e16aa685abd60e9e2968d8b319f5e69139bddecdac7e6a3db3868293ad/eye_catch_ramen.jpg?1764846507" },
        { name: "Jajangmyeon Korea", img: "https://gastrotourseoul.com/wp-content/uploads/2021/11/Untitled-design-10-768x432.png" },
        { name: "Spaghetti Italia", img: "https://www.cookingclassy.com/wp-content/uploads/2012/11/spaghetti+with+meat+sauce111.jpg" },
        { name: "Pho Vietnam", img: "https://tarasmulticulturaltable.com/wp-content/uploads/2013/06/Pho-Bo-Vietnamese-Beef-Noodle-Soup-2-of-3-768x512.jpg" },
        { name: "Mie Goreng Indonesia", img: "https://i0.wp.com/www.whats4eats.com/wp-content/uploads/2024/03/pastas-mie-goreng-wikipedia-4x3-1.jpg?resize=750%2C563&ssl=1" }
    ];

    return (
        <div style={{ display: "flex", flexWrap: "wrap" }}>
            {noodles.map((noodle, index) => (
                <NoodleItem key={index} item={noodle} />
            ))}
        </div>
    );
}

export default NoodleList;