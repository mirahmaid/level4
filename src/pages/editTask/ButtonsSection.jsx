import { useCollection } from "react-firebase-hooks/firestore";
import { collection } from "firebase/firestore";
import { db, auth } from "../../firebase/Config";
export default function ButtonsSection({user,id}) {
  const [value, loading, error] = useCollection(collection(db, user.uid));
  return (
 <section className="center mtt">
          <button className="add-more-btn">
            Add more <i className="fas fa-plus"></i>
          </button>

          <div>
            <button className="delete">Delete task</button>
          </div>
        </section>
  )
}