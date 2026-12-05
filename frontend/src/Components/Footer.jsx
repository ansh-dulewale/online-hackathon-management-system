
import React from "react";

function Footer() {
  return (
    <footer className="bg-base-100 border-t border-base-300 mt-10">

      <div className="footer sm:footer-horizontal max-w-7xl mx-auto px-6 py-10 text-base-content">

        {/* Hackofy Branding */}
        <aside className="max-w-xs">
          <h2 className="text-2xl font-bold text-primary">
            Hackofy
          </h2>

          <p className="text-base-content/70 mt-2 leading-relaxed">
            Discover exciting hackathons, showcase your skills,
            collaborate with talented people and turn your ideas
            into reality.
          </p>
        </aside>

        {/* Services */}
        <nav>
          <h6 className="footer-title text-base-content">
            Explore
          </h6>

          <a className="link link-hover">
            Hackathons
          </a>

          <a className="link link-hover">
            Dashboard
          </a>

          <a className="link link-hover">
            Leaderboard
          </a>

          <a className="link link-hover">
            Results
          </a>
        </nav>

        {/* Company */}
        <nav>
          <h6 className="footer-title text-base-content">
            Company
          </h6>

          <a className="link link-hover">
            About Us
          </a>

          <a className="link link-hover">
            Contact
          </a>

          <a className="link link-hover">
            Careers
          </a>

          <a className="link link-hover">
            Press Kit
          </a>
        </nav>

        {/* Legal */}
        <nav>
          <h6 className="footer-title text-base-content">
            Legal
          </h6>

          <a className="link link-hover">
            Terms of Use
          </a>

          <a className="link link-hover">
            Privacy Policy
          </a>

          <a className="link link-hover">
            Cookie Policy
          </a>
        </nav>

      </div>

      {/* Copyright */}
      <div className="border-t border-base-300">
        <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col sm:flex-row justify-between items-center gap-2">

          <p className="text-sm text-base-content/60">
            © 2026 Hackofy. All rights reserved.
          </p>

          <p className="text-sm text-base-content/60">
            Built for innovators and creators.
          </p>

        </div>
      </div>

    </footer>
  );
}

export default Footer;
