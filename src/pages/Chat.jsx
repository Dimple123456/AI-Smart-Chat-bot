import React from 'react'
import { useContext } from 'react'
import { dataContext, prevuser } from '../context/UserContext'

const Chat = () => {

  let{input , setInput, prevInput , setprevInput,showResult,feature ,
      setFeature,prevFeature,setprevFeature,
      setShowResult ,genImgUrl , 
        setGenImgUrl} = useContext(dataContext);

  return (
    <div className='chat-page'>
      <div className="user">

        {prevFeature == "upimg" ? <><img src={prevuser.imgUrl} alt="" />
        <span>{prevuser.prompt}</span></> : <span>{prevuser.prompt}</span>}
        
      </div>
      <div className="ai">
        {prevFeature == "genimg"?
        (!genImgUrl
        ? <span>Generating Image...</span>
        : <img src={genImgUrl} alt="Generated" />)
        :
        (!showResult
         ? <span>Loading...</span>
         : <span>{showResult}</span>)}

      </div>
    </div>
  )
}

export default Chat
