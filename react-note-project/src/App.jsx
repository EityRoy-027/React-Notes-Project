import { useState } from "react"


function App() {
  
 const [input, setInput] = useState(''); 
 const [strings, setString] = useState([]);
 function addButton(){
  
  setString(input);
  setString([...strings,input]);
 }

  return (
    <>
  <div className="h-screen flex justify-center items-center">
<div className="font-bold text-4xl h-[600px] w-[500px] bg-pink-300 rounded-xl flex flex-col justify-around items-center">

<div className="font-bold text-4xl underline">Notes App</div>
<div className="flex justify-center items-center gap-8">
 
    <input onChange={ (e) => setInput(e.target.value)} className="w-[300px] h-[80px] rounded-xl pl-3 text-sm border-1 border-pink-500" placeholder="Write a Note" type="text" />
    <button onClick={addButton} className="w-[100px] h-[60px] text-sm rounded-md bg-pink-500 text-white font-bold ">Add</button>
  
</div>

<div className="h-[280px] w-[450px] bg-pink-200 rounded-xl p-10 text-xl text-red-700 ">
 
 {
  strings.map((n,index) =>(
    <li
      key={index}>
      
      {n}
    </li>
  )
  )
 }
 
</div>           

</div>

  </div>    
           
        
      
    </>
  )
}

export default App
