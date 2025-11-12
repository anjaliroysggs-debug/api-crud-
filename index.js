// {/* <question.1> */}

// const express=require('express');
// const app=express();
// app.use(express.json());

// let userDetails=[{id:101,name:"ajay"},{id:102,name:"raman"}];

// app.get('/users',(request,response)=>{
// response.json(userDetails);
// });

// app.post('/user-send',(request,response)=>{
//     let newdata=request.body;
//     userDetails.push(newdata);
//     response.json({
//         message:"sucessfully",
//         userDetails:{id:newdata.id,name:newdata.name}
//     });
// });
// app.listen(3000,()=>{
//     console.log("server is running");
// });



// // BY ID


// app.get('/users/:id',(request,response)=>{
// const id=Number(URLSearchParams.id);
// const user=userDetails.find(u=>u.id===id);
// if(user){
// response.json(userDetails);
// }

// });



// // {QUSESTION-2=>Hospital}

// // const express=require('express');
// // const  app=express();
// app.use(express.json());

// let HospitalDetails=[{id:1,name:"khushi"},{id:2,name:"pooja"}];

// app.get('/hospital',(request,response)=>{
// response.json( HospitalDetails);
// });

// app.post('/hospital-send',(request,response)=>{
//   let newData=request.body;
//   HospitalDetails.push(newData);
//   response.json({message:"successfully",
// HospitalDetails:{id:newData.id,name:newData.name}});
// });

// app.listen(3000,()=>{
// console.log("Server is running on");
// });



// {Question-3=>Teacher}


// const express=require('express');
// const app=express();
// app.use(express.json());

// let teacherDetails=[
//     {id:101,name:"ajay"},
//     {id:102,name:"vijay"},
//     {id:104,name:"rahul"},
//     {id:105,name:"sudhrish"}
// ];


// app.get('/data',(request,response)=>{
// response.json(teacherDetails);
// });

// app.post('/data-send',(request,response)=>{
//     let newData=request.body;
//     teacherDetails.push(newData);
//     response.json({message:"the message is successfully",
//   teacherDetails:{id:newData.id,name:newData.name}});
// });



// app.listen(3000,()=>{
// console.log("server is running");
// });



// {Question-4=>students}



// const express=require('express');
// const app=express();
// app.use(express(json()));

// let studentsDetails=[
//     {id:30,name:"Anjali"},
//     {id:31,name:"Gudu"},
//     {id:32,name:"rishu"},
//     {id:33,name:"ahmadi"}];

//     app.get('/data',(request,response)=>{
//         response.json(studentsDetails);
//     })

//     app.post('/data-send',(request,response)=>{
//       let newdata=request.body;
//       studentsDetails.push(newdata);
//       response.json({message:"the message is suessfully running",data:studentsDetails});
//     });

//     app.listen(3000,()=>{
//      console.log("server is running");
//     });


// {Question-5=>employee}


// const express = require('express');
// const app = express();

// app.use(express.json());

// let userDetails = [
//   { id: 101, name: "ajay" },
//   { id: 102, name: "raman" }
// ];


// app.get('/users', (req, res) => {
//   res.json(userDetails);
// });


// app.post('/user-send', (req, res) => {
//   let newdata = req.body;
//   userDetails.push(newdata);
//   res.json({
//     message: "Data added successfully!",
//     data: userDetails,
//   });
// });


// app.put('/users/:id', (req, res) => {
//   const id = parseInt(req.params.id); 
//   const updatedData = req.body;      

//   const index = userDetails.findIndex(u => u.id === id); 

//   if (index !== -1) {
//     userDetails[index] = updatedData; 
//     res.json({
//       message: "User updated successfully!",
//       data: userDetails
//     });
//   } else {
//     res.status(404).json({ message: "User not found!" });
//   }
// });


// app.delete('/users-delete/:id',(request,response)=>{
//       const id=parseInt(request.params.id);
//       const user=userDetails.find(u=>u.id===id);
//       if(user){
// userDetails=userDetails.filter(u=>u.id!==id)
//         response.json({
//              message:"delete sucessfully"
//         });
//       }
//       else{
//         response.json({
//               message:"delete not found",

