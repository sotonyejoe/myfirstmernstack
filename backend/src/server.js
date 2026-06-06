import app from "./app.js";
import mongoose from "mongoose";

mongoose.connect("mongodb://localhost:27017/notesdb")
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));

app.listen(5001, () => {
  console.log("Server running on port 5001");
});