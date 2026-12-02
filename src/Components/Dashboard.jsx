import React, { useEffect,useState } from 'react'
import { data, useNavigate } from 'react-router-dom'
import { supabase } from '../SupabaseClient'
import "./Dashboard.css"
import { useProfile } from '../ProfileContext'


const Dashboard = () => {
  const {profilePic,updateProfilePic} = useProfile()
    let [post,setPost] = useState([])
    let [username,setUsername] = useState([])
    let [useremail,setUseremail] = useState([])
    let [profile , setProfile] = useState(null)
const nav = useNavigate()

const createPost = ()=>{
    console.log("click")
    nav("/post")
}
 useEffect(()=>{

    async function getpost(params) {
          const{data : {user}} = await supabase.auth.getUser()
          setUseremail(user)

//Username Get:-
        const { data :signdata, error } = await supabase
  .from('Users-data')
  .select('*')
  .eq('user_id', user.id)
   .single();
    setUsername(signdata)


//Posts Get :-
    const { data  } = await supabase
  .from('Receipe')
  .select('*')
  .eq('users-id', user.id);
setPost(data || [] )
} 
    getpost()


 })


 const editProfile = (e)=>{
   let file = e.target.files[0]
   console.log(file)

  console.log("Dashboard file:", file);

  if (!file) return;
   updateProfilePic(URL.createObjectURL(file))
 }

  return (


post && post.length > 0 ? <>
 <div className="dashboard">

      {/* Profile Section */}

<div className="profile-section" >

        <div className="profile-cover">
          <i className="fa-solid fa-camera"></i>
        </div>

        <div className="profile-info">
          <div className="profile-img">
            <img src={profilePic} alt="img" />
          </div>

          <h1>{username?.name}</h1>
          <h4 className="username">{useremail?.user_metadata?.email}</h4>

        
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
            <p><i className="fa-solid fa-heart"></i> Likes received</p>
            <h3>1.2K</h3>
          </div>

        </div>
      </div>


      {/* Posts Section */}

      <div className="posts-section">

        <div className="posts-heading">
          <div>
            <h1>My Posts</h1>
            <p>Share your moments with the world.</p>
          </div>

          <button className="create-btn" onClick={createPost}>
            <i className="fa-solid fa-plus"></i>
            Create Post
          </button>
        </div>

        <div className="posts-grid">

          {/* Sample Post 1 */}
         

          {post.map((item) => {
  const { data } = supabase
    .storage
    .from('images')
    .getPublicUrl(item.image_path);

  return (
    <div className="user-post" key={item.id}>
            <img
              src={data.publicUrl}
              alt="Nature"
            />

            <div className="post-details">
              <p>{item.description}🌸</p>

              <div>
                <span>❤️ 120</span>
                <span>💬 24</span>
              </div>
            </div>
          </div>
  );
})}

          

        </div>
      </div>

    </div>
</> : <>

     {/* Profile Section */}

 <div className="dashboard">
    <div className="profile-section" >

        <div className="profile-cover">
          <i className="fa-solid fa-camera"></i>
        </div>

        <div className="profile-info">

          <div className="profile-img">
             <img src={profilePic} alt="img" />
          </div>

          <h1>{username?.name}</h1>
          <h4 className="username">{useremail?.user_metadata?.email}</h4>

          <p className="bio">
            Creating memories and sharing moments ✨
          </p>


          <label htmlFor="profile-picture" className='edit-btn'>
             <i className="fa-solid fa-pen"></i>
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
            <p><i className="fa-solid fa-heart"></i> Likes received</p>
            <h3>1.2K</h3>
          </div>

        </div>
      </div>
      {/* Post Section */}
       <div className="posts-section">

       <div className="posts-heading">
          <div>
            <h1>My Posts</h1>
            <p>Share your moments with the world.</p>
          </div>

          <button className="create-btn" onClick={createPost}>
            <i className="fa-solid fa-plus"></i>
            Create Post
          </button>
        </div>

        <div className="posts-grid">
            <h1 style={{
                textAlign : "center"
            }}>No Posts Yet !</h1>
            </div>        
       </div>
 </div>
</>
  )
}

export default Dashboard