import React from 'react';
import useAuth from '../../hooks/useAuth';
import axios from 'axios';
import Swal from 'sweetalert2';

const AddJobs = () => {

    const {user} = useAuth()

    const handleAddJob = e => {
        e.preventDefault()
        const form = e.target
        const formData = new FormData(form)
        const data = Object.fromEntries(formData.entries())

        const {min, max, currency, ...newJob} = data
        newJob.salaryRange = {min ,max, currency}

        const reqString = newJob.req
        const reqDirty = reqString.split(',')
        const reqClean = reqDirty.map(req => req.trim())
        newJob.req = reqClean

        newJob.res = newJob.res.split(',').map(res => res.trim())

        newJob.status= "active"
        console.log(newJob)

        axios.post("https://career-code-server-self.vercel.app/jobs", newJob)
        .then(res => {
          if(res.data.insertedId){
            Swal.fire({
  position: "top-end",
  icon: "success",
  title: "Your work has been saved!",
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
        <div className='my-5'>
            <h2 className='text-4xl text-center'>Add Job</h2>
            <form onSubmit={handleAddJob}> 
                <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4">
  <legend className="fieldset-legend">Basic details</legend>

  <label className="label">Title</label>
  <input name='title' type="text" className="input" placeholder="My awesome page" />

  <label className="label">Company</label>
  <input name='company' type="text" className="input" placeholder="my-awesome-page" />

  <label className="label">Location</label>
  <input name='location' type="text" className="input" placeholder="Name" />

  
  <label className="label">Company Logo</label>
  <input name='company_logo' type="text" className="input" placeholder="my-awesome-page" />
                </fieldset>

            {/* job type */}
                <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4">
  <legend className="fieldset-legend">Job Type</legend>
        <div className="filter">
  <input className="btn filter-reset" type="radio" name="jobType" value="All" aria-label="All"/>
  <input className="btn" type="radio" name="jobType" value="On-Site" aria-label="On-Site"/>
  <input className="btn" type="radio" name="jobType" value="Remote" aria-label="Remote"/>
  <input className="btn" type="radio" name="jobType" value="Hybrid" aria-label="Hybrid"/>
</div>
            </fieldset>

            {/* category */}
                <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4">
  <legend className="fieldset-legend">Job Category</legend>
        <select name='category' defaultValue="Job Category" className="select">
  <option disabled={true}>Job Category</option>
  <option>Engineering</option>
  <option>Marketing</option>
  <option>UI Designer</option>
</select>
  
                </fieldset>

            {/* Application Deadline */}
                <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4">
  <legend className="fieldset-legend">Application Deadline</legend>
        <input name='deadline' type="date" className="input" />
  
                </fieldset>


             {/* Salary Range */}
                <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4">
  <legend className="fieldset-legend">Salary Range</legend>

  <div className='grid grid-cols-1 lg:grid-cols-3 gap-4'>
    
    <div>
      <label className="label">Minimum Salary</label>
      <input name='min' type="text" className="input" placeholder="My awesome page" />
    </div>

    <div>
      <label className="label">Maximum Salary</label>
      <input name='max' type="text" className="input" placeholder="my-awesome-page" />
    </div>

  <div>
    <label className="label">Currency</label>
        <select name='currency' defaultValue="Job Category" className="select">
        <option disabled={true}>Currency</option>
        <option>Select</option>
        <option>BDT</option>
        <option>USD</option>
        <option>KWD</option>
        </select>
  </div>

  </div>
</fieldset>

           {/* des */}
                <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4">
  <legend className="fieldset-legend">Job Description </legend>
<textarea name='des' className="textarea" placeholder="Bio"></textarea>
  
                </fieldset>

            {/* req */}
                <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4">
  <legend className="fieldset-legend">Job Requirement</legend>
<textarea name='req' className="textarea" placeholder="Bio"></textarea>
  
                </fieldset>
            {/* res */}
                <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4">
  <legend className="fieldset-legend">Job Responsivilities</legend>
<textarea name='res' className="textarea" placeholder="Bio"></textarea>
  
                </fieldset>
               

               {/* HR info */}
<fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4">
  <legend className="fieldset-legend">HR Related Info</legend>

  <label className="label">HR Name</label>
  <input name='hr' type="text" className="input" placeholder="My awesome page" />

  <label className="label">HR Email</label>
  <input name='hr_email' defaultValue={user.email} type="email" className="input" placeholder="my-awesome-page" />

  <input type="submit" className='btn' value=" Add Job" />
                </fieldset>
            </form>
        </div>
    );
};

export default AddJobs;