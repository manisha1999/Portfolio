import React from 'react';
import './About.css';
import LinkedIn from '@mui/icons-material/LinkedIn';
import GitHubIcon from '@mui/icons-material/GitHub';
// import DownloadIcon from '@mui/icons-material/Download';
// import CIcon from '@coreui/icons-react';
// import * as icon from '@coreui/icons';
import { SiLeetcode , SiHackerrank} from "react-icons/si";
// import { Button } from '@mui/material';


function About() {
  return (<div className='aboutdata'>
    <div className='about'> 
      <div className='intro'>
        Hello, I am MANISHA.
        <p>
          I am currently pursuing M.Sc Computer Science at University of Bath. 
          I have two years of experience at TCS as a Talend Developer. 
          I am a software engineer enthusiast keen to develop my skills.
        </p>
       
        <div className='icons'>
    <a href="https://linkedin.com/in/manisha-mehra-b29959189/" target="_blank" rel="noopener noreferrer">
        <LinkedIn style={{ fontSize: '37px', margin: '0 10px', color: '#0A66C2' }} />
    </a>
    <a href="https://github.com/manisha1999" target="_blank" rel="noopener noreferrer">
        <GitHubIcon style={{ fontSize: '37px', margin: '0 10px', color: '#333' }} />
    </a>
    <a href="https://leetcode.com/manisha131999/" target="_blank" rel="noopener noreferrer">
        <SiLeetcode style={{ fontSize: '30px', margin: '0 10px', color: '#FFA116' }} />
    </a>
    <a href="https://www.hackerrank.com/profile/monimehra1999" target="_blank" rel="noopener noreferrer">
        <SiHackerrank style={{ fontSize: '30px', margin: '0 10px', color: '#2EC866' }} />
    </a>
</div>

        <button>Download CV </button>
      </div>
    </div>
    </div>
  );
}

export default About;
