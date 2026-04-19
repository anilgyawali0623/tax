import transporter from '../utils/mail.js';


export const sendContactEmail=async(req,res)=>{
    console.log('Received contact email request:');
    const {firstName, email, phoneNumber,message}=req.body;
    if(!firstName || !email || !phoneNumber || !message) {
        return res.status(400).json({error:'All fields are required'});
    }
    const mailOptions={
        from: process.env.EMAIL_USER,
        to: process.env.EMAIL_USER,
        subject: 'New Contact Message',
        text: `You have a new contact message from ${firstName}: ${message}`
    }
    try {
        await transporter.sendMail(mailOptions);
        res.status(200).json({message:'Message sent successfully'});    
        

    return res.status(200).json({message:'Message sent successfully'});
    
    } 

    catch (error) {
        console.error('Error sending email:', error);
        res.status(500).json({error:'Failed to send message'});     
    }
    
    };