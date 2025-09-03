import React from 'react'
import './Project.css'


function Project() {
    return (
        <div>

            <h2> Projects</h2>
            <div className='cardItems'>
            <div class="card">
                <h1>Measurement of Axial Spondylitis</h1>
                <ul>
                    <li>Developed a web project to measure Axial Spondylitis (axSpa) using BASMI measurement, enhancing the accuracy
                        and efficiency by 80% of axSpa assessments.</li>
                    <li>Leveraged MediaPipe and BlazePose to detect and track 33 body landmarks, ensuring the precision of BASMI.</li>
                    <li>Implemented advanced computer vision techniques to calculate BASMI metrics such as Cervical Rotation, Lumbar
                        Side Flexion, and Intermalleolar Distance, significantly improve the diagnosis and monitoring of axSpa.</li>
                </ul>
                <p><a href="https://github.com/manisha1999/AxialSpondylitis" target="_blank">
                     <button>Project Link</button>
                 </a></p>
            </div>

            <div class="card">
                <h1 >Dockease</h1>
                <ul>
                    <li>Developed a scalable web application to simplify container management, allowing users to manage Docker containers
on AWS efficiently, indexing and normalizing the database to reduce data replication.</li>
                    <li>Enhanced functionality with a built-in Linux terminal, enabling advanced control and customization, while adhering
to sustainable engineering practices and delivering high-quality software.</li>
                    <li>Adhered to best practices in cloud deployment and system interaction, mirroring requirements for robust monitoring
and backend integration.</li>
                    
                </ul>
                <p><a href="https://github.com/manisha1999/DockEasy" target="_blank">
                     <button>Project Link</button>
                 </a></p>
            </div>


            <div class="card">
                <h1>Time Management Game</h1>
                <ul>
                    <li>Created a time-management game focusing on financial stability, health, and happiness by week’s end.</li>
                    <li>Implemented four key metrics: money, health, happiness, and time, allowing players to interact with scene
                        objects.</li>
                    <li> Designed an intuitive user interface to enhance player experience and engagement by 40%.</li>
                    <li>Ensured game progression by avoiding metric drops, advancing to the next day upon success, and winning by
                        completing the week.</li>
                </ul>
                <p><a href="https://github.com/jrgreenway/SE-Team-Gold" target="_blank">
                     <button>Project Link</button>
                 </a></p>
            </div>


            {/* <div class="card">
                <h1>Hotel Booking System</h1>
                <ul>
                    <li>Created a comprehensive stack web application that enables user registration and login, along with the
                        capability to book hotel rooms.</li>
                    <li>Built a robust backend to handle user requests and database operations efficiently and crafted a user-friendly interface, boosting user satisfaction by 30%.</li>
                </ul>
                <p><button> Project Link</button></p>
            </div> */}

            </div>

        </div>
    )
}

export default Project