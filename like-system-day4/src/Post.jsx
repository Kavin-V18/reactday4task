
import React, { useState } from 'react';
export function Post(){
       
  const [likes, setLikes] = useState(0);

  return (
    <>
       <h2>Interactive Like  System</h2>

       <div id="cards">
    <div className="card">
      <p>Likes: {likes}</p>
      <button onClick={() => setLikes(likes + 1)}>Like</button>
    </div>
    </div>
    </>
  );
};