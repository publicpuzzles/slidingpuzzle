'use client'
import { useState } from 'react';
import{shuffleColours, checkSolved, initialColours, handleClick, SIZE} from '@/lib/puzzle'
function Square({ colour , moveButton }: { colour: string , moveButton: ()=>void}) { //parent component
  return (
      <button className="square" onClick={moveButton} style={{backgroundColor: colour}}></button>
  );
}

export default function Puzzle() {
  //initialise array
  const [colours, setColoures] = useState(initialColours);
  const [started, setStarted] = useState(false);

  function startPuzzle(){
    setColoures(shuffleColours(colours));
    setStarted(true);
  }

  let status:string = '';
  const solved = checkSolved(colours);
  if (started && solved) {
    status = 'Solved!';
  }

  return (<div className='board'>
        <button onClick={startPuzzle}>Start Puzzle</button>
        <div className="status">{status}</div>
        {Array.from({ length: SIZE }, (_, row) => (
            <div className="row" key={row}>
              {Array.from({ length: SIZE }, (_, col) => {
                const i = row * SIZE + col;
                return <Square key={i} colour={colours[i]} moveButton={() =>{
                  const t0:number = performance.now();
                  const next = handleClick(colours,i); if(next) setColoures(next);console.log('tile speed ms:', (performance.now()- t0).toFixed(3));}} />;
              })}
            </div>
        ))}
      </div>
  )
}
