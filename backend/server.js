const express = require('express');
const mongoose = require('mongoose');
const cors=require("cors");
const bodyParser = require('body-parser');
const app = express();
const port = 3000;
// Connect to MongoDB using Mongoose
mongoose.connect('mongodb://localhost:27017/blogDB', {
 useNewUrlParser: true,
 useUnifiedTopology: true
});
// Define a blog schema
const blogSchema = new mongoose.Schema({
 title: String,
 body: String
});
// Create a Blog model using the schema
const Blog = mongoose.model('Blog', blogSchema);
app.use(cors());
app.use(bodyParser.json());
//app.use(bodyParser.urlencoded({ extended: true }));
app.get('/blogs', async (req, res) => {
 try {
 // Retrieve all blogs from the database
 const blogs = await Blog.find();
 res.json(blogs);
 } catch (error) {
 res.status(500).json({ message: 'Error retrieving blogs' });
 }
});
// Insert a new blog
app.post('/insert', async (req, res) => {
 const { title, body } = req.body;
 console.log(req.body)
 try {
const newBlog = new Blog({ title, body });
 await newBlog.save();
 console.log(newBlog);
 res.status(201).json(newBlog);
 } catch (error) {
 res.status(500).json({ message: 'Error inserting blog' });
 }
 });
 // Delete a blog by ID
app.delete('/delete/:id', async (req, res) => {
 const blogId = req.params.id;
 try {
 const deletedBlog = await Blog.findByIdAndRemove(blogId);
 if (deletedBlog) {
    res.status(200).json(deletedBlog);
 } else {
 res.status(404).json({ message: 'Blog not found' });
 }
 } catch (error) {
 res.status(500).json({ message: 'Error deleting blog' });
 }
});
// Retrieve a specific blog by ID
app.get('/view/:id', async (req, res) => {
 const blogId = req.params.id;
 try {
 const blog = await Blog.findById(blogId);
 if (blog) {
 res.json(blog);
 } else {
    res.status(404).json({ message: 'Blog not found' });
 }
 } catch (error) {
 res.status(500).json({ message: 'Error retrieving blog' });
 }
 });
// Update a blog by ID
app.put('/edit/:id', async (req, res) => {
 const blogId = req.params.id;
 const { title, body } = req.body;
 try {
 const updatedBlog = await Blog.findByIdAndUpdate(
 blogId,
 { title, body },
 { new: true } // Return the updated blog after update
  );
  if (updatedBlog) {
 res.json(updatedBlog);
 } else {
 res.status(404).json({ message: 'Blog not found' });
 }
 } catch (error) {
 res.status(500).json({ message: 'Error updating blog' });
 }
 });
app.listen(port, () => {
 console.log(`Server is running on port ${port}`);
});