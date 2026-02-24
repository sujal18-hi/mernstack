const express = require('express')
const app = express()

const CORSS = require('cors')
app.use(CORSS())
app.use(express.json())

const dbConnect = require('./database/dbconnection')
dbConnect()

const CUSTOMER = require('./Models/customermodule')
const FOODITEM = require('./Models/foodmodule')




app.get("/", function(request, response){
    response.send("Welcome to BCA Quick Bite! ")
})

app.post("/user/register", function(request, response){
    console.log('registering user...', request.body)

    CUSTOMER.findOne({email: request.body.email})
    .then(function(result){
        if(result){
            response.status(203).json({message: "Email already exists"})
        } else {
            CUSTOMER.insertOne(request.body)
            .then(function(result){
                console.log("User registered successfully", result)
                response.status(201).json({message: "User registered successfully"})
            })
            .catch(function(err){
                console.log("Error registering user", err)
                response.status(404).json({message: "Error registering user"})
            })
        }
    })
})

app.post("/user/loginData", function(request, response){
    console.log("Login Data from Frontend: ", request.body)

    CUSTOMER.findOne(request.body)
    .then(function(result){
        if(result){
            response.status(201).json({message: "Login Successfull",data: result })
        }
        else{
            response.json({message: "Login failed"})
        }
    })
    .catch(function(err){
        console.log("Error during login", err)
        response.status(404).json({message: "Error during login"})
    })
})


app.post("/food/addNewDish",function(request, response){
    console.log("food item", request.body)

    FOODITEM.insertOne(request.body)
    .then(function(result){
        response.json({message:"Inserted data successfully",data: result})
    })
    .catch(function(error){
        response.json({message:"got some error",})
    })
})
app.get("/api/food", function (request, response) {

    console.log('Queries from frotend: ', request.query)
    let { filterQuery, searchQuery } = request.query

    if (filterQuery === 'all' && searchQuery === "") {
        FOODITEM.find()
            .then(function (result) {
                response.json(result)
            })
            .catch(function (error) {
                response.json({ message: "Failed to fetch food data", err: error })
            })
    }
    else if (filterQuery === 'all' && searchQuery !== '') {
        FOODITEM.find({ name: { $regex: searchQuery, $options: "i" } })
            .then(function (result) {
                response.json(result)
            })
            .catch(function (error) {
                response.json({ message: "Failed to fetch food data", err: error })
            })

    }
    else {
        FOODITEM.find({ name: { $regex: searchQuery, $options: "i" }, category: { $regex: filterQuery, $options: "i" } })
            .then(function (result) {
                response.json(result)
            })
            .catch(function (error) {
                response.json({ message: "Failed to fetch food data", err: error })
            })


    }


})
app.delete("/api/food/deleteFoodItem/:id", function(request, response){
   console.log("ID FROM FRONTEND")

   FOODITEM.deleteOne({ _id: request.params.id })
   .then(function(result){
    response.json({message: "deleted data successfully"})
   })
   .catch(function(){
    response.json({message: "Got some error while deleting"})
   })
})


const PORT = 3000
app.listen(PORT, function(){
    console.log(`Server is running on port ${PORT} `)
})