const express =  require('express');
const app = express();

app.use(express.static('public'));
// app.use(workingHours);
// using ejs engine
app.set("view engine", "ejs");


// setting routes
app.get('/', (req, res) => {
    res.render("index", {"message":"Express"});
});

app.get('/contact', (req, res) => {
    res.render("contact");
});

app.get('/services', (req, res) => {
    res.render("services");
});





// middleware to set website working hours
function workingHours(req, res, next) {

    const date = new Date();
    const day = date.getDay(); // 0 = Sunday, ...
    const hour = date.getHours(); // 0 - 23
  
    if (day >= 1 && day <= 5 && hour >= 9 && hour < 17) {
      next(); // Allow request
    } else {
      res.send("<h1>Sorry, the site is only available during working hours (Mon–Fri, 9–17).</h1>");
    }
}

// starting server
app.listen(3000);