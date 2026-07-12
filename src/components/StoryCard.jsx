import "../styles/StoryCard.css";
import fantasyCover from "../assets/covers/fantasy.jpg";
function StoryCard(props) {
  return (
    <div className="story-card">

      <div className="story-cover">
        <img
             src={fantasyCover}
             alt={props.title}
        />
      </div>

      <h3>{props.title}</h3>

        <p className="author">
          by {props.author}
        </p>

        <p>⭐ {props.rating}</p>

        <p>👁️ {props.views}</p>

        <p>📚 {props.genre}</p>

        <p>📖 {props.chapters} Chapters</p>

    </div>
  );
}

export default StoryCard;