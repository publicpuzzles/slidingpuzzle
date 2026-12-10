export const initialColours:string[] = [
    '#000', 'white', 'gray', 'white', 'white', 'white', 'white', 'gray',
    'white', 'white', 'gray', 'gray', 'gray', 'gray', 'gray', 'white',
    'white', 'gray', 'white', 'white', 'white', 'white', 'gray', 'white', 'white'
];
export function shuffleColours(colours:string[]):string[]{ //Fisher-Yates shuffle algorithm to randomise colours
    const array = colours.slice();
    const length = array.length;
    for (let i = length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}
export function checkSolved(colours:string[]):boolean{
    if(colours[2] === 'gray' && colours[7] === 'gray' && colours[10] === 'gray' && colours[11] === 'gray'
        && colours[12] === 'gray' && colours[13] === 'gray'  && colours[14] === 'gray' && colours[17] === 'gray'
        && colours[22] === 'gray'){
        return true;
    }else{
        return false;
    }
}