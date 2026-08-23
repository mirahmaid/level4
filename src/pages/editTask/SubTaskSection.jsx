import { useDocument } from "react-firebase-hooks/firestore";
import { doc, arrayUnion, updateDoc } from "firebase/firestore";
import { db } from "../../firebase/Config.js";
import Moment from "react-moment";
import { useState } from "react";

export default function SubTaskSection({
  user,
  id,
  completedCheckbox,
  trashIcon,
}) {
  const [value, loading, error] = useDocument(doc(db, user.uid, id));

  const [showAddTask, setShowAddTask] = useState(false);
  const [subTask, setSubTask] = useState("");

  if (loading) {
    return (
      <div>
        <main>
          <p>Loading...</p>
        </main>
      </div>
    );
  }

  if (error) {
    return (
      <div>
        <main>
          <p>Error: {error.message}</p>
        </main>
      </div>
    );
  }

  if (value) {
    const data = value.data();

    if (!data) return null;

    return (
      <section className="sub-task mtt">
        <div className="parent-time">
          <p className="time">
            Created: <Moment fromNow date={data.id} />
          </p>

          <div>
            <input
              onChange={(eo) => {
                completedCheckbox(eo);
              }}
              checked={data.completed}
              id="checkbox"
              type="checkbox"
            />

            <label htmlFor="checkbox">Completed</label>
          </div>
        </div>

        <ul>
          {data.details.map((item, index) => {
            return (
              <li key={index} className="card-task flex">
                <p>{item}</p>

                <i
                  onClick={() => {
                    trashIcon(item);
                  }}
                  className="fas fa-trash"
                ></i>
              </li>
            );
          })}
        </ul>

        {showAddTask && (
          <form
            style={{ flexDirection: "row" }}
            className="add-new-task"
            onSubmit={async (eo) => {
              eo.preventDefault();

              if (subTask.trim() === "") return;

              await updateDoc(doc(db, user.uid, id), {
                details: arrayUnion(subTask),
              });

              setSubTask("");
              setShowAddTask(false);
            }}
          >
            <input
              onChange={(eo) => {
                setSubTask(eo.target.value);
              }}
              className="add-task"
              type="text"
              value={subTask}
            />

            <button
              type="button"
              className="cancel"
              onClick={() => {
                setShowAddTask(false);
                setSubTask("");
              }}
            >
              Cancel
            </button>

            <button type="submit" className="add">
              Add
            </button>
          </form>
        )}

        <div className="add-more">
          <button
            type="button"
            className="add-more-btn mt"
            onClick={() => {
              setShowAddTask(true);
            }}
          >
            Add more <i className="fas fa-plus"></i>
          </button>
        </div>
      </section>
    );
  }

  return null;
}