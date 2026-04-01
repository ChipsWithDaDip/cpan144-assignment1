"use client";

import { useState } from "react";
import { players } from "../../data/players";
import PlayerCard from "../../components/PlayerCard";
import PlayerDetails from "../../components/PlayerDetails";

export default function PlayersPage() {

// This state stores which player the user clicked to display the details
const [selectedPlayer, setSelectedPlayer] = useState<null | (typeof players)[0]>(null);

return (
<div>

<div className="card players-header">
<h1>Players Page</h1>
<p>
Click a player card to see more information. This shows event handling,
state, props, and conditional rendering.
</p>
</div>

{/* Only shows details if a player is selected */}
{selectedPlayer && (
<div className="details-wrapper">
<PlayerDetails
player={selectedPlayer}
onHide={() => setSelectedPlayer(null)}
/>
</div>
)}

<div className="players-grid">

{/* This loops through all players and creates a card for each one */}
{players.map((player) => (
<PlayerCard
key={player.id}
player={player}
onSelect={setSelectedPlayer}
isSelected={selectedPlayer?.id === player.id}
/>
))}

</div>

</div>
);
}