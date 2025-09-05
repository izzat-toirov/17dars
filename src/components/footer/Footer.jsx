import React from "react";

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-gray-300 py-6 mt-12">
      <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between">
        <div className="text-center md:text-left mb-4 md:mb-0">
          <h2 className="text-lg font-semibold text-white">My Website</h2>
          <p className="text-sm">Sizning ishonchli hamkoringiz 🚀</p>
        </div>
        <div className="flex space-x-6">
          <a href="#" className="hover:text-white">
            📧 Email
          </a>
          <a href="#" className="hover:text-white">
            📞 Contact
          </a>
          <a href="#" className="hover:text-white">
            🔗 Links
          </a>
        </div>
      </div>

    </footer>
  );
};

export default Footer;
