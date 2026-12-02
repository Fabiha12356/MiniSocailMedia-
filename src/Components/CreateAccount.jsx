import React from 'react'
import "./CreateAccount.css"
import { useNavigate , useLocation } from 'react-router-dom'
import { supabase } from '../SupabaseClient'



const CreateAccount = () => {
 const nav = useNavigate()

const loginBtn = ()=>{
    console.log("okk")
   nav("/login",{
     state : {condition : true}
   })
}
const SignupBtn = ()=>{
    console.log("okk")
   nav("/",{
     state : {condition : false}
   })
}
const location = useLocation()
const {condition} = location.state || { condition : false}


// FORMS:-

const signupForm = async(e)=>{
  e.preventDefault()
  let userData = new FormData(e.target)
  let userInfo = Object.fromEntries(userData)
  console.log(userInfo)
  e.target.reset()

  if(Object.values(userInfo).some(input => !input.trim())){
    return;
  }


//AUTH:-

const { data, error:AuthError } = await supabase.auth.signUp({
  "email": userInfo.email,
  "password": userInfo.password,
})
if(data){
      Swal.fire({
  title: "SignUp!",
  icon: "success",
  draggable: true
});
console.log(data.user.id)
}else{
  console.log(error);
       Swal.fire({
  icon: "error",
  title: "Oops...",
  text: "Try Again",
         });
}

// insert:-
const { error } = await supabase
  .from('Users-data')
  .insert({ 
    "name" : userInfo.username,
    "user_id" : data.user.id
  })
  if(error){
    console.log(error)
         Swal.fire({
  icon: "error",
  title: "Oops...",
  text: "Try Again",
         });
  }else{
    console.log("done!")
    console.log(data.user.id)
    nav("/dashboard")
  }


}


const loginForm = async(e)=>{
  e.preventDefault()
  let userData = new FormData(e.target)
  let userInfo = Object.fromEntries(userData)
  console.log(userInfo)
  e.target.reset()

   if(Object.values(userInfo).some(input => !input.trim())){
    return;
  }

//insert:-
const { data, error } = await supabase.auth.signInWithPassword({
   "email": userInfo.email,
  "password": userInfo.password,
})
if(data){
  console.log(data)
      Swal.fire({
  title: "loGIn!",
  icon: "success",
  draggable: true
});
nav("./dashboard")
}else{
  console.log(error)
       Swal.fire({
  icon: "error",
  title: "Oops...",
  text: "Try Again",
         });
}

}



  return (
     (condition === false) ? <>
      <div className="auth-container">

      {/* Left Side */}
      <div className="auth-left">
        <div className="brand">
          <i className="fa-solid fa-comments"></i>
          <h2>Connectly</h2>
        </div>

        <div className="left-content">
          <h1>
            Share Your World
            <br />
            with <span>Friends</span>
          </h1>

          <p>
            Connect, like, and discover amazing
            moments together.
          </p>

          <div className="features">
            <div>
              <i className="fa-solid fa-users"></i>
              <p>Build Your Network</p>
            </div>

            <div>
              <i className="fa-solid fa-bolt"></i>
              <p>Share Moments</p>
            </div>

            <div>
              <i className="fa-solid fa-heart"></i>
              <p>Stay Connected</p>
            </div>
          </div>
        </div>

        <div className="social-card">
          <div className="post-user">
            <i className="fa-solid fa-circle-user"></i>
            <div>
              <h4>Dream Big ✨</h4>
              <small>2h ago · Public</small>
            </div>
          </div>

          <p>Good vibes only 💜</p>

          <div className="post-image">
            <img
              src="https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=700"
              alt="Beautiful city"
            />
          </div>

          <div className="post-actions">
            <span>❤️ 2.4K</span>
            <span>💬 320</span>
            <span>↗ 120</span>
          </div>
        </div>
      </div>

      {/* Right Side */}
      <div className="auth-right">

        <div className="form-heading">
          <h1>Create Account</h1>
          <p>Join our community today!</p>
        </div>

        <form className="auth-form" onSubmit={signupForm}>

          <input
            type="text"
            placeholder="Full Name"
            name='username'
          />

          <input
            type="email"
            placeholder="Email Address"
            name='email'
          />

          <input
            type="password"
            placeholder="Password"
            name='password'
          />


          <button type="submit" className="signup-btn">
            <i className="fa-solid fa-user-plus"></i>
            Sign Up
          </button>

        </form>

        <div className="or">
          <span></span>
          or
          <span></span>
        </div>

        <button className="google-btn" type="button" onClick={loginBtn}>
          <i className="fa-brands fa-google"></i>
           Already have an account?  LoGIN!
        </button>
      </div>
    </div>
     </> : <>
      <div className="auth-container">

      {/* Left Side */}
      <div className="auth-left">
        <div className="brand">
          <i className="fa-solid fa-comments"></i>
          <h2>Connectly</h2>
        </div>

        <div className="left-content">
          <h1>
            Share Your World
            <br />
            with <span>Friends</span>
          </h1>

          <p>
            Connect, like, and discover amazing
            moments together.
          </p>

          <div className="features">
            <div>
              <i className="fa-solid fa-users"></i>
              <p>Build Your Network</p>
            </div>

            <div>
              <i className="fa-solid fa-bolt"></i>
              <p>Share Moments</p>
            </div>

            <div>
              <i className="fa-solid fa-heart"></i>
              <p>Stay Connected</p>
            </div>
          </div>
        </div>

        <div className="social-card">
          <div className="post-user">
            <i className="fa-solid fa-circle-user"></i>
            <div>
              <h4>Dream Big ✨</h4>
              <small>2h ago · Public</small>
            </div>
          </div>

          <p>Good vibes only 💜</p>

          <div className="post-image">
            <img
              src="https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=700"
              alt="Beautiful city"
            />
          </div>

          <div className="post-actions">
            <span>❤️ 2.4K</span>
            <span>💬 320</span>
            <span>↗ 120</span>
          </div>
        </div>
      </div>

      {/* Right Side */}
      <div className="auth-right">

        <div className="form-heading">
          <h1>Create Account</h1>
          <p>Join our community today!</p>
        </div>

        <form className="auth-form" onSubmit={loginForm}>


          <input
            type="email"
            placeholder="Email Address"
            name='email'
          />

          <input
            type="password"
            placeholder="Password"
            name='password'
          />


          <button type="submit" className="signup-btn">
            <i className="fa-solid fa-user-plus"></i>
            LoGIN
          </button>

        </form>

        <div className="or">
          <span></span>
          or
          <span></span>
        </div>

        <button className="google-btn" type="button" onClick={SignupBtn} >
          <i className="fa-brands fa-google"></i>
           Create an Account?  SignUp!
        </button>
      </div>
    </div>
     </>
  )
}

export default CreateAccount