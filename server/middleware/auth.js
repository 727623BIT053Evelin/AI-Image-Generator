import jwt from 'jsonwebtoken'
//once api hit it will run before controller function
const userAuth= async(req,res,next)=>{
    const {token}=req.headers;

    if(!token){
        return res.json({
            success:false,
            message:"Not Authorized Login again"
        })
    }
    try{
        const tokenDecode=jwt.verify(token,process.env.JWT_SECRET);

        if(tokenDecode.id){
            req.userId=tokenDecode.id;
        }
        else{
            return res.json({
                success:false,
                message:"Not Authorized. Login Again"
            })
        }
        next();//this will allow to run controller methods
    }
    catch(error){
        res.json({
            success:false,
            message:error.message
        })
    }
    
}

export default userAuth;