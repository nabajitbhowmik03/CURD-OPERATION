const { faker } = require('@faker-js/faker');
const mysql = require('mysql2');
const express = require('express');
const app = express();
const path = require('path');
const methodOverride = require('method-override');
const { Console } = require('console');

app.use(express.urlencoded({ extended: true }));
app.use(methodOverride('_method'));

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "/views"));

let port = 8000;

const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  database: 'newapp',
  password: 'Nabajit@2003',
});

let q = "INSERT INTO USERS(ID, USERNAME, EMAIL, PASSWORD) VALUES ?"; 

let getRandomUser = () => {
  return [
    faker.string.uuid(),
    faker.internet.username(),
    faker.internet.email(),
    faker.internet.password()
  ];
}

// HOME ROUTE
app.get("/", (req,res)=>{
    
    let q = `select count(*) from users`;

    try {
    connection.query(q, (err,result) => {
        if(err) throw err;
        let count = result[0]["count(*)"];
        console.log(count);
        res.render("home.ejs", {count});
    });
    } catch (err) {
        console.log(err);
    }
}) 


// SHOW ALL DATA
app.get("/user", (req,res)=>{
    
    let q = `select * from users`;

    try {
    connection.query(q, (err,users) => {
        if(err) throw err;
        // console.log(users[0]);
        res.render("user.ejs", {users});
    });
    } catch (err) {
        console.log(err);
    }
}) 

// VIEW IN DETAILS
app.post("/user", (req,res)=>{
    res.redirect("/user");
})


// EDIT ROUTE
app.get("/user/:id/edit", (req,res)=>{
    let {id} = req.params;
    let q = `select * from users where id = '${id}'`;
    console.log(id);
    try {
    connection.query(q, (err,result) => {
        if(err) throw err;
        let user = result[0];
        console.log(user);
        res.render("edit.ejs", {user});
    });
    } catch (err) {
        console.log(err);
    }
})

//UPDATE ROUTE
app.patch("/user/:id", (req,res)=>{
    
    let {id} = req.params;
    let{username: newuser, password: frompass} = req.body;
    let q = `select * from users where id = '${id}'`;
    try {
    connection.query(q, (err,result) => {
        if(err) throw err;
        let user = result[0];
        if(frompass!=user.PASSWORD){
            res.send("Wrong password!!");
        }
        else{
            let q2 = `UPDATE users SET USERNAME='${newuser}' where ID='${id}'`;
            connection.query(q2,(err,result)=>{
                if(err) throw err;
                res.redirect('/user');
            })
        }
    });
    } catch (err) {
        console.log(err);
    }
});



// for delete route
app.get("/user/:id/delete", (req,res)=>{
    let {id} = req.params;
    let q = `select * from users where id = '${id}'`;
    console.log(id);
    try {
    connection.query(q, (err,result) => {
        if(err) throw err;
        let user = result[0];
        console.log(user);
        res.render("delete.ejs", {user});
    });
    } catch (err) {
        console.log(err);
    }
})


//update after delete
app.delete("/user/:id",(req,res)=>{
    let{id} = req.params;
    let{password : frompass} = req.body;
    
    let q = `select * from users where id = '${id}'`;
    try {
    connection.query(q, (err,result) => {
        if(err) throw err;
        let user = result[0];
        if(frompass!=user.PASSWORD){
            res.send("wrong password!!");
        }
        else{
            let q2 =  `DELETE FROM users where ID='${id}'`;
            connection.query(q2,(err,result)=>{
                if(err) throw err;
                res.redirect('/user')
            })
        }
    });
    } catch (err) {
        console.log(err);
    }
})


// ADD NEWUSER

app.get("/user/new",(req,res)=>{
    res.render("new.ejs");
})

app.post("/user/new",(req,res)=>{
    let id = faker.string.uuid();
    let{username, password, email} = req.body;
    let q = "INSERT INTO USERS(ID, USERNAME, EMAIL, PASSWORD) VALUES (?, ?, ?, ?)"; 
    try {
    connection.query(q,[id, username, email, password], (err,result) => {
        if(err) throw err;
        res.redirect('/user');
    });
    } catch (err) {
        console.log(err);
    }

})

app.listen(port, ()=>{
    console.log(`app is listen on port ${port}`);
})