import React from 'react'
import { useParams,useNavigate } from 'react-router-dom'

const SignUp = () => {

    let{name}=useParams();
    let navigate=useNavigate();

    let handleNavigate=()=>{
        navigate('/');
    }
  return (
    <>
    <div>SignUp - {name}</div>
    <button onClick={handleNavigate}>Go To Home</button>
    </>
  )
}

export default SignUp