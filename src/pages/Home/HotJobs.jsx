import React, { useEffect, useState } from 'react';
import JobCard from '../Shared/JobCard';

const HotJobs = ({ jobsPromise }) => {
     // const jobs = use(jobsPromise)
    const [jobs, setJobs] = useState([]);
   
    useEffect(() => {
        jobsPromise.then(setJobs);
    }, [jobsPromise]);

    return (
        <div className='my-5'>
            <h1 className='text-4xl text-center my-5'>Hot Jobs of the Day</h1>
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4'>
                {
                    jobs.map(job => <JobCard key={job._id} job={job}></JobCard>)
                }
            </div>
        </div>
    )
    
};

export default HotJobs;
