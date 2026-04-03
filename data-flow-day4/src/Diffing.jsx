import React, { useState } from 'react';

const Fruits = () => {
   let listElement = ["Apple","Banana","Orange"]
  const [list, setList] = useState(listElement);
  const [inputValue, setInputValue] = useState('');


  const add = () => {
    if (inputValue.trim() !== '') {
      setList([...list, inputValue]);
      setInputValue('');
    }
  };

  return (
    <>  

        <h3>Diffing Demo</h3>
        <section id="mainContent">
       <div id="content">
      <input
        type="text"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
      />
      <button onClick={add}>Add</button>
      <ul>
        {list.map((item) => (
          <li>{item}</li>
        ))}
      </ul>
      </div>
      </section>
    </>
  );
};

export default Fruits;