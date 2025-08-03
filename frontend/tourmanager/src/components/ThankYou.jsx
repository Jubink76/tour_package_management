import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle } from 'lucide-react';

const ThankYou = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const timeout = setTimeout(() => {
      navigate('/');
    }, 3000); // Redirect after 3 seconds

    return () => clearTimeout(timeout); // cleanup
  }, [navigate]);

  return (
    <div className="h-screen flex items-center justify-center bg-gradient-to-br from-green-100 via-white to-blue-100">
      <div className="text-center bg-white p-10 rounded-2xl shadow-xl animate-fade-in max-w-md w-full border border-green-200">
        <CheckCircle className="mx-auto text-green-600" size={64} />
        <h1 className="text-4xl font-extrabold text-green-600 mt-4 mb-2">Thank You!</h1>
        <p className="text-gray-700 text-lg font-medium">We’ve received your enquiry.</p>
        <p className="text-gray-500 text-sm mt-2">Redirecting to home in 3 seconds...</p>
      </div>
    </div>
  );
};

export default ThankYou;
