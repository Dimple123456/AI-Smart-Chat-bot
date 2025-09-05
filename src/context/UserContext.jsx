import React, { createContext, use, useState } from 'react'

export const dataContext = createContext()

export let user = {
  data: null,
  mime_type : null,
  imgUrl : null,
  
}

export let prevuser = {
  data: null,
  mime_type : null,
  prompt: null,
  imgUrl : null,

}

const UserContext = ({children}) => {
    let [startRes , setStartRes] = useState(false);
    let [popUP , setPopUP] = useState(false);
    let[input , setInput ] = useState("");
    let[feature , setFeature] = useState("chat"); 
    let [showResult, setShowResult] = useState("");
    let [prevFeature,setprevFeature] = useState("chat");
    let [genImgUrl , setGenImgUrl] = useState("");
    
      let value = {
        startRes,
        setStartRes,
        popUP ,
        setPopUP,
        input , 
        setInput,
        feature ,
        setFeature,
        showResult,
        setShowResult,
        prevFeature,
        setprevFeature,
        genImgUrl , 
        setGenImgUrl,
        

    }


  return (
    <div>
        <dataContext.Provider value={value}>
            {children}
        </dataContext.Provider>
      
    </div>
  )
}

export default UserContext
