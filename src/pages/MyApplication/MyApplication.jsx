import React, { Suspense } from 'react';
import ApplicatonsStat from './ApplicatonsStat';
import ApplicationsList from './ApplicationsList';
import useAuth from '../../hooks/useAuth';
import useApplicationApi from '../../api/useApplicationApi';


const MyApplication = () => {

    const {user} = useAuth()
    const {myApplicationsPromise} = useApplicationApi()
    console.log("token firebase token", user.accessToken)
    return (
        <div>
            <ApplicatonsStat></ApplicatonsStat>
            <Suspense fallback={"loading"}>
                <ApplicationsList myApplicationsPromise={myApplicationsPromise(user.email, user.accessToken)}>
                </ApplicationsList>
            </Suspense>
        </div>
    );
};

export default MyApplication;