Build a RESTful Server - 12 SBA
Project Requirements
The task is to build the core of the backend: a “Movie Finder” API. This API will not store any data itself; instead, it will act as an intermediary, fetching movie information from a public, external movie database( http://www.omdbapi.com).

Objectives
-Ensure your project is fully functional and structured as described.
-Test your endpoints using a tool like Postman or by visiting the URLs in your browser. 
-Get Your API Key. 
-Setup Project per SBA.
-Setup Application Structure per SBA.
-Build the Server.
-Create the Routes.
-Implement Controller Logic.

Overview
Settup project with seperate files for the server.js, routes and controllers. Keeping the server under the root folder. Created a folder for the controllers and another for the routes. Per instructions created a .env file to secure my API Key. Created a .gitignore to prevent both the node modules and the API Key from upload. install the packages for Node, Express, Axios and dotenv. Within, the servr file added the dotenv at the beginning of the file. Imported the routes as needed. Created a listener on port 3000. Mounted movie routes with prefixed /api.

In the Movie Routes file, added express.Router. Imported the controller functions per instructions. Created two routes with the controller functions. One for movie details. Another for all movies.Exported the router. Within the movieController file, created two functions Search Movies and Movie Details. THe Search Movies function included a 400 Bad Request status with a JSON error message. As this is warapped in a try catch for error handling. The Movie details function includes a try, catch response 404 with a JSON error message 'Movie data not found'. Both functions use route parameters(params).

Built with
Node - Node
Express.js - Express framework
Axios
dotenv

Issues:
Unable to load Local host 3000. Getting an error of module not found.  After speaking with Bryan, I placed my movie functions inside of my controllers file. Also, discovered that my routers should not have the try catch error handling.

Acknowledgments
Bryan Santos
Tishana Trainor
