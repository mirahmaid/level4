import { useDocument } from "react-firebase-hooks/firestore";
import { doc } from "firebase/firestore";
import { db, auth } from "../../firebase/Config";
export default function TitleSection({user,id}) {
  const [value, loading, error] = useDocument(doc(db, user.uid,id));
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
      if(value){
  return (
 <section className="title center">
          <h1>
            <input
              value={value.data().titleTask}
              className="title-input center"
              type="text"
            />
            <i className="fas fa-edit"></i>
          </h1>
        </section>
  )
}}