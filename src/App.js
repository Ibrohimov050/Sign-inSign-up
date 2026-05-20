import React, { useState } from 'react';
import './App.css';
import { useEffect, useRef } from "react";
import * as THREE from "three";
import {findAllByDisplayValue} from "@testing-library/dom";

function App() {
  // const [username, setUsername] = useState('');
  // const [password, setPassword] = useState('');
  // const [showPassword, setShowPassword] = useState(false);
  //
  // // Foydalanuvchi roli: null, 'admin' yoki 'user'
  // const [userRole, setUserRole] = useState(null);
  // const [error, setError] = useState('');
  //
  // const handleLogin = (e) => {
  //   e.preventDefault();
  //
  //   if (username === 'admin' && password === '123') {
  //     setUserRole('admin');
  //     setError('');
  //   } else if (username === 'user' && password === '123') {
  //     setUserRole('user');
  //     setError('');
  //   } else {
  //     setError('Login yoki parol xato!');
  //     setUserRole(null);
  //   }
  // };
  //
  // const handleLogout = () => {
  //   setUserRole(null);
  //   setUsername('');
  //   setPassword('');
  // };
  //
  // // 1. ADMIN UCHUN OYNA
  // if (userRole === 'admin') {
  //   return (
  //       <div className="container">
  //         <div className="welcome-card admin-border">
  //           <div className="badge">Admin Panel</div>
  //           <h1>Xush kelibsiz, Admin!</h1>
  //           <p>Sizda barcha tizim boshqaruviga ruxsat bor.</p>
  //           <button className="logout-btn" onClick={handleLogout}>Chiqish</button>
  //         </div>
  //       </div>
  //   );
  // }
  //
  // // 2. USER UCHUN OYNA
  // if (userRole === 'user') {
  //   return (
  //       <div className="container">
  //         <div className="welcome-card user-border">
  //           <div className="badge user-badge">User Profile</div>
  //           <h1>Xush kelibsiz, Foydalanuvchi!</h1>
  //           <p>Siz o'z shaxsiy ma'lumotlaringizni ko'rishingiz mumkin.</p>
  //           <button className="logout-btn" onClick={handleLogout}>Chiqish</button>
  //         </div>
  //       </div>
  //   );
  // }
  //
  // // 3. LOGIN FORMASI
  // return (
  //     <div className="container">
  //       <div className="login-card">
  //         <h2>Login</h2>
  //         {error && <div className="error-message">{error}</div>}
  //
  //         <form onSubmit={handleLogin}>
  //           <div className="input-group">
  //             <label>Username</label>
  //             <input
  //                 type="text"
  //                 value={username}
  //                 onChange={(e) => setUsername(e.target.value)}
  //                 placeholder="login"
  //                 required
  //             />
  //           </div>
  //
  //           <div className="input-group">
  //             <label>Password</label>
  //             <div className="input-wrapper">
  //               <input
  //                   type={showPassword ? "text" : "password"}
  //                   value={password}
  //                   onChange={(e) => setPassword(e.target.value)}
  //                   placeholder="paroll"
  //                   required
  //               />
  //
  //             </div>
  //           </div>
  //
  //           <button type="submit" className="login-btn">Kirish</button>
  //         </form>
  //
  //       </div>
  //     </div>
  // );

    const [isActive, setIsActive] = useState(false);
return (
    <div>

<div className= {`container ${isActive?"active":""}`}>
    <div className="form-container sign-up">
        <form>
            <h1>Create Account</h1>
            <div className="social-icons">
                <a href="https://google.com" target="_blank" rel="noreferrer" className="icon">
                    <i  className="fa-brands fa-google-plus-g"></i>
                </a>
                <a href="https://facebook.com" target="_blank" rel="noreferrer" className="icon">
                    <i className="fa-brands fa-facebook-f"></i>
                </a>
                <a href="https://Github.com" target="_blank" rel="noreferrer" className="icon">
                    <i className="fa-brands fa-github"></i>
                </a>
                <a href="https://Linkedin.com" target="_blank" rel="noreferrer" className="icon">
                    <i className="fa-brands fa-linkedin-in"></i>
                </a>
            </div>
            <span>or use your email for registration</span>
            <input type="text" placeholder="Name" />
            <input type="email" placeholder="Email"/>
            <input type="password" placeholder="Password" />
            <button>Sign Up</button>
        </form>
    </div>
    <div className="form-container sign-in">
        <form>
            <h1>Sign In</h1>
            <div className="social-icons">
                <a href="https://google.com" target="_blank" rel="noreferrer" className="icon">
                    <i  className="fa-brands fa-google-plus-g"></i>
                </a>
                <a href="https://facebook.com" target="_blank" rel="noreferrer" className="icon">
                    <i className="fa-brands fa-facebook-f"></i>
                </a>
                <a href="https://Github.com" target="_blank" rel="noreferrer" className="icon">
                    <i className="fa-brands fa-github"></i>
                </a>
                <a href="https://Linkedin.com" target="_blank" rel="noreferrer" className="icon">
                    <i className="fa-brands fa-linkedin-in"></i>
                </a>
            </div>
            <span>or use your email password</span>
            <input type="email" placeholder="Email"/>
            <input type="password" placeholder="Password" />
            <a href="#">Forget your password?</a>
            <button>Sign In</button>
        </form>
    </div>

<div className="toggle-container">
    <div className="toggle">
        <div className="toggle-panel toggle-left">
            <h1>Welcome Back!</h1>
            <p>Enter your personal details to use all of site features</p>
            <button className="hidden" id="login" onClick={()=>setIsActive(false)}>Sign In</button>
        </div>
        <div className="toggle-panel toggle-right">
            <h1>Hello, Friend!</h1>
            <p>Register with your personal details to use all of site features</p>
            <button className="hidden" id="register" onClick={()=>setIsActive(true)}>Sign Up</button>
        </div>
    </div>
</div>
</div>
    </div>
);
}

export default App;