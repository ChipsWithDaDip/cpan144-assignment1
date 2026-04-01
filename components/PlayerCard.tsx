"use client";

type Player = {
id: number;
name: string;
team: string;
position: string;
number: number;
country: string;
points: number;
rebounds: number;
assists: number;
};

type PlayerCardProps = {
player: Player;
onSelect: (player: Player) => void;
isSelected: boolean;
};

// This component displays a single player card
export default function PlayerCard({ player, onSelect, isSelected }: PlayerCardProps) {

return (
<div className={isSelected ? "player-card selected-card" : "player-card"}>

<h3>{player.name}</h3>
<p>Team: {player.team}</p>
<p>Position: {player.position}</p>

<div className="card-buttons">

{/* When clicked, this sends the player back to the parent page */}
<button className="main-button" onClick={() => onSelect(player)}>
View Details
</button>

</div>

</div>
);
}