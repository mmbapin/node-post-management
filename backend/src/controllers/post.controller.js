import { Post } from "../models/post.model.js";

//Create Post

const createPost = async (req, res, next) => {
    try {
        const {name, description, age} = req.body;

        //basic validation
        const errors = [];
        if (!name) errors.push("Name is required!");
        if (!description) errors.push("Description is required!");
        if (!age) errors.push("Age is required!");

        if (errors.length > 0) {
            return res.status(400).json({ message: errors.join(" ") });
        }

        const post = await Post.create({name, description, age});

        res.status(200).json({
            message: "Post create successfully!",
            post: post
        })
    } catch (error) {
        res.status(500).json({
            message: "Internal server error!",
            error: error
        })
    }
}


//Read All Post
const getPosts = async(req, res) => {
    try {
        const posts = await Post.find();
        res.status(200).json(posts);
    } catch (error) {
        res.status(500).json({
            message: "Internal Server Error!",
            error: error
        })
    }
}

//Update Post
const updatePost = async(req, res) => {
    try {
      //basic validation to check if the body is empty
      if (Object.keys(req.body).length === 0) {
        return res.status(400).json({
          message: "No data provided for update!",
        });
      }

      const post = await Post.findByIdAndUpdate(req.params.id, req.body, {
        new: true,
      });

      if (!post) {
        return res.status(404).json({
          message: "Post not found!",
        });
      }

      res.status(200).json({
        message: "Post update successfully.",
        post,
      });
    } catch (error) {
        res.status(500).json({
            message: "Internal server error",
            error
        })
    }
}


//Delete Post
const deletePost = async (req, res) => {
    try {
        const deletedPost = await Post.findByIdAndDelete(req.params.id);

        if(!deletedPost){
            return res.status(404).json({
                message: "Post not found!"
            })
        }

        res.status(200).json({
            message: "Post successfully deleted!",
        })

    } catch (error) {
        res.status(500).json({
            message: "Internal server error",
            error
        })
    }
}

export {createPost, getPosts, updatePost, deletePost};