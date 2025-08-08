import axios from 'axios';
import React from 'react';
import { useLoaderData, useParams } from 'react-router';
import Swal from 'sweetalert2';

const ViewApplications = () => {
    const {job_id} = useParams()
    const applications = useLoaderData()
    const handleStatus = (e, app_id) => {
        console.log(e.target.value, app_id)

        axios.patch(`https://career-code-server-self.vercel.app/applications/${app_id}`, {status: e.target.value})
        .then(res => {
            if(res.data.modifiedCount){
                Swal.fire({
  position: "top-end",
  icon: "success",
  title: "Your work has been saved",
  showConfirmButton: false,
  timer: 1500
});
            }
        })
        .catch(error => console.log(error))
    }
    return (
        <div>
            <h1>{applications.length} Applications for:{job_id}</h1>
            <div className="overflow-x-auto">
  <table className="table">
    {/* head */}
    <thead>
      <tr>
        <th></th>
        <th>Name</th>
        <th>Job</th>
        <th>Favorite Color</th>
      </tr>
    </thead>
    <tbody>
      {/* row 1 */}
      {
        applications.map((application, index) => <tr key={application._id}>
        <th>{index + 1}</th>
        <td>{application.applicant}</td>
        <td>Quality Control Specialist</td>
        <td>
            <select onChange={e => handleStatus(e, application._id)} defaultValue="Pick a color" className="select">
  <option disabled={application.status}>Pick a color</option>
  <option>Interview</option>
  <option>Hired</option>
  <option>Rejected</option>
</select>
        </td>
      </tr>)
      }
    </tbody>
  </table>
</div>
        </div>
    );
};

export default ViewApplications;