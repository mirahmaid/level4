import "./EditTask.css";
import Header from "../../component/Header";
import Footer from "../../component/Footer";
import { Helmet } from "react-helmet-async";
import { auth, db } from "../../firebase/Config.js";
import { useAuthState } from "react-firebase-hooks/auth";
import TitleSection from "./TitleSection";
import SubTaskSection from "./SubTaskSection";
import ButtonsSection from "./ButtonsSection";
import { useParams } from "react-router";
import { arrayRemove, deleteDoc, doc, updateDoc } from "firebase/firestore";
import { useNavigate } from "react-router";
import { useState } from "react";

const EditTask = () => {
let navigate = useNavigate();
  const [user, loading, error] = useAuthState(auth);
 const [showData, setShowData] = useState(false);
  let { stringId } = useParams();

  const titleInput = async (eo) => {
    if (!user || !stringId) return;

    await updateDoc(doc(db, user.uid, stringId), {
      titleTask: eo.target.value,
    });
  };

     const completedCheckbox = async (eo) => {
      if (eo.target.checked) {
await updateDoc(doc(db, user.uid, stringId), {
completed: true
});
}else{
await updateDoc(doc(db, user.uid, stringId),{
completed: false
});

    }
    }

    const trashIcon = async (item) => {
      await updateDoc(doc(db, user.uid, stringId), {
details: arrayRemove(item),
});
    const addMoreBTN = (eo) => {
      
    }
    
    const deleteBTN = async() => {
        setShowData(true);
        await deleteDoc(doc(db, user.uid, stringId));
        navigate("/Tasks");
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

  if (!user) {
    return (
      <div>
        <Header />
        <main>
          <p>Please login first.</p>
        </main>
        <Footer />
      </div>
    );
  }

  if (!stringId) {
    return (
      <div>
        <Header />
        <main>
          <p>Task ID not found.</p>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div>
      <Helmet>
        <title>Edit Task Page</title>
      </Helmet>

      <Header />
        {showData ? (
          <main>
            <p>waiting delete...</p>
          </main>
        ) : (
      <div className="edit-task">
        {/* title */}
        <TitleSection
          user={user}
          id={stringId}
          titleInput={titleInput}
        />

        {/* sub task */}
        <SubTaskSection
          user={user}
          id={stringId}
           completedCheckbox={completedCheckbox}  trashIcon={trashIcon}
        />

        {/* buttons */}
        <ButtonsSection
          user={user}
          id={stringId}
        />
      </div>
        )}
      <Footer />
    </div>
  );
}
};

export default EditTask;