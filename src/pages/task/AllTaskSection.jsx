import { Link } from "react-router-dom";
import { useCollection } from "react-firebase-hooks/firestore";
import { collection } from "firebase/firestore";
import { db } from "../../firebase/Config";
import Moment from "react-moment";
import { orderBy, query, limit ,where} from "firebase/firestore";
import { useState } from "react";

export default function AllTaskSection({ user }) {
  const allTask = query(collection(db, user.uid), orderBy("id"));
  const completedTask = query(collection(db, user.uid), where("completed", "==", true));
  const notcompletedTask = query(collection(db, user.uid), where("completed", "==", false));
  const [data, setData] = useState(
    query(collection(db, user.uid), orderBy("id"))
  );
  const [value, loading, error] = useCollection(
    data
  );
    const [selectValue, setSelectValue] = useState("a");
  const [fullOpacity, setFullOpacity] = useState(false);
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
          <select value={selectValue} onChange={(eo) => {
            console.log(eo.target.value)
            if (eo.target.value === "a"){
              setFullOpacity(false);
              setSelectValue("a");
              setData(allTask)
            } else if (eo.target.value === "b"){
              setSelectValue("b");
              setData(completedTask)
            }else if (eo.target.value === "c"){
              setSelectValue("c");
              setData(notcompletedTask)
            }
          }
          }
          id="options">
            <option value="">All Tasks</option>
            <option value="">Completed</option>
            <option value="">Not Completed</option>
          </select>
        { selectValue === "a" && <div>
            <button style={{opacity:fullOpacity? 1 : 0.5}}
            onClick={() => {
            setFullOpacity(true);
            setData(query(collection(db, user.uid), orderBy("id","desc")))
            }
            }>Newest first</button>
            <button  style={{opacity:fullOpacity? 0.5 : 1}}
            onClick={() => {
              setFullOpacity(false);
              setData(query(collection(db, user.uid), orderBy("id","asc")))
            }
            }>Oldest first</button>
        </div>}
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
