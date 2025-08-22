function AboutUsPage() {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
            <div className="bg-white rounded-lg shadow-lg p-8 w-full max-w-xl text-center">
                <h1 className="text-3xl font-bold mb-4 text-purple-700">About Us</h1>
                <p className="text-lg text-gray-700 mb-6">
                    Welcome to our Summer Class App!<br />
                    We are dedicated to providing engaging quizzes and learning resources for students and professionals. Our platform is designed to help you test your knowledge, track your progress, and have fun while learning.
                </p>
                <div className="flex flex-col gap-2 text-left">
                    <h2 className="text-xl font-semibold text-purple-600 mb-2">Features:</h2>
                    <ul className="list-disc list-inside text-gray-700">
                        <li>Attempt quizzes</li>
                        <li>Track your scores and progress</li>
                        <li>Admin tools for managing question sets</li>
                        <li>Modern, responsive design</li>
                    </ul>
                </div>
       
            </div>
        </div>
    );
}
export default AboutUsPage;