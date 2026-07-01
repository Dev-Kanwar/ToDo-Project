import React , { useState } from 'react'

const App = () => {
  const [title, setTitle] = useState('');
  const [details,setDetails] = useState('')

  const[task,setTask]=useState([]);

  const formhandling=(e)=>{
    e.preventDefault();
    const copyTask=[...task]
    copyTask.push({title,details})
    setTask(copyTask)
    setTitle('')
    setDetails('')
  }
  const deleteNote=(idx)=>{
    console.log(idx)
    const copyTask=[...task];
    copyTask.splice(idx,1);
    setTask(copyTask)
  
  }


  return (
    <div className='h-screen lg:overflow-hidden lg:flex bg-black text-white gap-10'>
      <form onSubmit={(e)=>{
          formhandling(e)
        }}  className='flex lg:w-1/2 gap-4 flex-col items-start p-10'>
          <h1 className="text-2xl font-bold mb-4">Add New Note</h1>

        <input onChange={(e)=>{
          setTitle(e.target.value)
        }} value={title} type="text" placeholder="Add a new todo..." className='px-5 py-2 border-2 rounded w-full outline-none'/>

        <textarea type="text" onChange={(e)=>{
          setDetails(e.target.value)
        }} value={details} placeholder="Enter details..." className='px-5 h-32 py-2 border-2 rounded w-full outline-none'/>
        <button className='bg-white px-5 py-2 rounded text-black w-full'>Add Notes</button>
      </form>
      <div className="p-10 lg:w-1/2 lg:border-l-2 border-white minh-90vh bg-black">
      <h1 className="text-2xl font-bold mb-4">My Notes</h1>
      <div className="flex flex-wrap gap-4 overflow-y-auto h-full">
      {
        task.map((e,idx)=>{
          return(
            <div key={idx} className="h-60 w-50 flex flex-col justify-between items-start rounded-2xl bg-[url('https://static.vecteezy.com/system/resources/previews/037/152/677/non_2x/sticky-note-paper-background-free-png.png')] bg-cover text-black px-2 py-8" relative>
              <div>
              <h1 className="text-lg font-bold p-2">{e.title}</h1>
              <p className="p-2 text-s">{e.details}</p>
            </div>
            <button className='w-full bg-red-600 text-white rounded active:scale-95 text-xs font-bold py-1 cursor-pointer' onClick={()=>{
              deleteNote(idx);
            }}>Delete Note</button>
            </div>
          )
        })
      }
      </div>
      </div>
    </div>
  )
}

export default App