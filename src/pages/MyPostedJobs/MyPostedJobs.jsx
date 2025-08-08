import React, { Suspense } from 'react';
import useAuth from '../../hooks/useAuth';
import JobLists from './JobLists';
import useJobApi from '../../api/useJobApi';

const MyPostedJobs = () => {
    const {user} = useAuth()
    const {jobsCreatedByPromise} = useJobApi()
    return (
        <div>
            <h1>My Posted Jobs</h1>
            <Suspense>
                <JobLists jobsCreatedByPromise={jobsCreatedByPromise(user.email, user.accessToken)}></JobLists>
            </Suspense>
        </div>
    );
};

export default MyPostedJobs;