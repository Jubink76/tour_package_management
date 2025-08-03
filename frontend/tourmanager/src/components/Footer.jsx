const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 text-sm py-6 px-4 md:px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
        {/* Left */}
        <div>
          <h3 className="text-base font-semibold text-white mb-2">Travel With Us</h3>
          <p className="text-gray-400 leading-snug">
            Explore the world with our curated tour packages. Adventure begins here.
          </p>
        </div>

        {/* Middle */}
        <div>
          <h3 className="text-base font-semibold text-white mb-2">Quick Links</h3>
          <ul className="space-y-1">
            <li><a href="/" className="hover:text-yellow-400 transition">Home</a></li>
            <li><a href="/packages" className="hover:text-yellow-400 transition">Packages</a></li>
            <li><a href="/contact" className="hover:text-yellow-400 transition">Contact</a></li>
          </ul>
        </div>

        {/* Right */}
        <div>
          <h3 className="text-base font-semibold text-white mb-2">Contact</h3>
          <p>Email: info@travelapp.com</p>
          <p>Phone: +91-9876543210</p>
          <div className="flex space-x-3 mt-2">
            <a href="#" className="hover:text-blue-500 transition">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                {/* Facebook */}
                <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z" />
              </svg>
            </a>
            <a href="#" className="hover:text-sky-400 transition">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                {/* Twitter */}
                <path d="M22.46 6c-.77.35-1.6.58-2.46.69a4.3 4.3 0 001.88-2.38 8.6 8.6 0 01-2.72 1.04 4.28 4.28 0 00-7.29 3.9 12.14 12.14 0 01-8.82-4.47 4.28 4.28 0 001.33 5.71 4.25 4.25 0 01-1.94-.54v.05a4.28 4.28 0 003.44 4.19 4.27 4.27 0 01-1.93.07 4.28 4.28 0 004 2.97 8.58 8.58 0 01-6.33 1.78 12.12 12.12 0 006.58 1.93c7.9 0 12.22-6.54 12.22-12.22 0-.19 0-.37-.01-.55.84-.61 1.57-1.37 2.14-2.24l-.01-.01z" />
              </svg>
            </a>
          </div>
        </div>
      </div>

      <div className="mt-6 text-center text-xs text-gray-500 border-t border-gray-700 pt-4">
        &copy; {new Date().getFullYear()} Travel App. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