//         });
//       }
// });

// // Start the server
// app.listen(3000, () => {
//   console.log("Server is running on port 500");
// });


// about teacher

// const express=require('express');
// const app=express();
// app.use(express.json());

// let teacherDetails=[{
//   id:101,name:"raman"},{id:102,name:"ajay"},{id:103,name:"vijay"}
// ];

// // get method
// app.get('/user',(request,response)=>{
//   response.json(teacherDetails);
// })

// // post method
// app.post('/user-send',(request,response)=>{

// let newData=request.body;
// teacherDetails.push(newData);

// response.json({
//   message:"data is send",
//   teacherDetails:{id:newData.id,name:newData.name}
// })
// });

// find id is found or not


// app.get('/user/:id', (request, response) => {
//   const id = parseInt(request.params.id); // convert id to number
//   const user = userDetails.find(item => item.id === id); // correct array

//   console.log("user:", user);

//   if (!user) {
//     response.json({
//       message: "Found successfully",
//       data: user
//     });
//   } else {
//     response.json({
//       message: "Not found successfully"
//     });
//   }
// });

// delete code

// app.delete("/user-delete/:id",(request,response)=>{
// const id=parseInt(request.params.id);
// const user=teacherDetails.find(u=>u.id===id);
// if(user){
// teacherDetails=teacherDetails.filter(u=>u.id!==id);
// response.json({
//  message:"delete sucessfully",
//  user:user,
// });
// }
// else{
//   message:"delete not successfully";
// }



// });




// app.listen(3000,()=>{
// console.log("server is running 3000");
// });






// const fs=require('fs');


// const fileName="test.txt";




// const fs = require('fs');

// const path = require("path");

// const fileName = "marks.txt";


// const filePath = path.join(__dirname, fileName);

// console.log(__dirname);

// const writeFile = fs.writeFileSync(filePath, "the data is updated", "utf-8");
// console.log(writeFile);




// to read or view a data

// const readFile=fs.readFileSync(filePath,"utf-8");
// console.log(readFile);


// to update a data to used append

// const append=fs.appendFileSync(
// filePath,
// "\n this data is updated successfully",
// "utf-8"
// );
// console.log(append);

// delete  file for used (fs.unlinkSync) :deletes a file by its path

// const fileDelete=fs.unlinkSync(
// filePath
// );

// updated

// const newUpdatedFileName="updateTest.txt";
// const newFilePath=path.join(__dirname,newUpdatedFileName);
// const renameFile=fs.renameSync(filePath,newUpdatedFileName);
// console.log(renameFile);

// 1.and 2. Create a file named hello.txt and write "Welcome to Node.js FS module" inside it.

// const fs=require('fs');
// const path=require("path");
// const fileName="hello.txt";

// const filePath =path.join(__dirname,fileName);
// console.log(__dirname);
// const writeFile=fs.writeFileSync(fileName,"welcome to node.js","utf-8");


// 3. Rename hello.txt to welcome.txt.

// const fs=require('fs');
// const path=require('path');

// const fileName="hello.txt";
// const filePath = path.join(__dirname, fileName);

//  console.log(__dirname);


// const newUpdatedFileName="welcome.txt";
// const newFilePath=path.join(__dirname,newUpdatedFileName);
// const renameFile=fs.renameSync(filePath,newUpdatedFileName);
// console.log(renameFile);

// const http=require('http');
// const server =http.createServer((request,response)=>{
// response.end("Hello Server");
// });

// server.listen(3000,()=>{
// console.log("server is running 3000");
// });



// const http=require('http');
// const server =http.createServer((request,response)=>{
// response.write("Hello ");
// });

// server.listen(4000,()=>{
// console.log("server is running ");
// });

// const express=require('express');
// const app=express();
// app.use(express.json());


// let teacherData=[{id:101,name:"raman"},{id:102,name:"ratan"}];

// app.get('/teacherData',(request,response)=>{
// response.json(teacherData);
// });

// app.post('/teacher-send-data',(request,response)=>{
// let newData=request.body;
// teacherData.push(newData);
// response.json({message:"data sent successfully",
//     newData:{id:newData.id,name:newData.name}})


