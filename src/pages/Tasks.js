import Footer from "../component/Footer";
import Header from "../component/Header";
import { Helmet } from "react-helmet-async";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuthState } from "react-firebase-hooks/auth";
import { auth } from "../firebase/Config";
import './Tasks.css';
export default function Tips() {
  const [user, loading, error] = useAuthState(auth);
  let navigate = useNavigate();
  useEffect(() => {
    if (!user && !loading) {
      navigate("/");
    }
    if (user && !user.emailVerified) {
      navigate("/");
    }
  }, [user, loading, navigate]);
  if (loading) {
    return (
      <div>
        <Header />
        <main>
          <p>Initialising User...</p>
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
  if (user){
    if (user.emailVerified){
  return (
    <>
      <Helmet>
        <title>Web Dev Roadmap - Tips</title>
      </Helmet>
      <Header />
      <main className = "task">
        <section className = "layout">
          {/* Filter tasks */}
          <section  className ="btns flex">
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
            <button className = "add-task">
              Add Task + <i className="fa-solid fa-plus"></i>
            </button>
          </section>
          <section className = "tasks-wrapper">
          {/* Tasks */}
          <section className = "flex all-task">
            <article dir="auto" className="one-task">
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
                <p className = "time ">
                  a day ago
                </p>
              </ul>
            </article>
            <article dir="auto" className = "one-task">
              <h2>
                تاسك جديدة
              </h2>
              <ul>
                <li>
                  تاسك فرعية 1
                </li>
                <li>
                  تاسك فرعية 2
                </li>
                <p>
                  a day ago
                </p>
              </ul>
            </article>
          </section>
        </section>
        </section>
      </main>
      <Footer />
    </>
  );
}  }
  }