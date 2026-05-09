const fs = require('fs')

const data = fs.readFileSync('README.md', 'utf-8')

const newData = data.replace(/REACT/ig, 'ANGULAR')

fs.writeFileSync('README-ANGULAR.md', newData)
