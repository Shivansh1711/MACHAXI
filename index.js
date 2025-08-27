const express = require("express");

let arr = [
    {
        "id" : 1,
        "title" : "Finish Project",
        "completed" : false,
    },
    {
        "id" : 2,
        "title" : "Read a book",
        "completed" : true,
    },
    {
        "id" : 3,
        "title" : "Go for a walk",
        "completed" : false,
    },
]

const app = express();
app.use(express.json());

app.get('/',(req,res)=>{
    res.send("Hii");
})

app.get('/tasks',(req,res) =>{
    
    res.status(200).json(arr);
    console.log("Data fetched");
    console.log(arr); //for understanding
})

app.post('/tasks',(req,res) =>{
    const {data} = req.body;
    if(!data.title){
        res.status(400).json({msg : "Mandatory field"});
    }

    arr.push(data);
})

app.put('/tasks/:id',(req,res) =>{
    const id = req.params;
    arr[id].completed = true; 
})

app.delete('/tasks/:id',(req,res) => {
    const id = req.params;
    for(i = 0 ; i < arr.length() ; i++){
        if(arr[i].id == id){
            arr[i] = 0; //wrong part
        }
    }
})

app.get('/tasks/?completed=true',(req,res) => {
    let {completed} = req.params;
    let arr1 = [];
    let arr2 = [];
    for(let i = 0 ; i < arr.length ; i++){
        if(arr[i].completed == true){
            arr1.push(arr[i]);
        }
        else{
            arr2.push(arr[i]);
        }
    }

    if(completed){
        res.status(200).json(arr1);
    }else{
        res.status(200).json(arr2);
    }

    return (completed==true) ? arr1 : arr2;
})

app.get('/tasks/stats',(req,res) =>{
    let completed = 0;
    let pending = 0;

    for(let i = 0 ; i < arr.length ; i++){
        if(arr[i].completed == true){
            completed++;
        }
        else{
            pending++;
        }
    }

    let temp = {
        "total" : arr.length,
        "completed" : completed,
        "pending" : pending
    }

    return res.status(200).json(temp);
})

app.listen(3000,(req,res)=>{
    console.log("Server listening on port 3000");
})