const express = require('express');
const app = express();
const multer = require('multer');
const path = require('path');
app.use(express.urlencoded({extended:true}));
app.use(express.json());
app.set('view engine','ejs');

// multer storage configuration
const storage = multer.diskStorage({
    // file server me kaha save hogi
    destination:function(req,file,cb){
        cb(null,'uploads/'); // uploads folder me file store hogi
    },
    // uploaded file ka naam kya hoga
    filename:function(req,file,cb){
        // fieldname + time + extension
        cb(null,file.fieldname + '-' + Date.now() + path.extname(file.originalname));
    }
});
// file filter (yaha decide hota hai kaunsi file allow hogi)
const fileFilter = (req, file, cb) => {

    // allowed file types
    const allowedFileTypes = /jpeg|jpg|png|gif|pdf|odf|mp4|mkv|avi/;

    // file ka extension check karega
    const extname = allowedFileTypes.test(
        path.extname(file.originalname).toLowerCase()
    );

    // file ka mime type check karega
    const mimetype = allowedFileTypes.test(file.mimetype);

    // agar dono match ho gaye to file allow hogi
    if(extname && mimetype){
        cb(null,true);
    } 
    else {

        // warna error aayega
        cb(new Error('Only images, pdf, odf and video files allowed!'),false);
    }
}

// multer middleware create kar rahe hai
const upload = multer({

    // storage configuration use karega
    storage:storage,

    // maximum file size 10MB
    limits:{fileSize:10000000},

    // file filter apply karega
    fileFilter:fileFilter
});

// home page open karega (form show karega)
app.get('/',(req,res)=>{
    res.render('myform');
});

// jab form submit hoga tab ye route chalega
app.post('/uploadedFile', upload.single('myFile'), (req,res)=>{

    // uploaded file ka pura data console me show karega
    console.log(req.file);

    // browser me success message show karega
    res.send("File uploaded successfully");
});

// server start kar rahe hai
app.listen(3000,()=>{

    // terminal me message show hoga
    console.log("server is running on port 3000");
});

