const mysql=require('mysql2');

const db=mysql.createConnection({
    host:'localhost',
    user:'root',
    password:'2006',
    database:'',

});


db.connect((err)=>{
    if(err){
        console.log("database connection is failed");
    }
    else{
        console.log("connection to mysql database");
    }
})

module.exports=db;