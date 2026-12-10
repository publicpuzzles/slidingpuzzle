import {checkSolved, move, initialColours} from '@/app/lib/puzzle'
console.log('solved detection on initialColours', checkSolved(initialColours) === true ? 'Pass':'Fail');