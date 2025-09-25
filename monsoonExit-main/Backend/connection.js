const mongoose = require("mongoose");
//Write missing code here
mongoose
  .connect(
   "mongodb+srv://trulydarsh_db_user:darssh@cluster0.hudedee.mongodb.net/blog?retryWrites=true&w=majority&appName=Cluster0"
  )
  .then(() => {
    console.log("Connected to DB");
  })
  .catch((error) => {
    console.log(error);
  })
