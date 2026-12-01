import React, { useEffect } from 'react'
import { data, useNavigate } from 'react-router-dom'
import { supabase } from '../SupabaseClient'
import "./Dashboard.css"

const Dashboard = () => {

const nav = useNavigate()

const createPost = ()=>{
    console.log("click")
    nav("/post")
}
 useEffect(()=>{

    async function getpost(params) {
          const{data : {user}} = await supabase.auth.getUser()
          console.log(user.id)
        const { data, error } = await supabase
  .from('Users-data')
  .select('*')
  .eq('user_id', user.id);
   console.log(data)
    console.log(error)

    const { data: posts } = await supabase
  .from('Receipe')
  .select('*')
  .eq('users-id', user.id);
 console.log(posts)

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
          <div className="user-post">
            <img
              src="https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=600"
              alt="Nature"
            />

            <div className="post-details">
              <p>Beautiful moments 🌸</p>

              <div>
                <span>❤️ 120</span>
                <span>💬 24</span>
              </div>
            </div>
          </div>

          {/* Sample Post 2 */}
          <div className="user-post">
            <img
              src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=600"
              alt="Nature view"
            />

            <div className="post-details">
              <p>Life is beautiful ✨</p>

              <div>
                <span>❤️ 85</span>
                <span>💬 12</span>
              </div>
            </div>
          </div>

          {/* Sample Post 3 */}
          <div className="user-post">
            <img
              src="https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=600"
              alt="Mountain"
            />

            <div className="post-details">
              <p>Peaceful places 💜</p>

              <div>
                <span>❤️ 200</span>
                <span>💬 45</span>
              </div>
            </div>
          </div>

        </div>
      </div>

    </div>
  )
}

export default Dashboard