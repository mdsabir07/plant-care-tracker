import React from 'react';
import Lottie from 'lottie-react';
// import animationData from '../assets/groovyWalk.json';
// import animationData from '../assets/groovyWalk.json';
import animationData from 'https://assets2.lottiefiles.com/packages/lf20_hbv8bq0n.json'; 

const LottieAnim = () => {
    return (
        <div className="mt-8 flex justify-center">
            <Lottie animationData={animationData} loop={true} autoplay={true} height={400} width={400} />
        </div>

    );
};

export default LottieAnim;