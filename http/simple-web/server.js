const http = require("node:http");
const fs = require("node:fs/promises");

const server = http.createServer();

server.on("request", async (request, response) => {
    if(request.url === "/" && request.method === "GET") {
        response.setHeader("content-type", "text/html");

        const fileHandle = await fs.open("./public/index.html", "r");

        const fileStream = fileHandle.createReadStream();

        fileStream.pipe(response);

    }
    if(request.url === "/styles.css" && request.method === "GET") {
        response.setHeader("content-type", "text/css");

        const fileHandle = await fs.open("./public/styles.css", "r");

        const fileStream = fileHandle.createReadStream();

        fileStream.pipe(response);

    }

    if(request.url === "/scripts.js" && request.method === "GET") {
        response.setHeader("content-type", "text/js");

        const fileHandle = await fs.open("./public/scripts.js", "r");

        const fileStream = fileHandle.createReadStream();

        fileStream.pipe(response);

    }

    if(request.url === "/login" && request.method === "POST") {
        response.setHeader("content-type", "application/json");
        response.statusCode = 200;

        const body = {
            message: "Logging you  in ...",
        }

        response.end(JSON.stringify(body));
    }

    if(request.url === "/user" && request.method === "PUT") {
        response.setHeader("content-type", "application/json");
        response.statusCode = 401;

        const body = {
            message: "Log in first ...",
        }

        response.end(JSON.stringify(body));
    }

    if(request.url === "/upload" && request.method === "POST") {
        const fileHandle = await fs.open("./storage/image.jpeg", "w");
        const fileStream = fileHandle.createWriteStream();
        response.setHeader("Content-Type", "application/json");

        request.pipe(fileStream);

        request.on("end", () => {
            response.end(
                JSON.stringify({message: "Upload image was successfully uploaded!"})
            );
        });

    }

});

server.listen(9000, ()=>{
    console.log("Web server started at http://localhost:9000...");
});