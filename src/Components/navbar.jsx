import React from 'react'
// import { useNavigate } from 'react-router-dom'

const Navbars = ({setInput}) => {
// const navigate = useNavigate()

  return (
    <div>
        <input type="text" onChange={(e) => (setInput(e.target.value))}  />
        {/* <button onClick={() => (navigate("/"))}  >Go to Home</button> */}
    </div>
  )
}

export default Navbars


