function ReaderHome() {
  return (
    <div>
      <header className="reader-navbar">
        <button>⬅ Back</button>

        <input
          type="text"
          placeholder="Search stories..."
        />

        <div className="profile-circle">
          👤
        </div>
      </header>

      <hr />

      <nav className="reader-menu">
        <button>Trending</button>
        <button>Genres</button>
        <button>History</button>
        <button>Authors</button>
      </nav>

      <h2>Trending Stories</h2>
    </div>
  );
}

export default ReaderHome;