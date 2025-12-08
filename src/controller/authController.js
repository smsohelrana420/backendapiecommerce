const userModel=require("../model/signup.model")
const bcrypt = require("bcrypt");
const sendEmail = require("../utils/send_email");
const generateOTP = require("../utils/otp");
const signupController = async(req, res,next) => {
   let {name,email,password,phone,image,role} =req.body;

   bcrypt.hash(password, 10,async function (err, hash) {
  let otp=  generateOTP()


      let user = new userModel({
         name,
         email,
         password:hash,
         phone,
         image,
         role,
       });
       await user
         .save()
         .then(() => {
          sendEmail(email,otp)
           return res.status(201).json({
             success: true,
             message: "user created successfull",
             data: user,
           });
         })
         .catch((err) => {
           next(err);
         });
      
      
   });
  
};

module.exports={signupController}