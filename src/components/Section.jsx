import React from "react";


const Section = ({title, des}) =>{ // 

    // props = {title: "", des:""}
    // destructuring
    // let {title, des} = props => title = props.title

    return(
        <div>
            
             <div className="section">
            
             <h1>{title}</h1>
             <p>{des}</p>
        </div>
        </div>
        
    )
}

export default Section