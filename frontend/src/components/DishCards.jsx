function DishCard({ item }) {
  return (
    <article className="dish-card">
      <div className="dish-header">
        <h3>{item.name}</h3>
        <span className="price">€{item.price.toFixed(2)}</span>
      </div>
      <div className="tags">
        {item.vegetarian && <span className="tag veg">Vegetarian</span>}
        {item.spicy && <span className="tag spicy">Spicy</span>}
      </div>
    </article>
  );
}

export default DishCard;