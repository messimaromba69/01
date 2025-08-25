  import { useState } from "react";
  
  function App(){
    const [count, setCount] = useState(0);
    
    
    const incrementCount = () => {
      setCount(count + 1);
    }
    
  const decrementCount = () => {
    setCount(count - 1);
  };

  const zero= () => {
    setCount( 0);
  }



    return (
      <div className="contador-container">
      <h1>Contador de Cliques</h1>
      <p>Cliques: {count}</p>
      <button className="increment" onClick={incrementCount}>Clique aqui</button>
      <button lassName="decrement" onClick={decrementCount}>Clique Aqui</button>
      <button lassName="zerar" onClick={zero}>zerar</button>
      </div>
    );
  }

  export default App;