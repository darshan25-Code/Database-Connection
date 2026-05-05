const mongoose = require('mongoose')


// hame database me koi bhi value store karne se pahele database ko batana padta hai ki data kis type ka hoga hamara data kaise dhikhega
//  -- is process ko bolte hai schema create karna -- schema hame /src/models/note.models.js file me create karna hota hai

const noteSchema = new mongoose.Schema({
    title : String,
    description : String
})

//schema banane ke bad hum banate hai model - why?- isse hum crud opration perform kar sakte hai -- we can also perform crud oprtion without creating modell-- but iske liye hame thoda jyada code likhna padta hai

module.exports = mongoose.model('Note', noteSchema);

module.exports = noteSchema

