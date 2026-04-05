import React from 'react';

const Footer = () => {
  return (
    <footer className="border-t-2 border-crayon-border py-8 text-center bg-crayon-yellow bg-opacity-20 mt-12">
      <div className="max-w-7xl mx-auto px-6 text-xl font-bold text-crayon-dark flex flex-col items-center gap-2">
        <p>Made with ❤️ and 🖍️</p>
        <p>&copy; {new Date().getFullYear()} LuminStore. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
