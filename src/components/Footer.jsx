import React from "react";

function Footer() {
  return (
    <footer className="bg-slate-800 border-t border-slate-600">
      <div className="container mx-auto px-4 py-6">
        <div className="border-t border-slate-600 mb-4"></div>

        <div className="text-center text-slate-400 text-xs">
          © {new Date().getFullYear()} Bridge. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

export default Footer;