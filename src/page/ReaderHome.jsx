import "../styles/ReaderHome.css";
import { useNavigate } from "react-router-dom";
import StoryCard from "../components/StoryCard";
const stories = [
  {
    title: "The Last Mage",
    author: "Prakhar",
    rating: "4.8",
    views: "12.4K",
    genre: "Fantasy",
    chapters: "45",
  },

  {
    title: "Silent Moon",
    author: "Ava",
    rating: "4.7",
    views: "9.2K",
    genre: "Romance",
    chapters: "32",
  }
];
function ReaderHome() {
  const navigate = useNavigate();
  return (
    <div className="reader-page">

      <header className="reader-header">

       <button
          className="back-btn"
          onClick={() => navigate("/")}
       >
  ←
      </button>

        <input
          className="search-box"
          type="text"
          placeholder="Search stories..."
        />

        <div className="profile">
          👤
        </div>

      </header>
      <nav className="reader-nav">
      <button className="active">Trending</button>
      <button>Genres</button>
      <button>History</button>
      <button>Authors</button>
</nav>
<section className="trending-section">

  <div className="section-header">
    <h2>🔥 Trending Stories</h2>

    <button className="see-all-btn">
      See All →
    </button>
  </div>
  <div className="story-row">

  {stories.map((story) => (
    <StoryCard
      title={story.title}
      author={story.author}
      rating={story.rating}
      views={story.views}
      genre={story.genre}
      chapters={story.chapters}
    />
  ))}

</div>

</section>
<section className="trending-section">

  <div className="section-header">
    <h2>🧙 Fantasy</h2>

    <button className="see-all-btn">
      See All →
    </button>
  </div>
  <div className="story-row">

  {stories.map((story) => (
    <StoryCard
      title={story.title}
      author={story.author}
      rating={story.rating}
      views={story.views}
      genre={story.genre}
      chapters={story.chapters}
    />
  ))}

</div>

</section>

    </div>
  );
}

export default ReaderHome;