import { Box, Typography } from '@mui/material'
import React from 'react'
import { FaFileCode } from "react-icons/fa6";
import { FaFileDownload } from "react-icons/fa";
import { Link } from 'react-router-dom';

const ResumeGenerator = () => {
  return (
    <>
      <section className='bg-light'>
          <Typography className='text-center p-5' variant='h4' component={"h1"}>Create a job-winning Resume in minutes</Typography>

          <Box className='d-flex justify-content-evenly mb-4'>
              <div className="card d-flex-column align-center justify-content-center " style={{height:'450px',width:'450px',gap:'2rem'}}>
                <Typography className='text-center fs-1 text-primary'><FaFileCode /></Typography>
                <Typography variant='h5' component={"h1"} className='text-center'>Add your information</Typography>
                <Typography variant='p' className='fw-bold text-center p-2 mx-4 fs-4'>Add pre-written examples tob each section</Typography>
                <Typography variant='p' className='text-center fs-3'>Step 1</Typography>
              </div>
              <div className="card d-flex-column align-center justify-content-center" style={{height:'450px',width:'450px',gap:'2rem'}} >
                <Typography className='text-center fs-1 text-danger'><FaFileDownload /></Typography>
                <Typography variant='h5' component={"h1"} className='text-center'>Download your Resume</Typography>
                <Typography variant='p' className='fw-bold text-center p-2 mx-4 fs-4'>Downloading and start applying</Typography>
                <Typography variant='p' className='text-center fs-3'>Step 2</Typography>
              </div>
          </Box>
          <div className='text-center p-5'>
            <Link className='btn btn-primary' to={'/form'} >Lets Start</Link>
            
          </div>

      </section>

    </>
  )
}

export default ResumeGenerator