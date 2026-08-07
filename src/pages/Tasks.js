import Footer from "../component/Footer";
import Header from "../component/Header";
import { Helmet } from "react-helmet-async";
import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuthState } from "react-firebase-hooks/auth";
import { auth } from "../firebase/Config";
import { db } from "../firebase/Config";
import ReactLoading from 'react-loading';
import Model from "shared/Model";
import "./Tasks.css";
import { doc, setDoc } from "firebase/firestore";
export default function Tips() {
    const [array, setArray] = useState([]);
        const [showMessage, setShowMessage] = useState(false);
    const [title, setTitle] = useState("");
    const [showLoading, setShowLoading] = useState(false);
    const [subTask, setSubTask] = useState("");
    const addBTN = () => {
  array.push(subTask);
  console.log(array)
  setSubTask("")
}

    const [user, loading, error] = useAuthState(auth);
  const [showModel, setShowModel] = useState(false);
  let navigate = useNavigate();
  useEffect(() => {
    if (!user && !loading) {
      navigate("/");
    }
    if (user && !user.emailVerified) {
      navigate("/");
    }
  }, [user, loading, navigate]);
  const closeModel = () => {
    setShowModel(false);
  };
  if (loading) {
    return (
      <div>
        <Header />
        <main>
          <p>Loading..............</p>
        </main>
        <Footer />
    </div>
    );
  }
  if (error) {
    return (
      <div>
        <Header />
        <main>
          <p>Error: {error.message}</p>
        </main>
        <Footer />
      </div>
    );
  }
  if (user && user.emailVerified) {
    return (
      <>
        <Helmet>
          <title>Web Dev Roadmap - Tips</title>
        </Helmet>
        <Header />
        <main className="task">
          <section className="layout">
            {/* Filter tasks */}
            <section className="btns flex">
              <select id="options">
                <option value="">
                  All Tasks
                </option>
                <option value="">
                  Completed
                </option>
                <option value="">
                  Not Completed
                </option>
              </select>
              <button>
                Newest first
              </button>
              <button>
                Oldest first
              </button>
              <button
                className="add-task"
                onClick={() => {
                  setShowModel(true);
                }}
              >
                Add Task <i className="fa-solid fa-plus"></i>
              </button>
              {
                showModel && (
                  <Model closeModel={closeModel}>
                    <div className="task-model">
                      <input
                        required
                        placeholder="task"
                        type="text"
                        onChange={(eo) => {
                          setTitle(eo.target.value)
                        }
                        }
                        value={title}
                      />
                      <div className="sub-task">
                        <input onChange={(eo) => {
                          setSubTask(eo.target.value)
                        }
                        }
                          required
                          placeholder="sub task"
                          type="text"
                          value={subTask}
                        />
                        <button
                          onClick={(eo)=>{
                            eo.preventDefault();
                            addBTN()
                          }}
                        > add
                        </button>
                      </div>
                      {array.map((item) => (
                        <li key={item}>{item}</li>
                      )
                      )}
              
                      <button
                        onClick={async(eo)=>{
                          eo.preventDefault();
                        setShowLoading(true);
                          const idTask=new Date().getTime();
                        await setDoc(doc(db, user.uid, `${idTask}`), {    
                        id : idTask,
                        titleTask:title,
                        details:array,
                          });
                          setShowLoading(false);
                          setArray([])
                          setTitle([])
                          setShowModel(false);
                          setShowMessage(true);
                          setTimeout(() => {
                            setShowMessage(false);
                          }, 5000)
                          
                        console.log("done")

                        }}
                      >
                      
                {showLoading?<ReactLoading type={"spin"} color={"white"} height={20} width={20} /> :"Submit"}     
                      </button>
                    </div>
                  </Model>
                )
              }
              <p className ="success-message"
              style={{right:showMessage?"10vw":"100vw"}} >task added successfully <i className="fa-solid fa-check"></i></p>
            </section>
            <section className="tasks-wrapper">
              {/* Tasks */}
              <section className="flex all-task">
                <article
                  dir="auto"
                  className="one-task"
                >
                  <Link to="/edit-task">
                    <h2>
                      New Tasks
                    </h2>
                    <ul>
                      <li>
                        Sub task1
                      </li>
                      <li>
                        Sub task2
                      </li>
                      <p className="time">
                        a day ago
                      </p>
                    </ul>
                  </Link>
                </article>
              </section>
            </section>
          </section>
        </main>
        <Footer />
      </>
    );
  }
}