import React, { useState } from "react";

function CreatePost() {

  const [topic,setTopic] = useState("");
  const [caption,setCaption] = useState("");

  const generatePost = () => {
    const aiCaption =
      "Success in the gym builds discipline in life. #fitness #motivation";

    setCaption(aiCaption);
  };

  return (
    <div>

      <h1>Create AI Post</h1>

      <input
        type="text"
        placeholder="Enter topic"
        value={topic}
        onChange={(e)=>setTopic(e.target.value)}
        style={{padding:"10px", width:"300px"}}
      />

      <br/><br/>

      <button onClick={generatePost}>
        Generate AI Caption
      </button>

      <br/><br/>

      <textarea
        value={caption}
        rows="5"
        cols="50"
      />

    </div>
  );
}

export default CreatePost;