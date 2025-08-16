import fs from "fs";
import mongoose from "mongoose";
import imagekit from "../config/imageKit.js";
import Blog from "../models/Blog.js";
import Comment from "../models/Comment.js";

export const addBlog = async (req, res) => {
    try {
        let blogData = req.body.blog;
        if (typeof blogData === "string") {
            blogData = JSON.parse(blogData);
        }

        const { title, subTitle, description, category, isPublished } = blogData;
        const imageFile = req.file;

        if (!title || !subTitle || !description || !category || !imageFile) {
            return res.status(400).json({
                success: false,
                message: "Please fill all the fields",
            });
        }

        const fileBuffer = fs.readFileSync(imageFile.path);

        const uploadResponse = await imagekit.upload({
            file: fileBuffer,
            fileName: imageFile.originalname,
            folder: "/blogs",
        });

        const imageURL = imagekit.url({
            src: uploadResponse.url,
            transformation: [
                { quality: "auto" },
                { format: "webp" },
                { width: 1280 }
            ]
        });

        await Blog.create({
            title,
            subTitle,
            description,
            category,
            isPublished: isPublished,
            image: imageURL,
        });

        res.json({
            success: true,
            message: "Blog created successfully",
        });

    } catch (err) {
        res.status(500).json({
            success: false,
            message: err.message || "Internal Server Error",
        });
    }
};


export const getAllBlogs = async ( req, res) => {
    try {

        const blogs = await Blog.find({
            isPublished: true
        })

        return res.json({
            success: true,
            blogs
        })
    }
    catch(err){
        res.json({
            success: false,
            message: err.message || "Internal Server Error",
        });
    }
}

export const getBlogById = async (req, res) => {
    try {

        const { blogId } = req.params;

        const blog = await Blog.findById(blogId);

        if( !blog){
             return res.json({
                success: false,
                message: "Blog not found"
            })
        }

        return res.json({
            success: true,
            blog
        })

    }
    catch(err){
        res.json({
            success: false,
            message: err.message || "Internal Server Error",
        });
    }
}

export const deleteBlogById = async (req, res) => {
    try {

        const { id } = req.body;

        const blog = await Blog.findByIdAndDelete(id);

        // delete all comment in the blog also
        await Comment.deleteMany({
            blog: id
        });

        if( !blog){
            return res.json({
                success: false,
                message: "Blog not found"
            })
        }

        return res.json({
            success: true,
            message: "Blog deleted Successfully"
        })

    }
    catch(err){
        res.json({
            success: false,
            message: err.message || "Internal Server Error",
        });
    }
}

export const togglePublish = async ( req, res) => {

    try{

        const {id} = req.body;

        const blog = await Blog.findById(id);

        blog.isPublished = !blog.isPublished;

        await blog.save();

        return res.json({
            success: true,
            message: "Blog status updated"
        })

    }
    catch(err){
        res.json({
            success: false,
            message: err.message || "Internal Server Error",
        });
    }

}

export const addCommenst = async ( req, res) => {

    try{

        const { blog, name, content } = req.body;

        await Comment.create({
            blog: blog,
            name: name,
            content: content
        });

        return res.json({
            success: true,
            message: "Comment added for review"
        })

    }
    catch(err){
        res.json({
            success: false,
            message: err.message || "Internal Server Error",
        });
    }

}

export const getBlogComments = async ( req, res) => {

    try{

        const { blogId} = req.body;

        const comments = await Comment.find({
            blog: blogId,
            isApproved: true
        }).sort({
            createdAt: -1
        });

        console.log('comments', comments);

        return res.json({
            success: true,
            comments
        });

    }
    catch(err){
        res.json({
            success: false,
            message: err.message || "Internal Server Error",
        });
    }

}