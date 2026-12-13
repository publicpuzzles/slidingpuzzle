export const SIZE = 5;
export const initialColours:string[] = [
    '#000', 'white', 'gray', 'white', 'white', 'white', 'white', 'gray',
    'white', 'white', 'gray', 'gray', 'gray', 'gray', 'gray', 'white',
    'white', 'gray', 'white', 'white', 'white', 'white', 'gray', 'white', 'white'
  ];
//Fisher-Yates shuffle algorithm to randomise colours
export function shuffleColours(colours:string[]):string[]{
    const array = colours.slice();
    const length = array.length;
    do {
        for (let i = length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
    } while (checkSolved(array));
    return array;
}
//determine if puzzle is solved.
export function checkSolved(colours:string[]):boolean{
  if(colours[2] === 'gray' && colours[7] === 'gray' && colours[10] === 'gray' && colours[11] === 'gray'
      && colours[12] === 'gray' && colours[13] === 'gray'  && colours[14] === 'gray' && colours[17] === 'gray'
      && colours[22] === 'gray'){
    return true;
  }else{
    return false;
  }
}
 // const [started, setStarted] = useState(false);

  //on square click, only allow movement from orthogonally adjacent squares
 export function handleClick(colours:string[],i:number):string[] | null{
    if(checkSolved(colours) || colours[i] == '#000'){
      return null;
    }

    const currentColour:string = colours[i];
    const newColours = colours.slice();
    const rows:number = SIZE;
    const col = i % rows;
    //const t0:number = performance.now()
    if(col + 1 < rows && colours[i+1] === '#000'){
      newColours[i+1] = currentColour;
    }else if(col - 1 >= 0 && colours[i-1] === '#000'){
      newColours[i-1] = currentColour;
    }else if(i+rows < colours.length && colours[i+rows] === '#000'){
      newColours[i+rows] = currentColour;
    }else if(i-rows >= 0 && colours[i-rows] === '#000'){
      newColours[i-rows] = currentColour;
    }else{
      return null;
    }
    newColours[i] = '#000';
    return newColours; //repopulate puzzle grid with the new array after movement
   // console.log('tile speed ms:',(performance.now() - t0).toFixed(3));

}
