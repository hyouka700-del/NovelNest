import { useState, useEffect } from "react";
import "./WriteDashboard.css";

import Sidebar from "../../components/Sidebar";
import StoryEditor from "../../components/StoryEditor";
import PublishModal from "../../components/PublishModal";

import storiesData from "../../data/stories";

const STORAGE_KEY = "novelnest_stories";

export default function WriteDashboard() {
  const [stories, setStories] = useState([]);
  const [selectedStory, setSelectedStory] = useState(null);

  const [filter, setFilter] = useState("All");

  const [showPublishModal, setShowPublishModal] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (saved) {
      setStories(JSON.parse(saved));
    } else {
      setStories(storiesData);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(stories)
    );
  }, [stories]);

  const createStory = () => {
    const story = {
      id: Date.now(),

      title: "Untitled Story",

      genre: "",

      description: "",

      tags: "",

      content: "",

      status: "Draft",

      editable: true,

      createdAt: new Date().toLocaleDateString(),

      lastEdited: new Date().toLocaleString(),
    };

    setStories([story, ...stories]);

    setSelectedStory(story);
  };

  const updateStory = (updated) => {
    updated.lastEdited = new Date().toLocaleString();

    const updatedStories = stories.map((story) =>
      story.id === updated.id ? updated : story
    );

    setStories(updatedStories);

    setSelectedStory(updated);
  };

  const publishStory = () => {
    const updated = {
      ...selectedStory,
      status: "Completed",
      editable: false,
    };

    updateStory(updated);

    setShowPublishModal(false);
  };

  const filteredStories =
    filter === "All"
      ? stories
      : stories.filter((story) => story.status === filter);

  return (
    <div className="write-page">

      <Sidebar
        stories={filteredStories}
        selectedStory={selectedStory}
        setSelectedStory={setSelectedStory}
        createStory={createStory}
        filter={filter}
        setFilter={setFilter}
      />

      <main className="write-main">

        {!selectedStory ? (

          <div className="welcome">

            <h1>Welcome Writer ✍️</h1>

            <p>

              Create a new story or continue an existing one.

            </p>

            <button onClick={createStory}>

              + New Story

            </button>

          </div>

        ) : (

          <StoryEditor
            story={selectedStory}
            updateStory={updateStory}
            closeEditor={() => setSelectedStory(null)}
            publish={() => setShowPublishModal(true)}
          />

        )}

      </main>

      <PublishModal
        open={showPublishModal}
        close={() => setShowPublishModal(false)}
        publish={publishStory}
      />

    </div>
  );
}