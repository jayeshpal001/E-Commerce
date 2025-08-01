const nodemailer = require('nodemailer');

const sendEmail = async(to, subject, text)=>{
  try {
    const transporter = nodemailer.createTransport({
        service: "gmail", 
        auth:{
            user: "jayashpal5@gmail.com", 
            pass: "uypgrbzjpltghdnh"
        }
    })
    await transporter.sendMail({
        from: `"Prashant learning" <jayashpal5@gmail.com>`, 
        to,
        subject, 
        text
    })
    console.log("Email send successfully to: ", to);
    
  } catch (error) {
    console.error("Error sending email: ", error.message);
  }
}

module.exports = sendEmail; 