import React from "react";

const Form = () => {
  return (
    <div className="flex items-center justify-center bg-gray-100">
      <div className="bg-white px-10.75 py-15.25  rounded-xl  w-full max-w-md">
        <h2 className="text-2xl font-semibold text-center mb-6">
          Get a free quote now
        </h2>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Name</label>
            <input
              type="text"
              placeholder="Enter your name"
              className="w-full border rounded-lg px-4 py-2 outline-none focus:ring-2"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Email</label>
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full border rounded-lg px-4 py-2 outline-none focus:ring-2 "
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Phone</label>
            <input
              type="text"
              placeholder="Enter your phone number"
              className="w-full border rounded-lg px-4 py-2 outline-none focus:ring-2 "
            />
          </div>

          <button className="w-full bg-[#6A4DF4] text-white py-3 rounded-lg font-medium hover:bg-[#2b03f7] transition">
            Get Pricing Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default Form;
