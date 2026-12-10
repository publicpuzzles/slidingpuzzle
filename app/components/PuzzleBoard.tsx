'use client'
import { useState } from 'react';
import {shuffleColours, checkSolved, initialColours} from '@/app/lib/puzzle'

const SIZE = 5;

function Square({ colour , moveButton }: { colour: string , moveButton: ()=>void}) { //parent component
    return (
        <button className="square" onClick={moveButton} style={{backgroundColor: colour}}></button>
    );
}

export default function Puzzle() {
    //initialise array
    const [colours, setColours] = useState(initialColours);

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
        setColours(newColours); //repopulate puzzle grid with the new array after movement
        console.log('tap speed ms:', (performance.now() -t0).toFixed(3));
    }
    let status:string = '';
    const solved = checkSolved(colours);
    if (solved) {
        status = 'Solved!';
    }

    return (<div className='board'>
            <button onClick={() =>setColours(shuffleColours(colours))}>Start Puzzle</button>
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