// });


// app.delete('/teacher-delete/:id',(request,response)=>{
// const id=parseInt(request.params.id);
// const user=teacherData.find(u=>u.id===id);
// if(user){
//     teacherData=teacherData.filter(u=>u.id!==id);
//     response.json({message:"the data is delete",user:user})
// }
// else{
//     response.json({message:"the data is not delete"});
// }
// });


// let studentsDetails=[{id:11,name:"ravi"},{id:12,name:"sita"}];


// app.get('/studentDetails',(request,response)=>{
// response.json(studentsDetails);
// });


// app.patch('/user-update/:id',(request,response)=>{
// const id=parseInt(request.params.id);

// const {name}=request.body;

// const user= studentsDetails.find(u=>u.id===id);

// if(user){
    
//     if(name)user.name=name;
//     response.json({message:"the data is update successfully",user:user})
// }
// else{
//     response.json({message:"the data is not upadte"});
// }

// });


// app.listen(3000,()=>{
//     console.log("Server is running");
// })






// Part A: API Tasks (GET, POST, PUT, PATCH, DELETE)


// 1. POST Method – Insert Data
// Create a POST API /addStudent that adds a new student record into a students table.
//  Table: students(id, name, age, city)
//  Example Body:
// { "name": "Raman", "age": 22, "city": "Delhi" }


// / 2. GET Method – Fetch All Records
// Create a GET API /students to fetch all students from the students table.


// 3. GET Method – Fetch by ID
// Create a GET API /students/:id to fetch student details using student ID.



// 5.  PATCH Method – Update Partial Field
// Create a PATCH API /updateCity/:id to update only the city of a specific student



// 6. DELETE Method – Delete by ID
// Create a DELETE API /deleteStudent/:id to delete a student from the database using student ID.
// Part B: Database + Node.js Tasks


// 4. PUT Method – Update All Fields
// Create a PUT API /updateStudent/:id that updates all fields (name, age, city) of a student.



const express=require('express');
const app=express();
const db=require('./db');
app.use(express.json());


let students=[{id:1,name:"ram",age:23,city:"delhi"},{id:2,name:"ratan",city:"mumbai"}];

// 4.

app.put('/students-update/:id', (request, response) => {
  const id = parseInt(request.params.id);
  const { name, age, city } = request.body;
  const user = students.find(u => u.id === id);

  if (user) {
    
    user.name = name;
    user.age = age;
    user.city = city;

    response.json({
      message: "The data is fully updated successfully",
      user: user
    });
  } else {
    response.json({
      message: "The data is not updated (ID not found)"
    });
  }
});







// 5.

app.patch('/students-update/:id', (request, response) => {
  const id = parseInt(request.params.id);
  const { name, age, city } = request.body;
  const user = students.find(u => u.id === id);

  if (user) {
    if (name) user.name = name;
    if (age) user.age = age;
    if (city) user.city = city;

    response.json({
      message: "The data is updated successfully",
      user: user
    });
  } else {
    response.json({
      message: "The data is not updated (ID not found)"
    });
  }
});

// 6.


app.delete('/deleteStudent/:id',(request,response)=>{
const id=parseInt(request.params.id);
const user=students.find(u=>u.id===id);
if(user){
    students=students.filter(u=>u.id!==id);
    response.json({
        message:"the data is delete successfully",
        user:user
    });}
    else{
       response.json({
        message:"the data is not  delete successfully"
        
    });}
    


});





// 3. 


app.get('/students/:id', (request, response) => {
  const id = parseInt(request.params.id); 
  const user = students.find(u => u.id === id);
  

  if (user) {
    response.json({
      message: "The data was fetched successfully",
      user: user
    });
  } else {
    response.json({
      message: "The data was not found"
    });
  }
});





// 2.
app.get('/students',(request,response)=>{
response.json(students);
});

// 1.
app.post('/student-send-details',(request,response)=>{
let newData=request.body;
students.push(newData);
response.json
({message:"the data sent successfully",newData:
    {id:newData.id,name:newData.name,age:newData.age,city:newData.city}});
});







app.listen(3000,()=>{
console.log("server is running 3000");
});





