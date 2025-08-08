import React from 'react';
import { Link, useParams } from 'react-router';
import useAuth from '../../hooks/useAuth';
import axios from 'axios';
import Swal from 'sweetalert2';

const JobApply = () => {
    const {id: jobId} = useParams()
    const {user} = useAuth()


    const handleApply = e => {
        e.preventDefault()
        const form = e.target
        const linkin = form.linkin.value
        const github = form.github.value
        const resume = form.resume.value

        const application = {
            jobId,
            applicant: user.email,
            linkin,
            github,
            resume
        }

        axios.post("https://career-code-server-self.vercel.app/applications", application)
        .then(res => {
            console.log(res.data)
            if(res.data.insertedId) {
                Swal.fire({
                position: "top-end",
                icon: "success",
                title: "Your work has been saved",
                showConfirmButton: false,
                timer: 1500
                });
            }
        })
        .catch(error => {
            console.log(error)
        })
    }
    return (
        <div>
            <h3 className='text-4xl'>Apply Job<Link to={`/jobs/${jobId}`}> Details</Link></h3>
            <form onSubmit={handleApply}>
                <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4">
  <label className="label">Linkin</label>
  <input name='linkin' type="url" className="input" placeholder="My awesome page" />

  <label className="label">Github</label>
  <input name='github' type="url" className="input" placeholder="my-awesome-page" />

  <label className="label">Author</label>
  <input name='resume' type="url" className="input" placeholder="Name" />

  <input type="submit" className='btn' value="Apply" />
</fieldset>
            </form>
        </div>
    );
};

export default JobApply;