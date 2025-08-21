
import './App.css'
import Counter from './Counter'
import Team from './Team'
import Users from './Users'
import Friends from './Friends'

function App() {
  function handleClick (){
    alert("button clicked")
  }
  const handleClick2 = ()=>{
    alert('I am cilcked')
  }
  const handleClick4 =(num)=>{
    alert(num+5);
  }
  return (
    <>
      <h1>React Core Concepts 2</h1>
      
      <Friends></Friends>

      <Users></Users>

      <Team></Team>

      <Counter></Counter>
      <button onClick={handleClick}>Click Me</button>
      <button onClick={handleClick2}>Click2</button>
      <button
        onClick={() => {
          alert("third clicked");
        }}
      >
        third clicked
      </button>
      <button onClick={() => handleClick4(3)}>four</button>
    </>
  );
}

export default App
