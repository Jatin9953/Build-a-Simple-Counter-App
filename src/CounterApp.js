import React, { useState } from 'react';
import './CounterApp.css'; 

function CounterApp() {
  const [count, setCount] = useState(0);

  // Determine color based on value
  let colorClass = 'neutral';
  if (count > 0) colorClass = 'positive';
  if (count < 0) colorClass = 'negative';

  return (
    <div className="main-container">
      <div className="card">
        <h1 className="title">Interactive Counter</h1>
        
        {/* The number changes color dynamically */}
        <div className={`display ${colorClass}`}>
          {count}
        </div>

        <div className="button-container">
          <button className="btn decrease" onClick={() => setCount(count - 1)}>
            <span className="icon">−</span> Decrease
          </button>
          
          <button className="btn reset" onClick={() => setCount(0)}>
            Reset
          </button>
          
          <button className="btn increase" onClick={() => setCount(count + 1)}>
            Increase <span className="icon">+</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default CounterApp;