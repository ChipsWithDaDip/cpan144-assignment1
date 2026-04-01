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

type PlayerDetailsProps = {
player: Player | null;
onHide: () => void;
};

export default function PlayerDetails({ player, onHide }: PlayerDetailsProps) {

// If no player is selected, nothing is shown // 
if (!player) {
return null;
}

return (
<div className="details-box">

<h2>Player Details</h2>

<p><strong>Name:</strong> {player.name}</p>
<p><strong>Team:</strong> {player.team}</p>
<p><strong>Position:</strong> {player.position}</p>
<p><strong>Jersey Number:</strong> {player.number}</p>
<p><strong>Country:</strong> {player.country}</p>

<div className="stats-box">
<h3>2026 Season Averages</h3>
<p><strong>Points:</strong> {player.points}</p>
<p><strong>Rebounds:</strong> {player.rebounds}</p>
<p><strong>Assists:</strong> {player.assists}</p>
</div>

{/* This button hides the details by clearing the selected player */}
<button className="main-button" onClick={onHide}>
Hide Details
</button>

</div>
);
}