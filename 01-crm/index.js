const express = require('express');

// ejs is a template library
// it allows us to store html in a file and then send it as back as response
const ejs = require('ejs');
const expressLayouts = require('express-ejs-layouts');
const app = express();


// tell Express that we are using ejs
app.set("view engine", "ejs");



app.get('/', function (req, res) {

    const todayDate = new Date().toLocaleDateString("en-GB");
   
    res.render("home", {
        "todayDate": todayDate
    })
})

app.listen(3000, function () {
    console.log("Server started");
})
