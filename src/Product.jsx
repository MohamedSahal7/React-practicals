export const Product = ({ title, price, instock, categories }) => {
    return (
        <div>
            <h3>{title}</h3>
            <p>Price: {price}</p>
            <p>In stock: {instock ? "Yes" : "No"}</p>
            <p>Categories: {categories.join(", ")}</p>
        </div>
    )
}