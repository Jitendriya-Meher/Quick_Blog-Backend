import jwt from 'jsonwebtoken';

const auth = async (req, res, next) => {

    const token = req.headers.authorization;

    try{
        jwt.verify( token, process.env.JWT_SECRET);

        next();
    }
    catch(err){
        res.json({
            message: "Invalid token",
            success: false,
        })
    }

}

export default auth;