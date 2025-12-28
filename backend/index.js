 const express = require("express")
const multer = require("multer")
const docxtopdf = require("docx-pdf")
const path = require("path")
const cors = require("cors")


 const app = express()
 const PORT = 3000;
app.use(cors());
 //setting up storage for files using multer 
const storage = multer.diskStorage({
    destination:function(req,file,cb){
        cb(null,"uploads");
    },
    filename:function(req,file,cb){
        cb(null,file.originalname);
    }
});

const upload = multer({storage:storage});

app.post("/convertfile",upload.single("file"),(req,res,next)=>{
     
try {
    if(!req.file){
        return res.status(400).json({message:"please upload a file"})
    }
    //defining output file path
    let outputpath=path.join(__dirname,"files",`${req.file.originalname}.pdf`)


    docxtopdf( req.file.path, outputpath,function(err,result){
  if(err){
    console.log(err);
  }
  res.download(outputpath,()=>{
    console.log("file downloaded")
  })
  
});
} catch (error) {
    console.log(error)
}
})


 app.listen(PORT,()=>{
    console.log("server is live on http://localhost:3000")
 })