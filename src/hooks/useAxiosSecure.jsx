import React from 'react';
import useAuth from './useAuth';
import axios from 'axios';

const axiosIntance = axios.create({
    baseURL: 'https://career-code-server-self.vercel.app'
})

const useAxiosSecure = () => {
  const { user, signOutUser } = useAuth()

  axiosIntance.interceptors.request.use(config => {
    if (user?.accessToken) {
      config.headers.Authorization = `Bearer ${user.accessToken}`
    }
    return config
  })

  axiosIntance.interceptors.request.use(response => {
    return response
  }), error => {
    if(error.status === 401){
        signOutUser()
        .then(() => {
            console.log("signout")
        })
        .catch(error => {
            console.log(error)
        })
    }
    return Promise.reject(error)
  };
  
    return axiosIntance
};

export default useAxiosSecure;