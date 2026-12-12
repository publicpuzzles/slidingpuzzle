import {checkSolved, initialColours} from '@/lib/puzzle'
console.log('solved detection on game start', checkSolved(initialColours) === true ?'Passed':'Failed')