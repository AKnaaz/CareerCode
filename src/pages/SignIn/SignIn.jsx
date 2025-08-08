import React, { use } from 'react';
import { AuthContext } from '../../context/AuthContext/AuthContext';
import registerLottie from "../../assets/looties/Register.json"
import Lottie from 'lottie-react';
import SocialLogin from '../Shared/SocialLogin';
import { useLocation, useNavigate } from 'react-router';

const SignIn = () => {

    const {signInUser} = use(AuthContext);
    const location = useLocation()
    const navigate = useNavigate()
    const from = location.state?.from?.pathname || "/";

    
        const handleSignIn = (e) => {
            e.preventDefault();
            const form = e.target;
            const email = form.email.value;
            const password = form.password.value;
    
            signInUser(email, password)
            .then(result => {
                console.log(result)
                navigate(from, { replace: true });

            })
            .catch(error => {
                console.log(error)
            })
            }

    return (
        <div className="hero bg-base-200 min-h-screen">
  <div className="hero-content flex-col lg:flex-row-reverse">
    <div className="text-center lg:text-left">
      <Lottie style={{width: "200px"}} animationData={registerLottie} loop={true}></Lottie>
    </div>
    <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
      <div className="card-body">
        <form onSubmit={handleSignIn}>
            <fieldset className="fieldset">
            <h1 className="text-5xl font-bold">Sign in now!</h1>
          <label className="label">Email</label>
          <input name='email' type="email" className="input" placeholder="Email" />
          <label className="label">Password</label>
          <input name='password' type="password" className="input" placeholder="Password" />
          <button className="btn btn-neutral mt-4">Sign In</button>
        </fieldset>
        </form>
        <SocialLogin from={from}></SocialLogin>
      </div>
    </div>
  </div>
</div>
    );
};

export default SignIn;