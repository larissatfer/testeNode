const http = require('http')

const server = http.createServer((req, res) => {
  let body = '';
  req.on('data', pedaco => body += pedaco.toString())
  req.on('end', () => {
    console.log('recebido do cliente : ')
    console.log(body)
    res.end("Conexao feita com o servidor")
  })

})
const porta = 8080
server.listen(porta, () => {
  console.log('teste de merda', porta)
})

//~~~~~~ COMANDOS ~~~~~~//
//node TesteNode.js
//nodemon TesteNode.js
//~~~~~~~~~~~~~~~~~~~~~~//    
