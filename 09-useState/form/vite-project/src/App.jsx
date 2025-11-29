import React, { useState } from 'react'

const App = () => {
  const [titele, setTitele] = useState('')
  const submitHandler = (e) => {
    e.preventDefault();
    console.log('Form Submit');
  }
  return (
    <div>
      <form onSubmit={(e) => {
        submitHandler(e)
      }}>
        <input type="text"
          placeholder='Enter Your name'
          onChange={(e) => {
            setTitele(e.target.value);
          }}

          value={titele}
        />
        <button>Submit</button>
      </form>
    </div>
  )
}

export default App
