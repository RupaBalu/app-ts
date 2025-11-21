import React, { useState } from 'react';
import logo from './logo.svg';
import './App.css';
import Product from './Components/Product';
import { useRef } from 'react';

function App() {
  const[counter, setCounter] = useState<number>(0);
  const[txt, setTxt] = useState<string | number>('Default value');
  const[option, setOption] = useState<string>('Default');
  const handleClick = (e:React.MouseEvent<HTMLButtonElement>):void =>{ // since it doesn't return anything, use void
    setCounter(counter+1)
  }
  const handleOnchange = (e:React.ChangeEvent<HTMLInputElement>):void => {
    setTxt(e.target.value)
  }
  const handleSelect = (e:React.ChangeEvent<HTMLSelectElement>):void => {
    setOption(e.target.value)
  }

  //useRef changes
  const inputRef = useRef<HTMLInputElement>(null);
  const setFocus = (e:React.MouseEvent<HTMLButtonElement>):void => {
    inputRef.current?.focus();
  }



  return (
    <div className="App">
      {/* number in {} */}
      {/* <Product pCode={1} pName='Apple' />   */}
      <Product pCode={1} /> 
      <hr/>


      <button onClick={handleClick}>App BTN</button> 
      <hr/>
      <h3>App BTN - {counter}</h3>
      <hr/>


      <p>Text will be {txt}</p>
      <hr/>
      <input type='text' onChange={handleOnchange}/>
      <hr/>

      <select onChange={handleSelect}>
        <option value="Apple">Apple</option>
        <option value="Mango">Mango</option>
        <option value="Grape">Grape</option>
      </select>
      <hr/>
      <h3>{option}</h3>
      <hr/>



      <h1>Try useRef()</h1>
      <input type="text" /> <br/>
      <input type="text" ref={inputRef} /> <br/>
      <button onClick={setFocus}>Click</button>
    </div>
  );
}

export default App;
