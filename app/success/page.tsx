import Link from "next/link";

export default function SuccessPage() {
  return (
    <div className="min-h-screen bg-[#2b0905] flex items-center justify-center px-4">
      <div className="bg-white rounded-3xl shadow-2xl max-w-xl w-full p-4 text-center ">

      
        <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto">
          <span className="text-5xl text-green-600">✓</span>
        </div>

       
        <h1 className="text-3xl font-bold text-[#2b0905] mt-4">
          Registration Successful!
        </h1>

        
        <p className="text-gray-600 mt-4 text-sm">
          Thank you for registering for our Tarot Webinar.
          <br />
          We have received your details successfully.
        </p>

        
        <div className="bg-[#f8f4ef] rounded-xl p-4 mt-4 text-left">
          <p className="text-sm text-gray-700">
            📧 Webinar details will be shared on your registered email.
          </p>

          <p className="text-sm text-gray-700 mt-4">
            📱 You may also receive updates on your registered mobile number.
          </p>
        </div>

        
        <Link href="/">
          <button className="mt-8 w-full text-md bg-[#2b0905] text-white py-3 rounded-xl font-semibold hover:bg-[#4a130c] transition">
            Back to Home
          </button>
        </Link>
      </div>
    </div>
  );
}