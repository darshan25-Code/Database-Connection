const app = require('./src/app')
const connectDB = require('./src/db/db')


connectDB()


app.listen(2000,()=>{
    console.log("server running on port 3000");
    
})