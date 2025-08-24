const mongoose = require("mongoose");

mongoose
  .connect("mongodb+srv://ankitnamdev:ankit000@cluster0.hwntfnq.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0")
  .then(() => {
    console.log("Data base connect successfully");
  })
  .catch((error) => {
    console.log(error.message);
  });
