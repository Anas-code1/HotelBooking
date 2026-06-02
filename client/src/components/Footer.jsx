import React from 'react'
import { assets } from '../assets/assets'

const Footer = () => {
  return (
    <div className='bg-[#F6F9FC] text-gray-500/80 pt-8 px-6 md:px-16 lg:px-24'>
        <div className="flex flex-col md:flex-row items-start justify-between gap-10 py-10 border-b border-gray-500/30 text-gray-500">
        <div>
            <img className="mb-4 h-8 md:h-9 invert opacity-80" src={assets.logo} alt="dummyLogoColored" />
            <p className="max-w-[410px] mt-6">Discover the world's most extraordinary places to stay, from boutique hotels to luxury villas and private islands.</p>
        </div>
        <div className="flex flex-wrap justify-between w-full md:w-[45%] gap-5">
            <div>
                <h3 className="font-semibold text-base text-gray-900 md:mb-5 mb-2">Quick Links</h3>
                <ul className="text-sm space-y-1">
                    <li><a href="#" className="hover:underline transition">Home</a></li>
                    <li><a href="#" className="hover:underline transition">Best Sellers</a></li>
                    <li><a href="#" className="hover:underline transition">Offers & Deals</a></li>
                    <li><a href="#" className="hover:underline transition">Contact Us</a></li>
                    <li><a href="#" className="hover:underline transition">FAQs</a></li>
                </ul>
            </div>
            <div>
                <h3 className="font-semibold text-base text-gray-900 md:mb-5 mb-2">Need Help?</h3>
                <ul className="text-sm space-y-1">
                    <li><a href="#" className="hover:underline transition">Delivery Information</a></li>
                    <li><a href="#" className="hover:underline transition">Return & Refund Policy</a></li>
                    <li><a href="#" className="hover:underline transition">Payment Methods</a></li>
                    <li><a href="#" className="hover:underline transition">Track your Order</a></li>
                    <li><a href="#" className="hover:underline transition">Contact Us</a></li>
                </ul>
            </div>
            <div>
                <h3 className="font-semibold text-base text-gray-900 md:mb-5 mb-2">Follow Us</h3>
                <ul className="text-sm space-y-1">
                    <li><a href="#" className="hover:underline transition">Instagram</a></li>
                    <li><a href="#" className="hover:underline transition">Twitter</a></li>
                    <li><a href="#" className="hover:underline transition">Facebook</a></li>
                    <li><a href="#" className="hover:underline transition">YouTube</a></li>
                </ul>
            </div>
        </div>
    </div>
    <p className="py-4 text-center text-sm md:text-base text-gray-500/80">
        Copyright {new Date().getFullYear()}© QuickStay All Right Reserved.
      </p>
    </div>
  )
}

export default Footer