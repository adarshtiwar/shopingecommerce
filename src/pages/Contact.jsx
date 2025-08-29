import { assets } from "../assets/assets";

const Contact = () => {
  return (
    <div className="max-w-7xl mx-auto p-6">
      {/* Contact Us Section */}
      <div className="flex flex-col md:flex-row items-center gap-6">
        {/* Left Side Image */}
        <div className="flex-1">
          <img
            src={assets.contact_img}
            alt="Contact Us"
            className="w-full rounded-lg shadow-md"
          />
        </div>
        
        {/* Right Side Form */}
        <div className="flex-1">
          <h2 className="text-2xl font-bold mb-6">
            CONTACT <span className="text-blue-500">US</span>
          </h2>
          <p className="text-gray-600 mb-4">
            We'd love to hear from you! Whether you have a question about our products,
            need assistance, or just want to share your feedback, feel free to reach out.
          </p>
          
          <form className="space-y-4">
            {/* Name Field */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Name
              </label>
              <input
                type="text"
                placeholder="Enter your name"
                className="w-full border rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            
            {/* Email Field */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Email
              </label>
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full border rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            
            {/* Subject Field */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Subject
              </label>
              <input
                type="text"
                placeholder="Enter the subject"
                className="w-full border rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            
            {/* Message Field */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Message
              </label>
              <textarea
                placeholder="Write your message"
                rows="4"
                className="w-full border rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            
            {/* Submit Button */}
            <button
              type="submit"
              className="bg-blue-500 text-white px-4 py-2 rounded-lg w-full hover:bg-blue-600 transition"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
      <div className="text-center">
        <h2 className="mt-8 text-xl font-bold mb-2">Subscribe now & get 20% off</h2>
        <p className="text-gray-600 mb-4">
          Lorem Ipsum is simply dummy text of the printing and typesetting industry.
        </p>
        <div className="mb-5 flex justify-center">
          <input
            type="email"
            placeholder="Enter your email"
            className="border p-2 rounded-l-lg w-72 focus:outline-none"
          />
          <button className="bg-black text-white px-4 py-2 rounded-r-lg">
            SUBSCRIBE
          </button>
        </div>
      </div>
    </div>
  );
};

export default Contact;
