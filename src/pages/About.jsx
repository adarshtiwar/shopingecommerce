import { assets } from "../assets/assets";

const About = () => {
  return (
    <div className="max-w-7xl mx-auto p-6">
      {/* About Us Section */}
      <div className="flex flex-col md:flex-row items-center gap-6">
        {/* Image */}
        <div className="flex-1">
          <img
            src={assets.about_img}
            alt="About Us"
            className="w-full rounded-lg shadow-md"
          />
        </div>
        {/* Text Content */}
        <div className="flex-1">
          <h2 className="text-2xl font-bold mb-4">
            ABOUT <span className="text-blue-500">US</span>
          </h2>
          <p className="text-gray-600 mb-4">
            Forever was born out of a passion for innovation and a desire to revolutionize
            the way people shop online. Our journey began with a simple idea: to provide a
            platform where customers can easily discover, explore, and purchase a wide range
            of products from the comfort of their homes.
          </p>
          <p className="text-gray-600 mb-4">
            Since our inception, we’ve worked tirelessly to curate a diverse selection of
            high-quality products that cater to every taste and preference. From fashion and
            beauty to electronics and home essentials, we offer an extensive collection
            sourced from trusted brands and suppliers.
          </p>
          <h3 className="text-xl font-bold mt-6">Our Mission</h3>
          <p className="text-gray-600 mt-2">
            Our mission at Forever is to empower customers with choice, convenience, and
            confidence. We’re dedicated to providing a seamless shopping experience that
            exceeds expectations, from browsing and ordering to delivery and beyond.
          </p>
        </div>
      </div>

      {/* Divider */}
      <hr className="my-8 border-gray-300" />

      {/* Why Choose Us Section */}
      <div>
        <h2 className="text-2xl font-bold mb-6">
          WHY <span className="text-blue-500">CHOOSE US</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-4 border rounded-lg shadow-sm">
            <h3 className="text-lg font-bold mb-2">Quality Assurance:</h3>
            <p className="text-gray-600">
              We meticulously select and vet each product to ensure it meets our stringent
              quality standards.
            </p>
          </div>
          <div className="p-4 border rounded-lg shadow-sm">
            <h3 className="text-lg font-bold mb-2">Convenience:</h3>
            <p className="text-gray-600">
              With our user-friendly interface and hassle-free ordering process, shopping has
              never been easier.
            </p>
          </div>
          <div className="p-4 border rounded-lg shadow-sm">
            <h3 className="text-lg font-bold mb-2">Exceptional Customer Service:</h3>
            <p className="text-gray-600">
              Our team of dedicated professionals is here to assist you, ensuring your
              satisfaction is our top priority.
            </p>
          </div>
        </div>
      </div>

      {/* Divider */}
      <hr className="my-8 border-gray-300" />

      {/* Subscribe Section */}
      <div className="mt-8 text-center">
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

export default About;
