import React from 'react'
import  './Home.css'
import { CiFileOn } from "react-icons/ci";
import { Link } from 'react-router-dom';
import { Box, Typography } from '@mui/material';
const Home = () => {
  return (
    <>
      <div >
        <div id='bg-img' className='d-flex justify-content-center  align-items-center'>
          <div className='box rounded border'>
            <Typography variant='h4' component={"h1"} className='text-light text-center mt-4'>Designed to get hired. <CiFileOn /></Typography>
            <Typography variant='h4' component={"h1"} className='text-center mt-4 px-1' >Your skills, your story, your next job- all in one.</Typography>
            <div id='resumeMake' className='text-center mt-4 ' ><Link className='text-light btn btn-primary' to={'/resumeGen'} >Make your Resume</Link></div>
          </div>
        </div>
      </div>
      <section>
        <Typography variant='h3' component={"h1"} className='text-center mt-5' >Tools</Typography>
        <Box  className='d-flex justify-content-center' style={{gap:'40px'}} >
          <Box>
            <Typography variant='h5' component={"h1"}>Resume</Typography>
            <Typography variant='p' component={"p"}>Create unlimited new resumes and easily edit them afterwards.</Typography><br />
            <Typography variant='h5' component={"h1"}>Cover Letters</Typography>
            <Typography variant='p' component={"p"}>Easy write professional cover letters</Typography><br />
            <Typography variant='h5' component={"h1"}>Jobs</Typography>
            <Typography variant='p' component={"p"}>Automatically recieve new and relevaant job postings.</Typography><br />
            <Typography variant='h5' component={"h1"}>Applications</Typography>
            <Typography variant='p' component={"p"}>Effortlessly manage and track your job applications in an organized manner.</Typography><br />
          </Box>

          <Box style={{width:'400px'}}>
            <img className='img-fluid' src="https://cdn-images.zety.com/images/zety/landings/builder/resume-builder-jumbotron-image@3x.png" alt="" srcset="" />
          </Box>
        </Box>
      </section>

      <section>
        <div id='bg-img2'>

        </div>
      </section>

      <section className='bg-light'>
        <Typography variant='h3' component={"h1"} className='text-center mt-5' >Testimony</Typography>
        <Box className='mx-5 mt-5 justify-content-between gap-5' id="testimony" style={{display:'grid'}}>
          <Box>
            <Typography variant='h4' component={"h1"}>Trusted by professionals worldwide.</Typography><br />
            <Typography variant='h5'>At LiveCareer, we don't just help you create resumes- we help you land the job.Whether you're ba seasoned professional or just starting out, our tools are designed to get results.</Typography><br />
            <Typography variant='h5'>In fact, users who used LiveCareer reported getting hired an average of 48 days faster.</Typography><br />
            <Typography variant='h5'>Join thousands of job-seekers who've fast tracked their careers with a resume that truly stands out.</Typography>
          </Box>

          <Box id='testimony-img'>
            <div className='d-flex justify-content-around gap-5'>
              <img className='w-25' src="https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid1.png" alt="" />
              <img className='w-25' src="https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid7.png
" alt="" />
              <img className='w-25' src="https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid2.png" alt="" />
              <img className='w-25' src="https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid2.png" alt="" />
            </div><br />
            <div className='d-flex justify-content-around gap-5'>
              <img className='w-25' src="https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid1.png" alt="" />
              <img className='w-25' src="https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid7.png
" alt="" />
              <img className='w-25' src="https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid2.png" alt="" />
              <img className='w-25' src="https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid2.png" alt="" />
            </div><br />
            <div className='d-flex justify-content-around gap-5'>
              <img className='w-25' src="https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid1.png" alt="" />
              <img className='w-25' src="https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid7.png
" alt="" />
              <img className='w-25' src="https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid2.png" alt="" />
              <img className='w-25' src="https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid2.png" alt="" />
            </div><br />
            <div className='d-flex justify-content-around gap-5'>
              <img className='w-25' src="https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid1.png" alt="" />
              <img className='w-25' src="https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid7.png
" alt="" />
              <img className='w-25' src="https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid2.png" alt="" />
              <img className='w-25' src="https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid2.png" alt="" />
            </div><br />
          </Box>
        </Box>

      </section>
    
    
    
    
    </>
  )
}

export default Home