const { faker } = require('@faker-js/faker');
const mysql = require('mysql2');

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

let data = [];

for(let i=1; i<=5; i++){
  data.push(getRandomUser());
}

try {
   connection.query(q, [data], (err,result) => {
    if(err) throw err;
    console.log(result);
});
} catch (err) {
    console.log(err);
}

connection.end();