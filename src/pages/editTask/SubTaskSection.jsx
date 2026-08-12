import { useDocument } from "react-firebase-hooks/firestore";
import { doc } from "firebase/firestore";
import { db } from "../../firebase/Config.js";
import Moment from "react-moment";

export default function SubTaskSection({ user, id,completedCheckbox,trashIcon }) {
  const [value, loading, error] = useDocument(doc(db, user.uid, id));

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
            <input  onChange={async (eo) => {
                completedCheckbox(eo)
              }
              }
            checked={data.completed} id="checkbox" type="checkbox" />
            <label htmlFor="checkbox">Completed</label>
          </div>
        </div>

        <ul>
          {data.details.map((item) => {
            return (
              <li className="card-task flex" key={item}>
                <p>{item}</p>
                <i onClick={() => {
                trashIcon(item);
              }
              }
                className="fas fa-trash"></i>
              </li>
            );
          })}
        </ul>
      </section>
    );
  }

  return null;
}