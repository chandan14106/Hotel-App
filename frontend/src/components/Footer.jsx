function Footer() {
  return (
    <footer className="bg-gray-800 text-gray-300 py-6 mt-12">
      <div className="max-w-5xl mx-auto px-6 text-center text-sm">
        <p>© {new Date().getFullYear()} Hotel App. All rights reserved.</p>
        <p className="mt-1 text-gray-400">
          Built with MERN Stack — React, Node.js, Express, MongoDB
        </p>
      </div>
    </footer>
  );
}

export default Footer;