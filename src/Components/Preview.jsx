import React, { useEffect } from 'react'
import Paper from '@mui/material/Paper';
import { Box, Button, Container, Divider, Typography } from '@mui/material';
import { FaDownload } from "react-icons/fa";
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';


const Preview = ({resumeData, isFinishClicked, isFromHistory}) => {

  useEffect(()=>{
    if(isFinishClicked){
      onDownloadClick()
    }
  },[isFinishClicked])


  const onDownloadClick = async ()=>{
    // get the paper element using dom method
    let element = document.getElementById(resumeData.id?resumeData.id:'paperEl')
    // creates a canvas image of that element , html2caanvas returns a promise so handlesd it with async await -  scale 2 is for increasing the resolution of the image
    let canvas = await html2canvas(element, {scale:2})
    // converts that image into base64PNG
    let imageData = canvas.toDataURL('image/png')

    console.log(imageData)

    let pdf = new jsPDF('p','mm','a4')
    // a4size width
    let pdfWidth = pdf.internal.pageSize.getWidth()

    let pdfHeight = (canvas.height*pdfWidth)/canvas.width

    // imageData, imagetype, mx, my, width, height
    pdf.addImage(imageData, 'png',0, 0, pdfWidth, pdfHeight)

    pdf.save('resume.pdf')

  }
  return (
   <>
     <Container>
      <Box>
        {
          isFinishClicked&& <button  onClick={onDownloadClick} className='btn'>
          <FaDownload />Download Resume {" "}</button> 
        }
         {
          isFromHistory && <button  onClick={onDownloadClick} className='btn'>
          <FaDownload />Download Resume {" "}</button> 
         }
          {" "}
          </Box>
      <Paper id={resumeData.id?resumeData.id:'paperEl'} className='p-5 text-center' elevation={12} >
        <Typography variant='h5'>
          {resumeData.fullName}
        </Typography>
        <Typography color='blue' >
          {resumeData.jobTitle}
        </Typography>
        <Typography>
          {resumeData.phNo} | {resumeData.email} | {resumeData.jobLocation}
        </Typography>
        <Typography>
          <a href={resumeData.gitLink} target='_blank'>{resumeData.gitLink}</a> | <a href={resumeData.linkedinLink} target='_blank' >{resumeData.linkedinLink}</a> | <a href={resumeData.portfolioLink} target='_blank' >{resumeData.portfolioLink}</a>
        </Typography>
        <Divider className='mt-5'><Typography variant='h5'>Summary</Typography></Divider>
        <Typography>{resumeData.summary}</Typography>
        <Divider className='mt-5'><Typography variant='h5'>Education</Typography></Divider>
        <Typography>{resumeData.courseName}</Typography>
        <Typography>
          {resumeData.collegeName} | {resumeData.university} | {resumeData.yop}
        </Typography>
         <Divider className='mt-5'><Typography variant='h5'>Professional Expereience</Typography></Divider>
         <Typography>{resumeData.jobName}</Typography>
         <Typography>
          {resumeData.companyName} | {resumeData.companyLocation} | {resumeData.jobDuration}
         </Typography>

         <Divider className='mt-5'><Typography variant='h5'>Skills</Typography></Divider>
          {
            resumeData.skills.length>0 && <Box className='d-flex flex-wrap gap-3 mt-3'>
              {
                resumeData.skills.map((eachSkill)=>(
                    <Button variant='outlined'>{eachSkill}</Button>
                ))
                } 
            </Box>
          }

      </Paper>
      
    </Container>
   
   
   </>
  )
}

export default Preview