import React from 'react';

// Fix: Changed component definition to use React.FC for better type inference with children.
const SocialIcon: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <a href="#" className="text-gray-400 hover:text-blue-500 transition-colors">
        {children}
    </a>
);

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-50 border-t border-gray-200">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8">
            <div className="col-span-2 lg:col-span-1">
                 <h2 className="text-lg font-bold text-gray-900">TRIMBAE</h2>
                 <p className="text-sm text-gray-500 mt-2">Change your hairstyle with the power of AI.</p>
            </div>
            <div>
                <h3 className="font-semibold text-gray-800">Product</h3>
                <ul className="space-y-2 mt-4 text-sm text-gray-500">
                    <li><a href="#" className="hover:text-blue-600">Features</a></li>
                    <li><a href="#" className="hover:text-blue-600">Pricing</a></li>
                    <li><a href="#" className="hover:text-blue-600">Updates</a></li>
                </ul>
            </div>
            <div>
                <h3 className="font-semibold text-gray-800">Company</h3>
                <ul className="space-y-2 mt-4 text-sm text-gray-500">
                    <li><a href="#" className="hover:text-blue-600">About Us</a></li>
                    <li><a href="#" className="hover:text-blue-600">Careers</a></li>
                    <li><a href="#" className="hover:text-blue-600">Contact</a></li>
                </ul>
            </div>
            <div>
                <h3 className="font-semibold text-gray-800">Resources</h3>
                <ul className="space-y-2 mt-4 text-sm text-gray-500">
                    <li><a href="#" className="hover:text-blue-600">Blog</a></li>
                    <li><a href="#" className="hover:text-blue-600">Support</a></li>
                    <li><a href="#" className="hover:text-blue-600">FAQ</a></li>
                </ul>
            </div>
             <div>
                <h3 className="font-semibold text-gray-800">Legal</h3>
                <ul className="space-y-2 mt-4 text-sm text-gray-500">
                    <li><a href="#" className="hover:text-blue-600">Privacy Policy</a></li>
                    <li><a href="#" className="hover:text-blue-600">Terms of Service</a></li>
                </ul>
            </div>
        </div>
        <div className="mt-12 pt-8 border-t border-gray-200 flex flex-col sm:flex-row justify-between items-center">
            <p className="text-sm text-gray-500">&copy; {new Date().getFullYear()} Trimbae. All rights reserved.</p>
            <div className="flex space-x-4 mt-4 sm:mt-0">
                <SocialIcon>
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.85s-.011 3.584-.069 4.85c-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07s-3.584-.012-4.85-.07c-3.252-.148-4.771-1.691-4.919-4.919-.058-1.265-.069-1.645-.069-4.85s.011-3.584.069-4.85c.149-3.225 1.664-4.771 4.919-4.919 1.266-.057 1.644-.069 4.85-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948s.014 3.667.072 4.947c.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072s3.667-.014 4.947-.072c4.358-.2 6.78-2.618 6.98-6.98.059-1.281.073-1.689.073-4.948s-.014-3.667-.072-4.947c-.2-4.358-2.618-6.78-6.98-6.98-1.281-.058-1.689-.072-4.948-.072zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.162 6.162 6.162 6.162-2.759 6.162-6.162-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4s1.791-4 4-4 4 1.79 4 4-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44 1.441-.645 1.441-1.44-.645-1.44-1.441-1.44z"/></svg>
                </SocialIcon>
                 <SocialIcon>
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616v.064c0 2.295 1.613 4.212 3.766 4.646-.66.18-1.36.216-2.06.077.621 1.944 2.428 3.322 4.569 3.358-1.853 1.458-4.144 2.216-6.592 1.855 2.129 1.368 4.66 2.158 7.364 2.158 8.821 0 13.638-7.312 13.44-13.784.947-.684 1.76-1.542 2.408-2.5z"/></svg>
                </SocialIcon>
                 <SocialIcon>
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
                </SocialIcon>
            </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;