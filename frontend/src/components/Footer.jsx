import React from 'react';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-blue-900 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* About */}
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <img 
                src="https://customer-assets.emergentagent.com/job_sathish-plumbing/artifacts/xjgy9d2v_ChatGPT%20Image%20May%2031%2C%202026%2C%2012_37_03%20PM.png" 
                alt="Arokya Plumbing" 
                className="h-12 w-12 object-contain bg-white rounded-full p-1"
              />
              <div>
                <h3 className="font-bold text-lg">AROKYA PLUMBING</h3>
                <p className="text-sm text-blue-200">Contractor</p>
              </div>
            </div>
            <p className="text-blue-100 text-sm">
              Professional plumbing services with 23 years of experience. Trusted by 3000+ customers across Coimbatore.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-blue-100 hover:text-white transition-colors text-sm">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-blue-100 hover:text-white transition-colors text-sm">
                  About
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-blue-100 hover:text-white transition-colors text-sm">
                  Services
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="text-blue-100 hover:text-white transition-colors text-sm">
                  Gallery
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-bold text-lg mb-4">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-start space-x-2 text-sm">
                <Phone className="h-4 w-4 mt-1 flex-shrink-0" />
                <div>
                  <a href="tel:8678910130" className="text-blue-100 hover:text-white transition-colors">
                    8678910130
                  </a>
                  <br />
                  <a href="tel:9003689400" className="text-blue-100 hover:text-white transition-colors">
                    9003689400
                  </a>
                </div>
              </li>
              <li className="flex items-start space-x-2 text-sm">
                <Mail className="h-4 w-4 mt-1 flex-shrink-0" />
                <a href="mailto:sathiss353@gmail.com" className="text-blue-100 hover:text-white transition-colors">
                  sathiss353@gmail.com
                </a>
              </li>
              <li className="flex items-start space-x-2 text-sm">
                <MapPin className="h-4 w-4 mt-1 flex-shrink-0" />
                <span className="text-blue-100">Podanur, Coimbatore, Tamil Nadu</span>
              </li>
            </ul>
          </div>

          {/* Service Hours */}
          <div>
            <h4 className="font-bold text-lg mb-4">Service Hours</h4>
            <div className="flex items-start space-x-2 text-sm mb-4">
              <Clock className="h-4 w-4 mt-1 flex-shrink-0" />
              <div>
                <p className="text-blue-100 font-semibold">24/7 Available</p>
                <p className="text-blue-200 text-xs">Emergency services available</p>
              </div>
            </div>
            <div className="bg-blue-800 p-3 rounded-lg">
              <p className="text-sm font-semibold mb-1">Owner</p>
              <p className="text-blue-100 text-sm">SATHISH AMALRAJ</p>
            </div>
          </div>
        </div>

        <div className="border-t border-blue-800 mt-8 pt-6 text-center">
          <p className="text-blue-200 text-sm">
            © {new Date().getFullYear()} Arokya Plumbing Contractor. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;