import React, { useEffect } from 'react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useProfile } from '../ProfileContext'

import { supabase } from '../SupabaseClient'
import "./Post.css"



const Post = () => {

    const nav = useNavigate("")
   const {profilePic,updateProfilePic}=useProfile()
    let [image,setImage] = useState(null)
    let [imagefile,setImageFile] = useState(null)
    let [text,setText] = useState("")
      let [username,setUsername] = useState([])
        let [useremail,setUseremail] = useState([])

useEffect(()=>{
     async function getdata(params) {
          const{data : {user}} = await supabase.auth.getUser()
                  setUseremail(user)
        
        //Username Get:-
        const { data :signdata, error } = await supabase
  .from('Users-data')
  .select('*')
  .eq('user_id', user.id)
   .single();
    setUsername(signdata)
     }
     getdata()
 
})


const imageUpload = (e)=>{
    console.log("okk")

      const file = e.target.files[0];
      setImageFile(file)


  setImage(URL.createObjectURL(file));

}

const textArea =(e)=>{
console.log(e.target.value)
setText(e.target.value)
}

const submitPost = async ()=>{
  try{
      console.log("posted!")
      console.log("Selected file:", imagefile);

      if (!imagefile) {
    console.log("Please select an image first");
    return;
  }
      if (!text) {
    console.log("Please select an image first");
    return;
  }

//STORAGE:-
const { data, error } = await supabase
  .storage
  .from('images')
  .upload(`public/${Date.now()}-${imagefile.name}`, imagefile, {
    cacheControl: '3600',
    upsert: false
  })
  console.log(data.path)

  //DesCripTioN:-
  const { data: { user } } = await supabase.auth.getUser();
    const { error:InsertError } = await supabase
  .from('Receipe')
  .insert({
     "description" : text,
     "image_path" : data.path,
     "users-id" : user.id
    })
    
    if(InsertError){
console.log(InsertError)
    }else{
              Swal.fire({
  title: "Posted!",
  icon: "success",
  draggable: true
});
 nav("/dashboard")
console.log(user.id)
   
    }


  }catch(error){
  console.log(error)
  }



}

 const editProfile = (e)=>{
   let file = e.target.files[0]
   console.log(file)
   updateProfilePic(URL.createObjectURL(file))
 }


  return (
      <div className="dashboard create-post-page">

      {/* LEFT PROFILE SECTION */}

      <div className="profile-section">

        <div className="profile-cover">
          <h2>Connectly</h2>
        </div>

        <div className="profile-info">

          <div className="profile-img">
           <img src={profilePic} alt="img" />
          </div>

          <h2>{username?.name}</h2>
          <p className="username">{useremail?.user_metadata?.email}</p>


       
           <label htmlFor="profile-picture" className='edit-btn'>
            Edit Profile
          </label>

          <input
           type="file"
           id='profile-picture'
           accept='image/*'
           hidden
           onChange={editProfile}
           />

          <div className="profile-stats">
            <div>
              <h3>12</h3>
              <p>Posts</p>
            </div>

            <div>
              <h3>450</h3>
              <p>Followers</p>
            </div>

            <div>
              <h3>180</h3>
              <p>Following</p>
            </div>
          </div>

          <div className="profile-extra">
            <p>
              <i className="fa-solid fa-heart"></i>
              Likes Received
            </p>
            <h3>1.2K</h3>
          </div>

        </div>
      </div>


      {/* RIGHT CREATE POST SECTION */}

      <div className="create-post-section">

        <div className="create-heading">
          <div className="heading-icon">
            <i className="fa-solid fa-pen"></i>
          </div>

          <div>
            <h1>Create Post</h1>
            <p>Share what's on your mind...</p>
          </div>
        </div>

        <div className="post-form">

          {/* IMAGE UPLOAD */}

          <label className="upload-box">

              {
              image ? (
    <img src={image} alt="Preview" />
  ) : (
    <div className="upload-content">
      <i className="fa-solid fa-cloud-arrow-up"></i>
      <h2>Upload Your Image</h2>
      <p>Click to upload or drag and drop</p>
    </div>
  )}

            <input
              type="file"
              accept="image/*"
              onChange={imageUpload}
            />

          </label>


          {/* DESCRIPTION */}

          <div className="description-area">

            <label>
              <i className="fa-solid fa-comment-dots"></i>
              Description
            </label>

            <textarea
              placeholder="Write something about your post..."
              maxLength="500"
              onChange={textArea}

            ></textarea>

            <p className="description-hint">
              Share your thoughts with your community ✨
            </p>

          </div>


          {/* ACTION BUTTONS */}

          <div className="post-buttons">

            <button type="button" className="cancel-post">
              <i className="fa-solid fa-xmark"></i>
              Cancel
            </button>

            <button type="button" className="publish-post" onClick={submitPost}>
              <i className="fa-solid fa-paper-plane"></i>
              Publish Post
            </button>

          </div>

        </div>

      </div>

    </div>
  )
}

export default Post