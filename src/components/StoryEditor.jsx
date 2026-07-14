import { useEffect, useMemo, useState } from "react";
import "./StoryEditor.css";

import {
  BookOpen,
  X,
  Save,
  Send,
  Tag,
  Type,
  FileText,
} from "lucide-react";

export default function StoryEditor({
  story,
  updateStory,
  closeEditor,
  publish,
}) {

  const [title, setTitle] = useState("");
  const [genre, setGenre] = useState("");
  const [description, setDescription] = useState("");
  const [tags, setTags] = useState("");
  const [content, setContent] = useState("");

  useEffect(() => {

    if (!story) return;

    setTitle(story.title || "");
    setGenre(story.genre || "");
    setDescription(story.description || "");
    setTags(story.tags || "");
    setContent(story.content || "");

  }, [story]);

  const words = useMemo(() => {

    return content
      .trim()
      .split(/\s+/)
      .filter(Boolean).length;

  }, [content]);

  const readingTime = Math.max(
    1,
    Math.ceil(words / 200)
  );

  const saveDraft = () => {

    updateStory({

      ...story,

      title,

      genre,

      description,

      tags,

      content,

      status: "Draft",

    });

  };

  return (

    <div className="editor">

      <div className="editor-header">

        <div className="editor-title">

          <BookOpen size={28}/>

          <h2>Story Editor</h2>

        </div>

        <button
          className="close-btn"
          onClick={closeEditor}
        >

          <X size={20}/>

        </button>

      </div>

      <div className="editor-form">

        <div className="row">

          <div className="field">

            <label>

              <Type size={16}/>

              Title

            </label>

            <input

              value={title}

              disabled={!story.editable}

              onChange={(e)=>setTitle(e.target.value)}

              placeholder="Enter title"

            />

          </div>

          <div className="field">

            <label>

              <BookOpen size={16}/>

              Genre

            </label>

            <select

              value={genre}

              disabled={!story.editable}

              onChange={(e)=>setGenre(e.target.value)}

            >

              <option value="">Select Genre</option>

              <option>Fantasy</option>

              <option>Romance</option>

              <option>Adventure</option>

              <option>Thriller</option>

              <option>Science Fiction</option>

              <option>Drama</option>

              <option>Horror</option>

              <option>Mystery</option>

            </select>

          </div>

        </div>

        <div className="field">

          <label>

            <Tag size={16}/>

            Tags

          </label>

          <input

            value={tags}

            disabled={!story.editable}

            onChange={(e)=>setTags(e.target.value)}

            placeholder="magic, action, romance..."

          />

        </div>

        <div className="field">

          <label>

            <FileText size={16}/>

            Description

          </label>

          <textarea

            rows={3}

            value={description}

            disabled={!story.editable}

            onChange={(e)=>setDescription(e.target.value)}

            placeholder="Write a short description..."

          />

        </div>

        <div className="field">

          <label>

            Story

          </label>

          <textarea

            className="story-area"

            value={content}

            disabled={!story.editable}

            onChange={(e)=>setContent(e.target.value)}

            placeholder="Start writing your story..."

          />

        </div>

        <div className="stats">

          <span>

            Words: <strong>{words}</strong>

          </span>

          <span>

            Reading Time: <strong>{readingTime} min</strong>

          </span>

          <span>

            Last Edited

            <strong>

              {" "}

              {story.lastEdited || "Today"}

            </strong>

          </span>

        </div>

        {story.editable ? (

          <div className="actions">

            <button

              className="draft-btn"

              onClick={saveDraft}

            >

              <Save size={18}/>

              Save Draft

            </button>

            <button

              className="publish-btn"

              onClick={publish}

            >

              <Send size={18}/>

              Publish

            </button>

          </div>

        ) : (

          <div className="published">

            ✅ This story has already been published.

          </div>

        )}

      </div>

    </div>

  );

}