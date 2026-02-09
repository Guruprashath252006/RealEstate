import React from 'react';
import { SignUp } from '@clerk/clerk-react';

const SignUpPage = () => {
    return (
        <div className="flex justify-center items-center h-[calc(100vh-80px)] bg-background">
            <SignUp path="/register" routing="path" signInUrl="/login" />
        </div>
    );
};

export default SignUpPage;
