"use client";

import { useState } from "react";
import { players } from "../../data/players";

export default function FavoritesPage() {

// Stores the user's favorite player
const [favoritePlayer, setFavoritePlayer] = useState("");

// Updates the favorite player when a button is clicked
const handleFavoriteClick = (name: string) => {
setFavoritePlayer(name);
};

return (
<div className="card">

<h1>Favorite Player Page</h1>

<div className="button-group">
{players.map((player) => (
<button
key={player.id}
className="main-button"
onClick={() => handleFavoriteClick(player.name)}
>
Choose {player.name}
</button>
))}
</div>

<div className="favorite-box">

{/* Shows one message before selection and another after selection */}
{favoritePlayer ? (
<p>Your favorite player is {favoritePlayer}.</p>
) : (
<p>No player selected, please chose your favorite player.</p>
)}

</div>

</div>
);
}