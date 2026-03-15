const express = require('express'); // by requiring the express it returns a function 

const app = express(); // by calling the express function it will create a express server for us
const PORT = 3001; // value of the PORT at which our server is listening

app.get('/' , (request , response) => {
    //set the status code and send the response together , if 
    // we want to send just the response use response.send("some value");
    response.status(200).send("GET request");
});

app.post('/' , (request , response) => {
    response.status(201).send("POST request");
});

app.patch('/' , (req , response) => {
    response.status(206).send("PATCH request");
});

/**
 * app is an function , which gets access to the listen function this 
 * function takes two arguments namely PORT and a callback and this
 * callback function will be called if the server has started successfully
 * for the corresponding PORT ( the function is a async function we are 
 * supposed to use the await syntax for the promises and do proper
 * error handling ).
 */
app.listen(PORT , async () => {
    console.log(`Server started at PORT ${PORT}`);
});

