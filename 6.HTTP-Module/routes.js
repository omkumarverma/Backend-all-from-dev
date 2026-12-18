const http = require("http");

const server = http.createServer((req, res) => {
  const url = req.url;
  if (url === "/") {
    res.writeHead(200, { "content-type": "text/plain" });
    res.end("Home oooopage");
  } else if (url === "/project") {
    ///http://localhost:3000/project, output:Project is compleated
    res.writeHead(200, { "content-type": "text/plain" });
    res.end("Project is compleated ");
  } else {
    res.writeHead(404, { "content-type": "text/plain" });
    res.end(" ka re batibabu kaha ghum raha hai  "); ///http://localhost:3000/oooooo ,,output: ka re batibabu kaha ghum raha hai
  }
});

const port = 3000;
server.listen(port, () => {
  console.log(` Server is created on server ${port}`);
});
