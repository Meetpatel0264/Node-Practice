const espress = require("express");
const app = espress();

const port = 8000;

app.set('view engine', 'ejs');

app.get("/", (req, res) => {
    res.render("index");
});

app.get("/about", (req, res) => {
    res.render("about");
});

app.get("/contact", (req, res) => {
    res.render("contact");
});

app.listen(port, (err) => {
    if(!err){
        console.log(`Server Start port : ${port}...`);
    } else{
        console.log('error', err);
    }
})