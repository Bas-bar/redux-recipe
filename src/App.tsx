import { useState } from "react";
import { useSearchRecipesQuery } from "./features/recipes/recipesApi";
import { useSelector, useDispatch } from "react-redux";
import type { RootState, AppDispatch } from "./app/store";
import {
  addFavorite,
  removeFavorite,
  clearFavorites,
} from "./features/favorites/favoritesSlice";

function App() {
  const [query, setQuery] = useState("pasta");
  const { data, isFetching, isError } = useSearchRecipesQuery({ q: query });

  const favorites = useSelector((s: RootState) => s.favorites.items);
  const dispatch = useDispatch<AppDispatch>();

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",

        marginTop: "2rem",
        backgroundColor: "#00bbee",
        height: "100vh",
      }}
    >
      <div
        style={{
          display: "flex",
          padding: "1rem",
          fontFamily: "sans-serif",
          gap: "1rem",
          flexDirection: "column",
        }}
      >
        <h1> Recipe Search</h1>

        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search recipes..."
          style={{ padding: "0.5rem", marginRight: "0.5rem" }}
        />

        {isFetching && <p>Loading...</p>}
        {isError && <p>Error loading recipes.</p>}

        <h2>Results</h2>
        <ul>
          {data?.recipes.map((r) => {
            const isFav = favorites.some((f) => f.id === r.id);
            return (
              <li key={r.id}>
                {r.name} ({r.cuisine}, {r.difficulty})
                <button
                  style={{ marginLeft: "0.5rem" }}
                  onClick={() =>
                    isFav
                      ? dispatch(removeFavorite(r.id))
                      : dispatch(addFavorite({ id: r.id, name: r.name }))
                  }
                >
                  {isFav ? "Remove favorite" : "Add favorite"}
                </button>
              </li>
            );
          })}
        </ul>

        <h2>Favorites ({favorites.length})</h2>
        <ul>
          {favorites.map((f) => (
            <li key={f.id}>
              {f.name}{" "}
              <button onClick={() => dispatch(removeFavorite(f.id))}>
                remove
              </button>
            </li>
          ))}
        </ul>
        {favorites.length > 0 && (
          <button onClick={() => dispatch(clearFavorites())}>Clear all</button>
        )}
      </div>
    </div>
  );
}

export default App;
