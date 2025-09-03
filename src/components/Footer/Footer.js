import React from 'react';
import './Footer.css';
import LinkedIn from '@mui/icons-material/LinkedIn';
import GitHubIcon from '@mui/icons-material/GitHub';
import { SiLeetcode, SiHackerrank } from 'react-icons/si';

function Footer() {
    return (
        <footer className="footer">
            <div className="footer-container">
                <div className="social-icons">
                    <a href="https://www.linkedin.com/in/your-linkedin-profile" target="_blank" rel="noopener noreferrer">
                        <LinkedIn style={{ fontSize: '30px', margin: '0 10px', color: '#0A66C2' }} />
                    </a>
                    <a href="https://github.com/your-github-profile" target="_blank" rel="noopener noreferrer">
                        <GitHubIcon style={{ fontSize: '30px', margin: '0 10px', color: 'white' }} />
                    </a>
                    <a href="https://leetcode.com/your-leetcode-profile" target="_blank" rel="noopener noreferrer">
                        <SiLeetcode style={{ fontSize: '30px', margin: '0 10px', color: '#FFA116' }} />
                    </a>
                    <a href="https://www.hackerrank.com/your-hackerrank-profile" target="_blank" rel="noopener noreferrer">
                        <SiHackerrank style={{ fontSize: '30px', margin: '0 10px', color: '#2EC866' }} />
                    </a>
                </div>
                <div className="footer-links">
                    <a href="#about">About</a>
                    <a href="#contact">Contact</a>
                    <a href="#experience">Work Experience</a>
                    <a href="#skills">Skills</a>
                    <a href="#projects">Projects</a>

                    <a href="#">Privacy Policy</a>
                </div>
                <p className="copyright">&copy; {new Date().getFullYear()} Manisha. All rights reserved.</p>
            </div>
        </footer>
    );
}

export default Footer;
