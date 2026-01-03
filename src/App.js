// import React, {useState} from 'react';
// // import './App.css';
  
// function App() {
//   const [count, setCount] = useState(4) //count = 4

//   function decrementCount() {
//     setCount(prevCount => prevCount - 1)
//   }

//   function incrementCount() {
//     setCount(prevCount => prevCount + 1)
//   }

//   return (
//     <>
//       <button onClick={decrementCount}>-</button>
//       <span>{count}</span>
//       <button onClick={incrementCount}>+</button>
//     </>
//   );
// }

// export default App;


//objectively

import React from 'react';
import Counter from './count'

function App() {
  return (
      <>
        <h1>Counter App</h1>
        <Counter /> 
      </>
  );
}

export default App;



