import jwt from "jsonwebtoken";
import Blog from "../models/Blog.js";
import Comment from "../models/Comment.js";

export const adminLogin = async ( req, res) => {

    try{

        const { email, password } = req.body;

        if ( email !== process.env.ADMIN_EMAIL || password !== process.env.ADMIN_PASSWORD ) {

            return res.json(
                { 
                    message: 'Invalid Credentials',
                    success: false
                }
            );

        }

        const token = jwt.sign({
            email: email
        },
            process.env.JWT_SECRET
        );

        res.json({
            message: 'Admin logged in successfully',
            success: true,
            token: token
        });

    }
    catch(err){

        res.json({
            message: err.message,
            success: false,
        });

    }

}

export const getAllBlogAdmin = async ( req, res) => {

    try{

        const blogs = await Blog.find({}).sort({
            createdAt: -1
        });

        return res.json({
            success: true,
            blogs: blogs
        });

    }
    catch(err){

        res.json({
            message: err.message,
            success: false,
        });

    }

}

export const getAllCommentsAdmin = async ( req, res) => {

    try{

        const blog = await Blog.findOne({
            _id: req.params.id
        });

        const comments = await (await Comment.find({})).populate('blog').sort({
            createdAt: -1
        });

        return res.json({
            success: true,
            comments: {
                blog: blog,
                comments: comments
            }
        })

    }
    catch(err){

        res.json({
            message: err.message,
            success: false,
        });

    }

}

export const getDashboard = async ( req, res) => {

    try{

       const recentBlogs = await Blog.find({}).sort({
        createdAt: -1
       }).limit(5);

       const blogs = await Blog.countDocuments();

       const  comments = await Comment.countDocuments();

       const draft = await Blog.countDocuments({
        isPublished:false
       });

       const dashboardData = {
        recentBlogs: recentBlogs,
        blogs: blogs,
        comments: comments,
        drafts: draft
       }

       return res.json({
        success: true,
        dashboardData
       });

    }
    catch(err){

        res.json({
            message: err.message,
            success: false,
        });

    }

}

export const deleteCommentById = async ( req, res) => {

    try{

       const {id} = req.body;

       await Comment.findByIdAndDelete(id);

       return res.json({
        success: true,
        message: "Comment deleted successfully"
       })

    }
    catch(err){

        res.json({
            message: err.message,
            success: false,
        });

    }

}

export const approvedCommentById = async ( req, res) => {

    try{

       const {id} = req.body;

       await Comment.findByIdAndUpdate(id, {
        isApproved: true
       });

       return res.json({
        success: true,
        message: "Comment Approved successfully"
       })

    }
    catch(err){

        res.json({
            message: err.message,
            success: false,
        });

    }

}