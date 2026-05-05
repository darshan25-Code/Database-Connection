const mongoose = require('mongoose')


async function connectDB() {

    await mongoose.connect("mongodb+srv://yt:npiLfsYyVf6DMNR3@backend.pof6e68.mongodb.net/john") // mongoose.conncect() is use to connect our server with database

    // why we write await here -- hame nahi pata ki hamara server database ke sath kitne time me connect hoga it totaly depend on a internet -- jubtak mongoose .connect database se coonect na ho tab tak wait karega (await) 

    console.log('connected to DB');

}

// db.js file me hame sirf logic likhna hota hai ki kese server database se connect hota hai 
// function ko hame server.js file me hi run karna hota hai

module.exports = connectDB
