const express = require('express');
const cors = require('cors');
const mysql = require('mysql');
const app = express();

app.use(cors({
    origin: 'http://localhost:3000',
    credentials: true
}));
app.use(express.json());

const db = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: 'root',
    database: 'itelective'
})
db.getConnection(function (err){
    if (err){
        return console.error('error: ' + err.message)
    }
    else{
        console.log("Connected to MySQL Server")
    }
})
app.get('/viewmeals', async (req, res) => {
    try{
        const myquery = "SELECT * from meal;"
        db.query(myquery, (err, result) => {
            if (err){
                console.log('sql error: ' + err)
            }
            else{
                res.send(result)
            }
        })
    }
    catch(error){
        console.error(error)
        res.status(500).json({error: "SQL error"})
    }
});

app.get('/getmeal/:idmeal', async (req, res) => {
    const idmeal = req.params.idmeal;
    try{
        const myquery = "SELECT * from meal where idmeal = ?;"
        db.query(myquery, [idmeal], (err, result) => {
            if (err){
                console.log('sql error: ' + err)
            }
            else{
                res.send(result)
            }
        })
    }
    catch(error){
        console.error(error)
        res.status(500).json({error: "SQL error"})
    }
});

app.put('/updatemeal', (req, res) => {
    const {idmeal, mealname, mealcategory, mealarea, mealinstructions} = req.body;
    const myquery = "UPDATE meal SET meal = ?, category = ?, area = ?, instructions = ? where idmeal = ?;"
    db.query(myquery,[mealname, mealcategory, mealarea, mealinstructions, idmeal], (err, result) =>{
        if (err){
            console.log(err)
        }
        else{
            return res.status(200).json({ message: "Updated successfully", success: true, data: result });
        }
    } )
})

app.post('/insertmeal', (req, res) => {
    const {mealname, mealcategory, mealarea, mealinstructions} = req.body;
    const myquery = "INSERT INTO meal (meal, category, area, instructions) VALUES (?, ?, ?, ?);"
    db.query(myquery,[mealname, mealcategory, mealarea, mealinstructions], (err, result) =>{
        if (err){
            console.log(err)
        }
        else{
            console.log(result)
        }
    } )
})

app.listen(3001, () => {
  console.log('Running in 3001');
});
