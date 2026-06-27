const express=require("express")
const app=express();

app.get("/home",(req,res)=>{
    res.send("hello jee")
})
app.listen(process.env.PORT || 3000, () => {
    console.log("Server is running");
});

app.get("/api/jokes",(req,res)=>{
    res.json([
        {id:1,
        title:"first jokes",
        content:"this is first jokes"},
        {
            id:2,
            title:"second joke",
            content:"this is the second jokes"
        },
        {
            id:3,
            title:"third jokes",
            content:"this is the 3rd jokes"
        }
    ,])
})