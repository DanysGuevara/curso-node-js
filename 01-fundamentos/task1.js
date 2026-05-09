const fs = require('fs')

const data = fs.readFileSync('README.md', 'utf-8')

const wordCount = data.split(' ').length
const reactWordCount = data.match(/React/ig ?? []).length

console.log(`The README.md file contains ${wordCount} words.`)
console.log(`The README.md file contains ${reactWordCount} instances of the word “react”.`)
