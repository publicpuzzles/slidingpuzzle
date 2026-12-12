import {checkSolved, initialColours} from '@/lib/puzzle'
console.log('solved detection on initialColours',checkSolved(initialColours) === true ? 'Passed' : 'Failed');