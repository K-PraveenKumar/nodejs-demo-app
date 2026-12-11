
const http=require('http');

const server=http.createServer((req,res)=>{
    res.writeHead(200,{'Content-Type':'text/html'});
    res.end('<h1>Hello! Welcome to my Node.js DevOps Application</h1>');
});

if(require.main===module){
    server.listen(3000,()=>{
        console.log('Server running on port 3000');
    });
}

module.exports=server;
