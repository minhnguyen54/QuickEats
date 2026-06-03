var http = require("http");
var fs = require("fs");
var path = require("path");

var PORT = process.env.PORT || 8080;
var PUBLIC_FILES = {
  "/": "index.html",
  "/index.html": "index.html",
  "/checkout.html": "checkout.html",
  "/styles.css": "styles.css",
  "/scripts.js": "scripts.js",
};
var CONTENT_TYPES = {
  ".html": "text/html",
  ".css": "text/css",
  ".js": "application/javascript",
};

var server = http.createServer(function (req, res) {
  var requestedPath = req.url.split("?")[0];
  var fileName = PUBLIC_FILES[requestedPath];

  if (!fileName) {
    res.writeHead(404, { "Content-Type": "text/plain" });
    res.end("404 Not Found");
    return;
  }

  fs.readFile(path.join(__dirname, fileName), function (err, data) {
    if (err) {
      res.writeHead(500, { "Content-Type": "text/plain" });
      res.end("Error loading " + fileName);
      return;
    }

    res.writeHead(200, {
      "Content-Type": CONTENT_TYPES[path.extname(fileName)] || "text/plain",
    });
    res.end(data);
  });
});

server.listen(PORT, function () {
  console.log("Server running at http://localhost:" + PORT);
});
