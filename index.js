const admin=require('firebase-admin');//Importing firebase admin
const serviceAccount=require('./serviceAccountKey.json');//Downloading the secret key and rename,importing the file
const express=require('express');//Importing express
const app=express();
admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),//tells iam a trusted server to have firebase credentials
  databaseURL: "https://simple-api-b06e1-default-rtdb.firebaseio.com/"//Copying the url from realtime database in firebase
});
console.log("firebase connected")
const db=admin.database();//Initialize the firebase
//users get method
app.get("/users",async(req,res)=>{
    try{
        const snapshot= await db.ref('users').once("value");
        const data=snapshot.val();
        res.json({
        success: true,
        data: data
        });

    }catch(error){
        res.json({
        success: false,
        message: "Error getting users"
    });
}
});
app.use(express.json());
//users post method
app.post("/users",async(req, res) => {
    try{
    const newUser=req.body;
    await db.ref("users").push(newUser);
    res.json({
    success:true,
    message:"users added"
});
}catch(error){
    res.json({
        success:false,
        message:"Error adding user"
    });
}

});
//user put method
app.put('/users/:id',async(req, res) => {
    try{
    const userId=req.params.id;
    const updatedUser=req.body;
    db.ref('users/' + userId).update(updatedUser);
    res.json({
    success:true,
    message:"user updated"
});
    }catch(error){
        res.json({
            success:false,
            message:"Error updating user"
        });
    }

});
//user delete method
app.delete('/users/:id',async (req, res) => {
    try{
    const userId = req.params.id;
    db.ref('users/' + userId).remove();
    res.json({
    success:true,
    message:"User deleted"
});

}catch(error){
    res.json({
        success:false,
        message:"Error deleting user"
    });
}

});
//income get method
app.get("/income",async(req,res)=>{
    try{
        const snapshot=await db.ref('income').once('value');
        const data=snapshot.val();
        res.json({
            success:true,
            data:data
        });
    }catch(error){
        res.json({
            success:false,
            message:"error sending income"
        });
    }
});
//income post method
app.post("/income",async(req,res)=>{
    try{
    const newincome=req.body;
    db.ref("income").push(newincome);
    res.json({
    success:true,
    message:"income added"
});
    }catch(error){
        res.json({
                success:false,
                message:"error posting income"
        });
    }
});
//income put method
app.put('/income/:id',async(req, res) => {
    try{
    const incomeId=req.params.id;
    const updatedincome=req.body;
    await db.ref('income/' + incomeId).update(updatedincome);
    res.json({
    success:true,
    message:"income updated"
});
    }catch(error){
        res.send({
            success:false,
            message:"error updating data"
        });
    }

});
//income delete method
app.delete('/income/:id',async (req, res) => {
    try{
    const incomeId = req.params.id;
    db.ref('income/' + incomeId).remove();
   res.json({
   success:true,
   message:"Income deleted"
});
    }catch(error){
        res.json({
            success:false,
            message:"error deleting data"
        });
    }

});

//expenses get method
app.get("/expenses",async(req,res)=>{
    try{
        const snapshot=await db.ref('expenses').once('value');
        const data=snapshot.val();
        res.json({
            success:true,
            data:data
        });
    }catch(error){
        res.json({
            success:false,
            message:"error sending expenses"
        });
    }
});
//expenses post method
app.post("/expenses",async(req,res)=>{
    try{
    const newexpenses=req.body;
    db.ref("expenses").push(newexpenses);
    res.json({
    success:true,
    message:"Expenses added"
});
    }catch(error){
        res.json({
            success:false,
            message:"error posting data"
        });
    }

})
//expenses put method
app.put('/expenses/:id',async(req, res) => {
    try{
    const expensesId=req.params.id;
    const updatedexpenses=req.body;
    db.ref('expenses/' + expensesId).update(updatedexpenses);
    res.json({
    success:true,
    message:"Expenses updated"
});
    }catch(error){
        res.json({
            success:false,
            message:"error updating data"
        })
    }

});
//expenses delete method
app.delete('/expenses/:id', async(req, res) => {
    try{
    const expensesId = req.params.id;
    db.ref('expenses/' + expensesId).remove();
    res.json({
    success:true,
    message:"Expenses deleted"
});
    }catch(error){
        res.json({
            success:false,
            message:"error deleting data"
        });
    }

});
app.listen(3000,()=>{
    console.log('server is running on port 3000');

});