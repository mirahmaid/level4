import { useCollection } from "react-firebase-hooks/firestore";
import { collection } from "firebase/firestore";
import { db, auth } from "../../firebase/Config";
export default function TitleSection({user}) {
  const [value, loading, error] = useCollection(collection(db, user.uid));
  return (
 <section className="title center">
          <h1>
            <input
              value={"React.js"}
              className="title-input center"
              type="text"
            />
            <i className="fas fa-edit"></i>
          </h1>
        </section>
  )
}