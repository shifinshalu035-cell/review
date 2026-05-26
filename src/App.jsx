
import { useState } from "react";
import axios from 'axios';
function App(){
  const [name,setName] = useState("");
  const [mail,setMail] = useState("");
  const handleSubmit = async (e) =>{
    e.preventDefault();
    try{
      const response = await axios.get("http://localhost:3001/user")
      const user = response.data;
      const userExixt = user.find((user)=> user.mail== mail);
      if(userExixt){
        alert("the user already exisst");
        return;
      }
      await axios.post("http://localhost:3001/user",{
        name,
        mail,
      }
    )
    alert("user registered successfulllly");
    }
    catch(error){
      console.log(error);
    };
  }

  return(
    <div>
      <form action="" onSubmit={handleSubmit}>
        <input type="text" value={name} placeholder="enetr yiut name" onChange={(e) => setName(e.target.value)} />
        <br />
        <input type="text" value={mail} placeholder="enetr yor email" onChange={(e) => setMail(e.target.value)} />
        <button type="submit">
          submit 
        </button>
      </form>
    </div>

  )
}
export default App;

