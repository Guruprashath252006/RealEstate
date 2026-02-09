import React from 'react';
import { SignIn } from '@clerk/clerk-react';

const SignInPage = () => {
    return (
        <div className="flex justify-center items-center h-[calc(100vh-80px)] bg-background">
            <SignIn path="/login" routing="path" signUpUrl="/register" />
        </div>
    );
};

export default SignInPage;
