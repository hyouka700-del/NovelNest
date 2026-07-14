import { AlertTriangle, X, Send } from "lucide-react";
import { useEffect } from "react";
import "./PublishModal.css";

export default function PublishModal({
  open,
  close,
  publish,
}) {

  useEffect(() => {

    const handleEsc = (e) => {

      if (e.key === "Escape") {

        close();

      }

    };

    window.addEventListener("keydown", handleEsc);

    return () => {

      window.removeEventListener("keydown", handleEsc);

    };

  }, [close]);

  if (!open) return null;

  return (

    <div
      className="modal-overlay"
      onClick={close}
    >

      <div
        className="publish-modal"
        onClick={(e)=>e.stopPropagation()}
      >

        <button
          className="modal-close"
          onClick={close}
        >

          <X size={20}/>

        </button>

        <div className="warning-circle">

          <AlertTriangle size={60}/>

        </div>

        <h2>

          Publish Story?

        </h2>

        <p className="subtitle">

          After publishing, this story
          cannot be edited.

        </p>

        <div className="rules">

          <div>

            ✓ Readers can view your story.

          </div>

          <div>

            ✓ Editing will be permanently disabled.

          </div>

          <div>

            ✓ This action cannot be undone.

          </div>

        </div>

        <div className="modal-actions">

          <button
            className="cancel-btn"
            onClick={close}
          >

            Cancel

          </button>

          <button
            className="confirm-btn"
            onClick={publish}
          >

            <Send size={18}/>

            Publish

          </button>

        </div>

      </div>

    </div>

  );

}