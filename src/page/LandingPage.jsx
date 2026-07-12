import { Link } from "react-router-dom";
function LandingPage() {
  return (
    <div className="container">
      <header className="navbar">
        <h1 className="logo">NovelNest</h1>

        <Link to="/login">
            <button className="login-btn">Login</button>
        </Link>
      </header>

      <main className="cards">
        <Link to="/reader" className="card-link">
          <div className="card read-card">
           <div className="emoji">📖</div>
             <h2>READ</h2>
          </div>
        </Link>

        <Link to="/writer" className="card-link">
          <div className="card write-card">
             <div className="emoji">✍️</div>
               <h2>WRITE</h2>
          </div>
        </Link>
      </main>
    </div>
  );
}

export default LandingPage;