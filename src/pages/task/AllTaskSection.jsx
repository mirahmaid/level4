import { Link } from "react-router-dom";
import { useCollection } from "react-firebase-hooks/firestore";
import { collection } from "firebase/firestore";
import { db } from "../../firebase/Config";
import Moment from "react-moment";
import { orderBy, query, limit } from "firebase/firestore";

export default function AllTaskSection({ user }) {
  const [value, loading, error] = useCollection(
    query(collection(db, user.uid), orderBy("id"), limit(1)),
  );
  if (loading) {
    return (
      <div>
        <main>
          <p>Loading..............</p>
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
    console.log(value.docs.length);
    return (
      <div>
        <section className="btns flex">
          <select id="options">
            <option value="">All Tasks</option>
            <option value="">Completed</option>
            <option value="">Not Completed</option>
          </select>
          <button>Newest first</button>
          <button>Oldest first</button>
        </section>
        <section className="flex all-task">
          {value.docs.length === 0 && (
            <h1>Congratulation! you have completed your tasks</h1>
          )}
          {value.docs.map((item) => {
            return (
              <Link to={`/edit-task/${item.data().id}`}>
                <article key={item.id} dir="auto" className="one-task">
                  <h2>{item.data().titleTask}</h2>
                  <ul>
                    {item.data().details.map((item, index) => {
                      if (index < 2) {
                        return <li>{item}</li>;
                      } else {
                        return false;
                      }
                    })}
                    <p className="time">
                      <Moment fromNow date={item.data().id} />
                    </p>
                  </ul>
                </article>
              </Link>
            );
          })}
        </section>
      </div>
    );
  }
}
v;
