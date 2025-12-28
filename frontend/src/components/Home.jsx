import React, { useState } from 'react'
import{FaFileWord} from "react-icons/fa6";
import axios from "axios"


const Home = () => {
const [selectedFile,setSelectedFile]=useState(null)
const [convert,setConvert]=useState("")
const [downloadError,SetDownloadError]=useState("")

const handleFileChange=(e)=>{
  console.log(e.target.files[0]);
  setSelectedFile(e.target.files[0])
}

const handleSumbit=async (event)=>{
  event.preventDefault();
  if(!selectedFile){
    setConvert("Please Select A File")
    return;
  }
  const formdata = new FormData()
  formdata.append("file",selectedFile)
  try {
    const response = await axios.post(" http://localhost:3000/convertfile",formdata,{responseType:"blob"});
    const url=window.URL.createObjectURL(new Blob([response.data]))
    const link = document.createElement("a")
    link.href = url;
    link.setAttribute("download", selectedFile.name.replace(/\.[^/.]+$/,"")+".pdf")
    document.body.appendChild(link)
    link.click()
    link.parentNode.removeChild(link)
    setSelectedFile(null)
    SetDownloadError("")
    setSelectedFile("File Converted SuccessFully")


  } catch (error) {
    console.log(error)
    if(error.response && error.response.status==400){
       SetDownloadError("Error occurred: ",error.response.data.message)
    }
    else {
       setConvert("")
    }
   
  }

}

  return (
    <>
      <div className=' max-w-screen-2xl mx-auto container px-6 py-3 md:px-40'>
          <div className='flex h-screen items-center justify-center'>
              <div className="bg-white border-2 border-pink-700 rounded-lg shadow-2xl shadow-pink-300/50 m-3 px-4 py-2 md:px-8 md:py-6">

                 <h1 className='text-4xl font-bold text-center mb-4 mt-4'>Convert Word to PDF Online</h1>
                 <p className='text-sm text-center mb-5 text-gray-600'>Easily convert Word documents to PDF formate online,without having to install any software.</p>
               
              <div className='flex flex-col items-center space-y-4 '>
                <input 
                type="file" 
                accept='.doc,.docx' 
                onChange={handleFileChange}
                className='hidden' 
                id='FileInput'/>
                <label htmlFor="FileInput"
                 className='w-full flex items-center justify-center px-2 py-3 bg-gray-100 text-gray-700 rounded-lg shadow-lg cursor-pointer border-blue-700 hover:bg-gray-200 duration-300'>
                <FaFileWord className='mr-3 text-3xl'/>
                <span className='text-2xl mr-2'>{selectedFile?selectedFile.name:'Choose File'}</span>
                </label>
                <button 
                onClick={handleSumbit}
                disabled={!selectedFile} 
                className=' bg-pink-700 text-white font-bold mx-2 px-4 my-5 py-2 rounded-3xl justify-center w-35 hover:bg-pink-900'>Convert File
                </button>
                {convert && (<div className='text-green-700 text-center'> {convert}</div>)}
                {downloadError && (<div className='text-red-600 text-center'> {downloadError}</div>)}
                 </div>
              </div>
          </div>
      </div>
    </>
  )
}

export default Home
