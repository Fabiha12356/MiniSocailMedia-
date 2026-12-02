import React, { useEffect,useState } from 'react'
import { data, useNavigate } from 'react-router-dom'
import { supabase } from '../SupabaseClient'
import "./Dashboard.css"

const Dashboard = () => {

    let [post,setPost] = useState([])
const nav = useNavigate()

const createPost = ()=>{
    console.log("click")
    nav("/post")
}
 useEffect(()=>{

    async function getpost(params) {
          const{data : {user}} = await supabase.auth.getUser()
          console.log(user.id)
        const { data :signdata, error } = await supabase
  .from('Users-data')
  .select('*')
  .eq('user_id', user.id);
   console.log(signdata)
    console.log(error)

    const { data  } = await supabase
  .from('Receipe')
  .select('*')
  .eq('users-id', user.id);

setPost(data || [] )
    }
   getpost()


 })

  return (
 <div className="dashboard">

      {/* Profile Section */}

      <div className="profile-section">

        <div className="profile-cover">
          <i className="fa-solid fa-camera"></i>
        </div>

        <div className="profile-info">

          <div className="profile-img">
            <i className="fa-solid fa-user"></i>
          </div>

          <h2>Fabiha Sohail</h2>
          <p className="username">@fabiha</p>

          <p className="bio">
            Creating memories and sharing moments ✨
          </p>

          <button className="edit-btn">
            <i className="fa-solid fa-pen"></i>
            Edit Profile
          </button>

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
  )
}

export default Dashboard