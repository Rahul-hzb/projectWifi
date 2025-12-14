
const http = require('http');
const fs = require("fs");
const path = require("path");
const { connect } = require('http2');

const port = 8080;

const server = http.createServer((req,res)=>{
    console.log("Request:",req.url);
    
    if(req.url === "/accept"){
        res.writeHead(302, {
          Location: "http://chaicode.com",
        });
        return res.end();
    }
    // serve index.html
    const filePath = path.join(__dirname,  "index.html");

   fs.readFile(filePath,(err, content)=>{
    if(err){
        res.writeHead(500,{"content-type":"text/plain"});
        res.end("404: File Not Found Brooo");
        }
        res.writeHead(200,{'content-Type':"text/html"})
        res.end(content);
    
   });
});

server.listen(port, "192.168.137.1", () => {
  console.log(`✅captive portal listening on port ${port}`);
});
