import React, { useState } from 'react'

const App = () => {
  const [title, setTitle] = useState('')
  const [details, setDetails] = useState('')
  const [task, setTask] = useState([])
  const submitHandler = (e) => {
    e.preventDefault();
    let copyTask = [...task]
    copyTask.push({ title, details })
    setTask(copyTask)
    setDetails('')
    setTitle('')

    console.log(task);

  };

  return (
    <div className='h-screen lg:flex  bg-black text-white '>
      <form className='flex items-start flex-col gap-4 lg:w-1/2' onSubmit={submitHandler}>
        <h1 className='text-4xl font-bold'>Add Notes</h1>

        <input type="text"
          placeholder='Enter your Notes Heading'
          className=' py-2 w-full font-medium   border-2 rounded outline-none'
          value={title}
          onChange={(e) => {
            setTitle(e.target.value)
          }}
        />

        <input type="text"
          placeholder='Write Details here'
          className=' py-2 w-full font-medium   border-2 rounded outline-none'
          value={details}
          onChange={(e) => setDetails(e.target.value)}
        />
        <button
          className='bg-white w-full outline-none text-black px-5 py-2 rounded active:bg-gray-500'>
          Add Note
        </button>
      </form>
      <div className='  lg:w-1/2 lg:border-l-2 bg-gray-800 flex-wrap p-10'>
        <h1 className='text-4xl font-bold'>Recent Notes</h1>
        <div className='flex flex-wrap gap-5 mt-5 overflow-auto h-full '>
          {task.map(function (elem, idx) {
            return <div key={idx} className="h-52 w-40 rounded-2xl bg-white text-black p-4">
              <h3 className='leading-snug text-xl font-bold'>{elem.title}</h3>
              <p className='mt-2 leading-tight font-medium text-gray-600 '>{elem.details}</p>
            </div>
          })}


        </div>
      </div>
    </div>
  )
}

export default App
