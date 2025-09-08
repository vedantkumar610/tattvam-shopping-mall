import React, { useState } from "react";

function Enquiry() {
  const [isOpen, setIsOpen] = useState(false);
  const [form, setForm] = useState({
    name: "",
    mobile: "",
    email: "",
    captcha: "",
    enteredCaptcha: "",
  });

  // Generate a random 4-digit captcha (for simplicity)
  React.useEffect(() => {
    setForm((prev) => ({
      ...prev,
      captcha: Math.floor(1000 + Math.random() * 9000).toString(),
    }));
  }, [isOpen]);

  // Handle input changes
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Handle submit
  const handleSubmit = (e) => {
    e.preventDefault();
    if (form.captcha === form.enteredCaptcha) {
      alert("Query submitted!");
      setIsOpen(false);
    } else {
      alert("Invalid captcha.");
    }
  };

  // Regenerate captcha
  const refreshCaptcha = () => {
    setForm((prev) => ({
      ...prev,
      captcha: Math.floor(1000 + Math.random() * 9000).toString(),
      enteredCaptcha: "",
    }));
  };

  return (
    <>
      {/* Fixed Vertical Enquiry Button (side) */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed right-0 top-1/3 z-50 flex items-center px-4 py-2 bg-gradient-to-br from-[#A8D65B] to-[#6BBF4F] text-white rounded-l-lg shadow-lg hover:bg-green-700 focus:outline-none"
        style={{ writingMode: "vertical-rl", textOrientation: "mixed" }}
      >
        <span className="flex items-center gap-2">
          ENQUIRY
          <svg
            className="w-5 h-5 ml-2"
            fill="none"
            stroke="white"
            viewBox="0 0 24 24"
          >
            <circle cx="12" cy="12" r="10" stroke="white" strokeWidth="2" />
            <line x1="9" y1="9" x2="15" y2="15" stroke="white" strokeWidth="2" />
            <line x1="15" y1="9" x2="9" y2="15" stroke="white" strokeWidth="2" />
          </svg>
        </span>
      </button>


      {/* Modal */}
      {isOpen && (
        <>
          {/* Overlay with click-to-close */}
          <div
            className="fixed inset-0 z-40"
            onClick={() => setIsOpen(false)}
          />
          <div className="fixed top-1/2 right-6 z-50 transform -translate-y-1/2">
            <div className="relative w-[320px] sm:w-[360px] p-0 rounded-lg shadow-xl bg-gradient-to-br from-[#A8D65B] to-[#6BBF4F]">
              {/* Close Button */}
              <button
                onClick={() => setIsOpen(false)}
                className="absolute right-3 top-3 bg-red-600 text-white rounded-full w-7 h-7 flex items-center justify-center text-lg font-bold z-10 shadow-sm"
              >
                &times;
              </button>
              <div className="p-6 pt-8">
                <h2 className="font-bold text-center text-lg text-white mb-1 drop-shadow">
                  DROP AN ENQUIRY
                </h2>
                <p className="text-center text-sm mb-3 text-white opacity-80">
                  To Schedule A Site Visit
                </p>
                <form onSubmit={handleSubmit} className="space-y-3">
                  <input
                    type="text"
                    name="name"
                    className="w-full border border-white px-3 py-2 rounded focus:outline-none focus:ring"
                    placeholder="Full Name"
                    value={form.name}
                    onChange={handleChange}
                    required
                  />
                  <input
                    type="tel"
                    name="mobile"
                    className="w-full border border-white px-3 py-2 rounded focus:outline-none focus:ring"
                    placeholder="10 Digit Mobile No"
                    value={form.mobile}
                    pattern="[0-9]{10}"
                    onChange={handleChange}
                    required
                  />
                  <input
                    type="email"
                    name="email"
                    className="w-full border border-white px-3 py-2 rounded focus:outline-none focus:ring"
                    placeholder="Email Id"
                    value={form.email}
                    onChange={handleChange}
                    required
                  />
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      name="enteredCaptcha"
                      className="flex-1 border border-white px-3 py-2 rounded focus:outline-none focus:ring"
                      placeholder="Enter Captcha"
                      value={form.enteredCaptcha}
                      onChange={handleChange}
                      required
                    />
                    <span className="px-2 py-2 bg-white rounded font-bold text-green-700">
                      {form.captcha}
                    </span>
                    <button
                      type="button"
                      onClick={refreshCaptcha}
                      className="text-blue-800"
                    >
                      &#x21bb;
                    </button>
                  </div>
                  <button
                    type="submit"
                    className="w-full mt-2 bg-black text-white py-2 rounded font-semibold"
                  >
                    SUBMIT
                  </button>
                </form>
              </div>
            </div>
          </div>
        </>
      )}

    </>
  );
}

export default Enquiry;
