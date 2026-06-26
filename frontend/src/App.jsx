import { useEffect, useState } from "react";
import { fetchDishes, toggleDishPublished } from "./api";
import { socket } from "./socket";
import "./App.css";

function App() {
  const [dishes, setDishes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDishes().then((res) => {
      setDishes(res.data);
      setLoading(false);
    });

    socket.on("dishesUpdated", (updatedDishes) => {
      setDishes(updatedDishes);
      setLoading(false);
    });

    return () => socket.off("dishesUpdated");
  }, []);

  const handleToggle = async (dishId) => {
    await toggleDishPublished(dishId);
  };

  const totalDishes = dishes.length;
  const publishedCount = dishes.filter((dish) => dish.isPublished).length;
  const unpublishedCount = totalDishes - publishedCount;

  if (loading) {
    return <div className="loading">Loading Dashboard...</div>;
  }

  return (
    <div className="app">
      <h1>Restaurant Menu Management</h1>

      <div className="stats-grid">
        <div className="stat-card">
          <h3>Total Dishes</h3>
          <span>{totalDishes}</span>
        </div>

        <div className="stat-card">
          <h3>Published</h3>
          <span>{publishedCount}</span>
        </div>

        <div className="stat-card">
          <h3>Unpublished</h3>
          <span>{unpublishedCount}</span>
        </div>

        <div className="stat-card">
          <h3>Live Status</h3>
          <span className="online">Connected</span>
        </div>
      </div>

      <div className="grid">
        {dishes.map((dish) => (
          <div className="card" key={dish.dishId}>
            <img src={dish.imageUrl} alt={dish.dishName} />

            <h2>{dish.dishName}</h2>

            <p className={dish.isPublished ? "status published" : "status unpublished"}>
              {dish.isPublished ? "Published" : "Unpublished"}
            </p>

            <button
              className={dish.isPublished ? "unpublish-btn" : "publish-btn"}
              onClick={() => handleToggle(dish.dishId)}
            >
              {dish.isPublished ? "Unpublish" : "Publish"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;