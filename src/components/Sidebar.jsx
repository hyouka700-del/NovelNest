import "./Sidebar.css";
import {
  Plus,
  Search,
  BookOpen,
  FileText,
  Clock3,
  CheckCircle2,
  PauseCircle,
} from "lucide-react";
import { useMemo, useState } from "react";

export default function Sidebar({
  stories,
  selectedStory,
  setSelectedStory,
  createStory,
  filter,
  setFilter,
}) {

  const [search, setSearch] = useState("");

  const filters = [
    {
      title: "All",
      icon: <BookOpen size={18} />,
    },
    {
      title: "Draft",
      icon: <FileText size={18} />,
    },
    {
      title: "Ongoing",
      icon: <Clock3 size={18} />,
    },
    {
      title: "Completed",
      icon: <CheckCircle2 size={18} />,
    },
    {
      title: "Hiatus",
      icon: <PauseCircle size={18} />,
    },
  ];

  const filteredStories = useMemo(() => {

    let list = stories;

    if (filter !== "All") {
      list = list.filter((story) => story.status === filter);
    }

    if (search.trim() !== "") {

      list = list.filter((story) =>
        story.title
          .toLowerCase()
          .includes(search.toLowerCase())
      );

    }

    return list;

  }, [stories, filter, search]);

  return (

    <aside className="sidebar">

      <div className="sidebar-header">

        <h2>My Stories</h2>

        <button
          className="new-story-btn"
          onClick={createStory}
        >

          <Plus size={18} />

        </button>

      </div>

      <div className="search-box">

        <Search size={18} />

        <input
          type="text"
          placeholder="Search..."
          value={search}
          onChange={(e)=>setSearch(e.target.value)}
        />

      </div>

      <div className="filter-list">

        {filters.map((item)=>(
          <button

            key={item.title}

            className={
              filter===item.title
              ? "filter-btn active-filter"
              : "filter-btn"
            }

            onClick={()=>setFilter(item.title)}

          >

            {item.icon}

            <span>{item.title}</span>

          </button>
        ))}

      </div>

      <div className="stories">

        {filteredStories.length===0 && (

          <div className="empty">

            No stories

          </div>

        )}

        {filteredStories.map((story)=>(

          <div

            key={story.id}

            className={
              selectedStory?.id===story.id
              ? "story-card active-story"
              : "story-card"
            }

            onClick={()=>setSelectedStory(story)}

          >

            <h4>

              {story.title}

            </h4>

            <p>

              {story.genre || "No Genre"}

            </p>

            <span
              className={`badge ${story.status.toLowerCase()}`}
            >

              {story.status}

            </span>

          </div>

        ))}

      </div>

    </aside>

  );

}