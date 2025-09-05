import "../App.css";
import { RiImageAiLine } from "react-icons/ri";
import { RiImageAddLine } from "react-icons/ri";
import { IoChatboxOutline } from "react-icons/io5";
import { HiPlus } from "react-icons/hi";
import { FaArrowUpLong, FaLessThan } from "react-icons/fa6";
import { useContext } from "react";
import { dataContext, prevuser, user } from "../context/UserContext";
import Chat from "./Chat";
import { generateResponse } from "../gemini";
import { RiImageAiFill } from "react-icons/ri";

const Home = () => {
  let {
    startRes,
    setStartRes,
    popUP,
    setPopUP,
    input,
    setInput,
    feature,
    setFeature,
    showResult,
    setShowResult,
    prevFeature,
    setprevFeature,
    genImgUrl,
    setGenImgUrl,
  } = useContext(dataContext);

  async function handleSubmit(e) {
    setStartRes(true);
    setprevFeature(feature);
    setShowResult("");
    prevuser.data = user.data;
    prevuser.mime_type = user.mime_type;
    prevuser.imgUrl = user.imgUrl;
    prevuser.prompt = input;
    setInput("");
    let result = await generateResponse();
    setShowResult(result);
    setFeature("chat");
    user.data = null;
    user.mime_type = null;
    user.imgUrl = null;

    setChatHistory((prev) => [
      ...prev,
      {
        prompt: input,
        response: result,
        timestamp: new Date().toISOString(),
      },
    ]);
  }

  function handleImage(e) {
    setFeature("upimg");
    let file = e.target.files[0];
    let reader = new FileReader();
    reader.onload = (event) => {
      let base64 = event.target.result.split(",")[1];
      user.data = base64;
      user.mime_type = file.type;
      user.imgUrl = `data:${user.mime_type};base64,${user.data}`;
    };
    // console.log(file);
    reader.readAsDataURL(file);
  }

  return (
    <div className="home">
      <nav>
        <div
          className="logo"
          onClick={() => {
            setStartRes(false);
            setFeature("chat");
          }}
        >
          Smart AI Bot
        </div>
      </nav>

      <input
        type="file"
        accept="image/* "
        hidden
        id="inputimg"
        onChange={handleImage}
      />

      {!startRes ? (
        <div className="hero">
          <span id="tag">what can I help with ?</span>
          <div className="cate">
            <div
              className="upimg"
              onClick={() => {
                document.getElementById("inputimg").click();
              }}
            >
              <RiImageAddLine />
              <span>Upload Image</span>
            </div>

            <div
              className="genimg"
              onClick={() => {
                window.open(
                  "https://new-frontend-2-r49m.onrender.com/",
                  "_blank"
                );
              }}
            >
              <RiImageAiFill />
              <span>Generate image</span>
            </div>

            <div className="chat" onClick={() => setFeature("chat")}>
              <IoChatboxOutline />
              <span>Let's chat</span>
            </div>
          </div>
        </div>
      ) : (
        <Chat />
      )}

      <form
        action=""
        className="input-box"
        onSubmit={(e) => {
          e.preventDefault();
          if (input) {
            if (feature == "genimg") {
              handleGenerateImg();
            } else {
              handleSubmit(e);
            }
          }
        }}
      >
        {popUP ? (
          <div className="pop-up">
            <div
              className="select-up"
              onClick={() => {
                setPopUP(false);
                setFeature("chat");
                document.getElementById("inputimg").click();
              }}
            >
              <RiImageAddLine />
              <span>Upload Image</span>
            </div>
            <div
              className="select-gen"
              onClick={() => {
                setFeature("genimg");
                window.open(
                  "https://new-frontend-2-r49m.onrender.com/",
                  "_blank"
                );
              }}
            >
              <RiImageAiFill />
              <span>Generate image</span>
            </div>
          </div>
        ) : null}

        <div
          id="add"
          onClick={() => {
            setPopUP((prev) => !prev);
          }}
        >
          {feature == "genimg" ? <RiImageAiFill /> : <HiPlus />}
        </div>
        <input
          type="text"
          placeholder="Ask Something..."
          onChange={(e) => setInput(e.target.value)}
          value={input}
        />
        {input ? (
          <button id="submit">
            <FaArrowUpLong />
          </button>
        ) : null}
      </form>
    </div>
  );
};

export default Home;
