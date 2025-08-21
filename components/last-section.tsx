import React from 'react';
import { Facebook, Twitter, Instagram, Linkedin, Send, TreePine } from 'lucide-react';

function LastSection() {
  return (
    <div className="h-auto bg-gray-50">
      {/* Main content area - just for spacing */}
      
      
      {/* Footer Component */}
      <footer className="bg-gradient-to-r from-blue-400 via-blue-500 to-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-8 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            
            {/* Logo and Description */}
            <div className="lg:col-span-1">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-white/10 rounded-lg flex items-center justify-center mr-3">
                  <TreePine className="w-6 h-6 text-white" />
                </div>
              </div>
              <p className="text-sm leading-relaxed text-white/90">
                5 star services & accommodations for mothers of new babies, women in need of recovery, or busy mothers in need of a getaway.
              </p>
            </div>
            
            {/* Quick Links */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
              <ul className="space-y-2">
                <li><a href="#" className="text-white/90 hover:text-white transition-colors text-sm">Home</a></li>
                <li><a href="#" className="text-white/90 hover:text-white transition-colors text-sm">About Us</a></li>
                <li><a href="#" className="text-white/90 hover:text-white transition-colors text-sm">Accommodations</a></li>
                <li><a href="#" className="text-white/90 hover:text-white transition-colors text-sm">Gallery</a></li>
                <li><a href="#" className="text-white/90 hover:text-white transition-colors text-sm">Contact Us</a></li>
              </ul>
            </div>
            
            {/* Contact Us */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
              <div className="space-y-2 text-sm">
                <p className="text-white/90">La Isha Women's Center</p>
                <p className="text-white/90">444 Hope Chapel</p>
                <p className="text-white/90">Road,Lakewood, NJ 08701</p>
                <p className="text-white/90 mt-3">Phone: 732.414.3388</p>
                <p className="text-white/90">E-mail: info@abc.com</p>
              </div>
            </div>
            
            {/* Request More Details */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Request more details</h3>
              <div className="mb-4">
                <div className="relative">
                  <input
                    type="email"
                    placeholder="Email.."
                    className="w-full px-4 py-2 rounded-lg bg-white text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white/50"
                  />
                  <button className="absolute right-2 top-1/2 transform -translate-y-1/2">
                    <Send className="w-5 h-5 text-blue-500" />
                  </button>
                </div>
              </div>
              
              {/* Social Media Icons */}
              <div className="flex space-x-3">
                <a href="#" className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-white/20 transition-colors">
                  <Facebook className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-white/20 transition-colors">
                  <Twitter className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-white/20 transition-colors">
                  <Instagram className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-white/20 transition-colors">
                  <Linkedin className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
          
          {/* Copyright */}
          <div className="border-t border-white/20 mt-8 pt-6 text-center">
            <p className="text-sm text-white/80">© 2023 All Rights Reserved Design by ABC</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default LastSection;