import React, { useEffect, useState } from 'react'

const App = () => {
  const [num, setNum] = useState(20)
  function changeNum() {
    setNum(num + 1);
  }
  return (
    <div>
      <h1>Value of a is {num}</h1>
      <button onClick={changeNum}>click</button>
    </div>
  )
}

export default App
