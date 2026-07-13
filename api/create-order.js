const Razorpay=require("razorpay");


export default async function handler(req,res){


const razorpay=new Razorpay({

key_id:process.env.RAZORPAY_KEY_ID,

key_secret:process.env.RAZORPAY_SECRET

});


let amount=req.body.amount*100;


let order=await razorpay.orders.create({

amount:amount,

currency:"INR",

receipt:"smile_"+Date.now()

});


res.json(order);


}
