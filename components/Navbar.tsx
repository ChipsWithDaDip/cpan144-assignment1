"use client";

import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  // This state is for showing and hiding a message
  const [showMessage, setShowMessage] = useState(false);

  return (
    <nav className="navbar">
      <div className="nav-left">
        <h2>The Best Players In the NBA Today</h2>
      </div>

      <div className="nav-links">
        <Link href="/">Home</Link>
        <Link href="/players">Players</Link>
        <Link href="/favorites">Favorites</Link>
      </div>

      <button
        className="nav-button"
        onClick={() => setShowMessage(!showMessage)}
      >
        {showMessage ? "Hide Message" : "Show Message"}
      </button>

      {showMessage && (
        <p className="nav-message">
          This list was created for the 2026 NBA season.
        </p>
      )}
    </nav>
  );
}