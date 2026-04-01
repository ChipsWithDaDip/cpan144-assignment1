export default function HomePage() {
  return (
    <div className="card home-card">
      <h1>Top 5 NBA Players</h1>
      <h2>By Arman Dhillon</h2>

      <p>
        Welcome to my site created to display the best players in the NBA today. This was made for CPAN 144 Assignment 1.
      </p>

      <p>
        This app was created to display the current best players
        in the NBA and to allow the user to select who they think is the best.
      </p>

      <div className="info-box">
        <h3>Browse Pages</h3>

      <div className="home-links">
      <a href="/" className="home-link">
      Home
      </a>
      <a href="/players" className="home-link">
      Players
      </a>
      <a href="/favorites" className="home-link">
      Favorites
      </a>
      </div>
      </div>
    </div>
  );
}