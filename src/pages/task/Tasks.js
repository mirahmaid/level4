import Footer from "../../component/Footer";
import Header from "../../component/Header";
import { Helmet } from "react-helmet-async";
import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuthState } from "react-firebase-hooks/auth";
import { auth, db } from "../../firebase/Config";
import ReactLoading from "react-loading";
import Model from "shared/Model";
import "./Tasks.css";
import { doc, setDoc } from "firebase/firestore";

export default function Tasks(){
const [array, setArray] = useState<string[]>([]);
const [showMessage,setShowMessage]=useState(false);
const [title,setTitle]=useState("");
const [showLoading,setShowLoading]=useState(false);

const [subTask,setSubTask]=useState("");
const [showModel,setShowModel]=useState(false);

const [user,loading,error]=useAuthState(auth);

let navigate=useNavigate();

useEffect(()=>{
if(!user&&!loading){
navigate("/");
}
if(user&&!user.emailVerified){
navigate("/");
}
},[user,loading,navigate]);
  const closeModel = () => {
    setShowModel(false);
    setTitle("");
    setArray([]);
  };
  const titleInput = (eo) => {
    setTitle(eo.target.value);
  };
  const datailsInput = (eo) => {
    setSubTask(eo.target.value);
  };
const addBTN=(eo)=>{
eo.preventDefault();
if (!array.includes(subTask)){
setArray([...array,subTask]);
}
setSubTask("");
};

const submitBTN=async(eo)=>{
eo.preventDefault();
setShowLoading(true);
  if (!user) return;
  setShowLoading(true);
const idTask=new Date().getTime();

await setDoc(doc(db,user.uid,`${idTask}`),{
id:idTask,
titleTask:title,
details:array,
completed :false,
});

setShowLoading(false);
setArray([]);
setTitle("");
setShowModel(false);
setShowMessage(true);

setTimeout(()=>{
setShowMessage(false);
},5000);

console.log("done");
};

if(loading){
return <h1>Loading.............</h1>
}

if(error){
return <h1>Error: {error.message}</h1>
}

if(user&&user.emailVerified){
return(
<>
<Helmet>
<title>Web Dev Roadmap - Tasks</title>
</Helmet>

<Header/>

<main>
<section>

<h1>Web Dev Roadmap - Tips</h1>

<button className="add-task" onClick={()=>{
setShowModel(true);
}}>
Add Task
</button>

{
showModel&&(
<Model>

<input
required
placeholder="task"
type="text"
value={title}
onChange={(eo)=>{
setTitle(eo.target.value)
}}
/>

<input
required
placeholder="sub task"
type="text"
value={subTask}
onChange={(eo)=>{
setSubTask(eo.target.value)
}}
/>

<button onClick={addBTN}>
add
</button>

{
array.map((item,index)=>(
<p key={index}>{item}</p>
))
}

<button onClick={submitBTN}>
{
showLoading?
<ReactLoading type="spin" color="white" height={20} width={20}/>
:
"Submit"
}
</button>

</Model>
)
}

<p className="success-message" style={{right:showMessage?"10vw":"100vw"}}>
task added successfully ✔
</p>

<section className="tasks-wrapper">
<section className="flex all-task">
<article dir="auto" className="one-task">
<Link to="/edit-task">
<h2>New Tasks</h2>
<ul>
<li>Sub task1</li>
<li>Sub task2</li>
<p className="time">a day ago</p>
</ul>
</Link>
</article>
</section>
</section>

</section>
</main>

<Footer/>
</>
)
}
}