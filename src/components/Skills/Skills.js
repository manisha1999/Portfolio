import React from 'react'
import './Skills.css'
import Card from '@mui/material/Card';
// import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
// import CardMedia from '@mui/material/CardMedia';
// import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
// import images from './images.png'

function Skills() {
  return (
    <div>
        <h2>Skills</h2>
        <div className='skill'>
        <div className='skill_card'>
        <Card sx={{ maxWidth: 300 }}>
      <CardContent style={{justifyContent : "center"}}>
        <Typography gutterBottom variant="h5" component="div">
        Language and IT Constructs
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          <ul>
            <div className='skills_data'>
            <div className='skills_content'>
                <li>Python</li>
                <li>Web Scraping</li>
                <li>Data Structures</li>
                <li> HTML/CSS</li>
            </div>
            <div className='skills_content'>
                <li>JavaScript </li>
                <li>OOPS</li>
                <li>DBMS</li>
                <li>ETL Development </li>   
            </div>          
            </div>        
          </ul>
        </Typography>
      </CardContent>
    </Card> 
    </div>
    <div className='skill_card'>
        <Card sx={{ maxWidth: 300 }}>
      <CardContent style={{justifyContent : "center"}}>
        <Typography gutterBottom variant="h5" component="div">
        Frameworks and Libraries
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          <ul>
            <div className='skills_data'>
                <div className='skills_content' >
                    <li>Material UI</li>
                    <li>Bootstrap</li>
                    <li>React</li>
                    <li>Express</li>
                </div>         
            </div>        
          </ul>
        </Typography>
      </CardContent>
    </Card> 
    </div>
    <div className='skill_card'>
        <Card sx={{ maxWidth: 300 }}>
      <CardContent style={{justifyContent : "center"}}>
        <Typography gutterBottom variant="h5" component="div">
        Tools and Databases
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }} style={{height: "150px"}}>
          <ul>
            <div className='skills_data'>
                <div className='skills_content' >
                    <li style={{marginTop:"30px"}}>Git</li>
                    <li>MySQL</li>
                    <li>MongoDB</li>
                    <li>Talend</li>
                </div>         
            </div>        
          </ul>
        </Typography>
      </CardContent>
    </Card> 
    </div>
    </div>
    </div>
  )
}

export default Skills