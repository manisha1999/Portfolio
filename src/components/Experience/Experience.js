import React from 'react'
import './Experience.css'

function Experience() {
    return (
        <div>
            <h2> Work Experience</h2>
            <div className='cardItems'>
                <div class="card" style={{width: "500px"}}>
                    <div className='title'>
                        <h2>Tata Consultancy Services - Associate System Engineer</h2>
                    </div>
                    <ul>
                        <li>Streamlined ETL processes by designing and developing code using Talend, reducing data processing time by 30%.
                            Enhanced cross-team communication and project clarity through comprehensive technical and functional
                            documentation, achieving a 25% improvement.</li>
                        <li>Conducted rigorous tests to validate data flow against business specifications, achieving 99% data accuracy and
                            integrity. Implemented solutions based on cross-functional team requirements.</li>
                        <li>Provided training and guidance to new team members, improving onboarding efficiency by 20%.
                        </li>
                    </ul>
                </div>
            </div>
        </div>

    )
}

export default Experience

