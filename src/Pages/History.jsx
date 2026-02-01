import { Button, Divider, Typography } from "@mui/material";
import React, { useEffect, useState } from "react";
import Swal from "sweetalert2";
import { deleteResumeAPI, editResumeApi, getResumeAPI } from "../Services/AllAPI";
import Preview from "../Components/Preview";
import { MdDelete, MdEdit } from "react-icons/md";
import Box from "@mui/material/Box";
import Modal from "@mui/material/Modal";
import TextField from "@mui/material/TextField";

const History = () => {
  const [data, setData] = useState([]);
  const [open, setOpen] = useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const[editData,seteditData] = useState({
     fullName: "",
    jobTitle: "",
    jobLocation: "",
    email : "",
    phNo: "",
    gitLink : "",
    linkedinLink : "",
    portfolioLink: "",
    courseName : "",
    collegeName: "",
    university: "",
    yop: "",
    jobName: "",
    companyName: "",
    companyLocation : "",
    jobDuration : "",
    skills : [],
    summary : "" 
  })

  const [skillInput,setSkillInput] = useState("")

  useEffect(() => {
    getResumeData();
  }, []);

  const style = {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    width: 600,
    bgcolor: "background.paper",
    border: "2px solid #000",
    boxShadow: 24,
    p: 4,
  };

  const getResumeData = async () => {
    try {
      let apiResponse = await getResumeAPI();
      if (apiResponse.status == 200) {
        setData(apiResponse.data);
      } else {
        Swal.fire({
          title: "Failed",
          text: "Something went wrong while getting resume Data",
          icon: "error",
        });
      }
    } catch (error) {
      console.log(error);
      Swal.fire({
        title: "Failed",
        text: "Something went wrong while getting resume Data",
        icon: "error",
      });
    }
  };

  const onDeleteClick = async (id) => {
    try {
      let apiResponse = await deleteResumeAPI(id);
      if (apiResponse.status == 200) {
        Swal.fire({
          title: "Success",
          text: "Successfully Deleted",
          icon: "success",
        });
        getResumeData();
      }
    } catch (error) {
      console.log(error);
      Swal.fire({
        title: "Failed",
        text: "Something went wrong while getting resume Data",
        icon: "error",
      });
    }
  };

  const addSkill = () =>{
    if(skillInput!=""){
      if(editData.skills.includes(skillInput)){
        alert('skill already added')
      }else{
        seteditData({...editData,skills:[...editData.skills,skillInput]});
      }
      
    }
  };

  const oneditClick = async ()=>{
    try {
      let apiResponse  = await editResumeApi(editData.id,editData)
      if(apiResponse.status == 200){
        Swal.fire({
          title: "Success",
          text: "Successfully Edited",
          icon: "success",
        });
        getResumeData()
        handleClose()
      }else{
         Swal.fire({
        title:"Failed",
        text:"something went wrong",
        icon:"error"
      })
      }
    } catch (error) {
      console.log(error)
      Swal.fire({
        title:"Failed",
        text:"something went wrong",
        icon:"error"
      })
    }
  }

  return (
    <>
      <Typography variant="h3" className="text-center fw-bold my-3">
        History
      </Typography>

      {data.length > 0 ? (
        <div className="row">
          {data.map((eachResume) => (
            <div className="col-6 mt-2 text-center">
              <button
                onClick={() => onDeleteClick(eachResume.id)}
                className="btn btn-danger mt-2"
              >
                Delete <MdDelete />{" "}
              </button>{" "}
              <button className="btn btn-warning" onClick={()=>{
                seteditData(eachResume)
                handleOpen()
              }}>
                Edit <MdEdit />{" "}
              </button>
              <Preview resumeData={eachResume} isFromHistory={true} />
            </div>
          ))}
        </div>
      ) : (
        <Typography variant="h5">No Resume Added</Typography>
      )}

      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <Typography id="modal-modal-title" variant="h6" component="h2">
            Edit Resume
          </Typography>
          <div className="d-flex gap-5">
            <div>
              <TextField
                value={editData.fullName}
                onChange={(e)=>seteditData({...editData,fullName:e.target.value})}
                id="standard-basic"
                label="Full Name"
                variant="standard"
              />
              <TextField
              value={editData.jobTitle}
                onChange={(e)=>seteditData({...editData,jobTitle:e.target.value})}
                id="standard-basic"
                label="Job Title"
                variant="standard"
              />
              <TextField
              value={editData.jobLocation}
                onChange={(e)=>seteditData({...editData,jobLocation:e.target.value})}
                id="standard-basic"
                label="Job loaction"
                variant="standard"
              />
              <TextField value={editData.email}
                onChange={(e)=>seteditData({...editData,email:e.target.value})} id="standard-basic" label="email" variant="standard" />
              <TextField  value={editData.phNo}
                onChange={(e)=>seteditData({...editData,phNo:e.target.value})} id="standard-basic" label="phNo" variant="standard" />
              <TextField
              value={editData.gitLink}
                onChange={(e)=>seteditData({...editData,gitLink:e.target.value})}
                id="standard-basic"
                label="gitLink"
                variant="standard"
              />
              <TextField
              value={editData.linkedinLink}
                onChange={(e)=>seteditData({...editData,linkedinLink:e.target.value})}
                id="standard-basic"
                label="linkedinLink"
                variant="standard"
              />
              <TextField

                value={editData.portfolioLink}
                onChange={(e)=>seteditData({...editData,portfolioLink:e.target.value})}
                id="standard-basic"
                label="portfolioLink"
                variant="standard"
              />
              <TextField
              value={editData.courseName}
                onChange={(e)=>seteditData({...editData,courseName:e.target.value})}
                id="standard-basic"
                label="courseName"
                variant="standard"
              />
            </div>
            <div>
              <TextField
              value={editData.collegeName}
                onChange={(e)=>seteditData({...editData,collegeName:e.target.value})}
                id="standard-basic"
                label="collegeName"
                variant="standard"
              />
              <TextField
              value={editData.university}
                onChange={(e)=>seteditData({...editData,university:e.target.value})}
                id="standard-basic"
                label="university"
                variant="standard"
              />
              <TextField value={editData.yop}
                onChange={(e)=>seteditData({...editData,yop:e.target.value})} id="standard-basic" label="Yop" variant="standard" />
              <TextField
              value={editData.jobName}
                onChange={(e)=>seteditData({...editData,jobName:e.target.value})}
                id="standard-basic"
                label="jobName"
                variant="standard"
              />
              <TextField
              value={editData.companyName}
                onChange={(e)=>seteditData({...editData,companyName:e.target.value})}
                id="standard-basic"
                label="companyName"
                variant="standard"
              />
              <TextField
              value={editData.companyLocation}
                onChange={(e)=>seteditData({...editData,companyLocation:e.target.value})}
                id="standard-basic"
                label="companyLocation"
                variant="standard"
              />
              <TextField
              value={editData.jobDuration}
                onChange={(e)=>seteditData({...editData,jobDuration:e.target.value})}
                id="standard-basic"
                label="jobDuration"
                variant="standard"
              />
              
              <TextField
              value={editData.summary}
                onChange={(e)=>seteditData({...editData,summary:e.target.value})}
                id="standard-basic"
                label="summary"
                variant="standard"
              />
              <Divider>
                Skills
              </Divider>

              {
                editData.skills.map((eachSkill)=>(
                  <Button variant="outlined">{eachSkill}</Button>
                ))
              }
             <div className="d-flex justify-content-between">
               <TextField
                  onChange={(e)=>setSkillInput(e.target.value)}
                id="standard-basic"
                label="skills"
                variant="standard"
              />
              <Button onClick={addSkill} className="w-25 mt-2" variant="contained">Add Skill</Button>
             </div>

            </div>
          </div>

              <div className="d-flex">
                <Button onClick={handleClose} variant="outlined">
                  Cancel
                </Button>
                <Button onClick={oneditClick} className="ms-3" variant="contained" >
                  Edit
                </Button>
              </div>

        </Box>
      </Modal>
    </>
  );
};

export default History;
