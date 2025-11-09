import dbConnect from "@/lib/dbConnect";
import UserModel from "@/model/User";
import bcrypt from "bcryptjs";
import { sendVerificationEmail } from "@/helpers/resendVerificationEmail";
import { ApiResponse } from "@/types/ApiResponse.type";
import { date, success } from "zod";
import { trusted } from "mongoose";


export async function POST(request: Request){
    await dbConnect();

    try {
        const {username, email, password} = await request.json()
        const existingUserVerifiedByUsername = await  UserModel.findOne({
            username, 
            isVerified: true
        })
        if(existingUserVerifiedByUsername) {
            return Response.json({
                success: false,
                message: 'Username is already taken'
            }, {status: 400})
        }


    const existingUserByEmaill = await UserModel.findOne({email})
    const verifyCode = Math.floor(100000 + Math.random() * 900000).toString()
    if(existingUserByEmaill){
       if(existingUserByEmaill.isVerified){
        return Response.json({
            succes: false,
            message: 'User already exists with this email'
        },
    {status: 400})
       }
       else{
        const hashedPassword = await bcrypt.hash(password, 10)
        existingUserByEmaill.password = hashedPassword;
        existingUserByEmaill.verifyCode = verifyCode;
        existingUserByEmaill.verifyCodeExpiry = new Date(Date.now() + 3600000)
        await existingUserByEmaill.save();  
       }
    }else{
     const hashedPassword = await bcrypt.hash(password, 10)
     const expirydate = new Date()
     expirydate.setHours(expirydate.getHours() + 1)
      
    const newUser = new UserModel({
        username,
        email,
        password: hashedPassword,
        verifyCode,
        verifyCodeExpiry: expirydate,
        messages: []
     })

     await newUser.save()

    }

  // Send verification email 

     const emailResponse = await sendVerificationEmail(email, username, verifyCode)

  if(!emailResponse.success){
    return Response.json({
        success: false,
        message: emailResponse.message
    }, {status: 500})
  }

  return Response.json({
        success: true,
        message: "User registered succesfully please  verify your email"
    }, {status: 201})

    } catch (error) {
        console.error('Error registring user', error)
        return Response.json(
            {
                success: false,
                message: 'Error registring user'
            },
            {
                status: 500
            }
        )
    }
}