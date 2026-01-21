import React from 'react'
import "./navbarr.css"

function Navbarr() {
  return (
 <div className='nav'>

    <div className='logo'>
      <img style={{height:'30px',width:'180px'}} src='https://upload.wikimedia.org/wikipedia/commons/thumb/7/7a/Google_Play_2022_logo.svg/960px-Google_Play_2022_logo.svg.png'/>
      <ul className='list'>
        <li>Jeux</li>
        <li style={{color:'green', textDecorationLine: "underline",textDecorationColor: "green", textDecorationThickness: "2px",textUnderlineOffset: "10px"}}>Application</li>
        <li>Enfant</li>
      </ul>
      </div>
      <div className='btn'>
        <img style={{height:'45px', width:'45px',borderRadius:'50%'}} src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ3rwDveCQNrY3CiWHPD9695j0prE6cFGzkwg&s"/>
        <img style={{height:'35px', width:'35px',borderRadius:'50%'}} src="https://static.vecteezy.com/ti/vecteur-libre/p1/6253524-icone-de-point-d-interrogation-gratuit-vectoriel.jpg"/>       </div> 

    </div>
  )
}

export default Navbarr
