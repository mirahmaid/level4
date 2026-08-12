import "./EditTask.css";
import Header from "../../component/Header";
import Footer from "../../component/Footer";
import { Helmet } from "react-helmet-async";
import { auth } from "../../firebase/Config";
import { useAuthState } from "react-firebase-hooks/auth";
import TitleSection from "./TitleSection";
import SubTaskSection from "./SubTaskSection";
import ButtonsSection from "./ButtonsSection";
import {useParams} from "react-router";
const EditTask = () => {
  const [user, loading, error] = useAuthState(auth);
  let {stringId} = useParams();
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
    if(user){
  return (
    <div>
      <Helmet>
        <title>Edit Task Pges</title>
      </Helmet>
      <Header />
      <div className="edit-task">
       {/* title  */}
      <TitleSection user={user} id ={stringId}/>
       {/* sub task */}
      <SubTaskSection user={user} id ={stringId}/>
       {/* buttons */}
      <ButtonsSection user={user} id ={stringId}/>
      </div>
      <Footer />
    </div>
  );
  }
}

export default EditTask;