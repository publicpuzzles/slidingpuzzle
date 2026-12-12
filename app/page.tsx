/*'use client'
import { useState } from 'react';

const SIZE = 5;

function Square({ colour , moveButton }: { colour: string , moveButton: ()=>void}) { //parent component
  return (
      <button className="square" onClick={moveButton} style={{backgroundColor: colour}}></button>
  );
}

export default function Puzzle() {
  //initialise array
  const [colours, setColoures] = useState<string[]>([
    '#000', 'white', 'gray', 'white', 'white', 'white', 'white', 'gray',
    'white', 'white', 'gray', 'gray', 'gray', 'gray', 'gray', 'white',
    'white', 'gray', 'white', 'white', 'white', 'white', 'gray', 'white', 'white'
  ]);
  const [started, setStarted] = useState(false);

  //on square click, only allow movement from orthogonally adjacent squares
  function handleClick(i:number){
    if(checkSolved(colours) || colours[i] == '#000'){
      return;
    }

    const currentColour:string = colours[i];
    const newColours = colours.slice();
    const rows:number = SIZE;
    const col = i % rows;
    const t0:number = performance.now();
    if(col + 1 < rows && colours[i+1] === '#000'){
      newColours[i+1] = currentColour;
    }else if(col - 1 >= 0 && colours[i-1] === '#000'){
      newColours[i-1] = currentColour;
    }else if(i+rows < colours.length && colours[i+rows] === '#000'){
      newColours[i+rows] = currentColour;
    }else if(i-rows >= 0 && colours[i-rows] === '#000'){
      newColours[i-rows] = currentColour;
    }else{
      return;
    }
    newColours[i] = '#000';
    setColoures(newColours); //repopulate puzzle grid with the new array after movement
    console.log('tile speed ms:',(performance.now() - t0).toFixed(3));
  }
  let status:string = '';
  const solved = checkSolved(colours);
  if (started && solved) {
    status = 'Solved!';
  }

  function shuffleColours(){ //Fisher-Yates shuffle algorithm to randomise colours
    const array = colours.slice();
    const length = array.length;
    for (let i = length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [array[i], array[j]] = [array[j], array[i]];
    }
    setColoures(array);
    setStarted(true); // game is now in play
  }

  return (<div className='board'>
        <button onClick={() => shuffleColours()}>Start Puzzle</button>
        <div className="status">{status}</div>
        {Array.from({ length: SIZE }, (_, row) => (
            <div className="row" key={row}>
              {Array.from({ length: SIZE }, (_, col) => {
                const i = row * SIZE + col;
                return <Square key={i} colour={colours[i]} moveButton={() => handleClick(i)} />;
              })}
            </div>
        ))}
      </div>
  )
}
//determine if puzzle is solved.
function checkSolved(colours:string[]):boolean{
  if(colours[2] === 'gray' && colours[7] === 'gray' && colours[10] === 'gray' && colours[11] === 'gray'
      && colours[12] === 'gray' && colours[13] === 'gray'  && colours[14] === 'gray' && colours[17] === 'gray'
      && colours[22] === 'gray'){
    return true;
  }else{
    return false;
  }
}*/
import Puzzle from '@/components/PuzzleBoard'
export default function Page() {
  return <Puzzle />
}