import React, { Suspense } from 'react';
import Baaner from './Baaner';
import HotJobs from './HotJobs';

const Home = () => {

  const jobsPromise = fetch('https://career-code-server-self.vercel.app/jobs').then(res => res.json())
    return (
        <div>
        <Baaner></Baaner>
        <Suspense fallback={'Loading'}>
          <HotJobs jobsPromise={jobsPromise}></HotJobs>
        </Suspense> 
        </div>
    );
};

export default Home;