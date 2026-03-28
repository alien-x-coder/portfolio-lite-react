import React from "react";

import puppy from "../images/dog.avif"

const AboutMe = ()=>{

  return(
    <div className="about-me">
        <h1> About Me</h1>
         
         {/* <img src="https://hips.hearstapps.com/hmg-prod/images/dog-puppy-on-garden-royalty-free-image-1586966191.jpg?crop=1.00xw:0.669xh;0,0.190xh&resize=1200:*" alt="A cute dog" /> */}

         <img src={puppy} alt="A cute Dog" />

        <p> Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam amet vel fugiat distinctio quod aliquam, aut consectetur quos veritatis quas obcaecati sequi. Iste quod dicta, beatae cum, cumque amet in adipisci expedita facilis vel possimus, odit neque quis accusamus! Iusto numquam reprehenderit eum molestias mollitia illo voluptates sequi a! Eveniet?</p>
    </div>
  )



}

export default AboutMe