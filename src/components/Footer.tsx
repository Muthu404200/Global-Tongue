import Link from "next/link";
import {  MapPin, Phone, Mail, Facebook, Twitter, Instagram, Linkedin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-secondary text-white pt-16 pb-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Brand Info */}
          <div className="flex flex-col gap-4">
            <Link href="/" className="flex items-center gap-2">
              
              <div className="rounded-full bg-white/10 p-1">
  <img 
    src="/assets/logo.png" 
    className="h-[52px] w-[52px] object-contain scale-110" 
    alt="logo" 
  />
</div>
              <span className="text-2xl font-bold">Global Tongue</span>
            </Link>
            <p className="text-slate-300 text-sm leading-relaxed max-w-sm">
              We provide the best Spoken English classes in Kolathur, Chennai. Enhance your communication skills through our expert-led grammar, IELTS, and spoken English courses.
            </p>
            <div className="flex gap-4 mt-2">
              <Link href="#" className="text-slate-300 hover:text-primary transition-colors">
                <Facebook className="h-5 w-5" />
              </Link>
              <Link href="#" className="text-slate-300 hover:text-primary transition-colors">
                <Twitter className="h-5 w-5" />
              </Link>
              <Link href="#" className="text-slate-300 hover:text-primary transition-colors">
                <Instagram className="h-5 w-5" />
              </Link>
              <Link href="#" className="text-slate-300 hover:text-primary transition-colors">
                <Linkedin className="h-5 w-5" />
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col gap-4">
            <h3 className="text-lg font-semibold border-b border-white/20 pb-2 inline-block w-fit">Quick Links</h3>
            <ul className="flex flex-col gap-3">
              <li>
                <Link href="/" className="text-slate-300 hover:text-primary transition-colors text-sm">Home</Link>
              </li>
              <li>
                <Link href="/about" className="text-slate-300 hover:text-primary transition-colors text-sm">About Us</Link>
              </li>
              <li>
                <Link href="/courses" className="text-slate-300 hover:text-primary transition-colors text-sm">Our Courses</Link>
              </li>
              <li>
                <Link href="/contact" className="text-slate-300 hover:text-primary transition-colors text-sm">Contact Us</Link>
              </li>
            </ul>
          </div>

          {/* Courses */}
          <div className="flex flex-col gap-4">
            <h3 className="text-lg font-semibold border-b border-white/20 pb-2 inline-block w-fit">Our Courses</h3>
            <ul className="flex flex-col gap-3">
              <li>
                <Link href="/courses#spoken-english" className="text-slate-300 hover:text-primary transition-colors text-sm">Spoken English</Link>
              </li>
              <li>
                <Link href="/courses#grammar" className="text-slate-300 hover:text-primary transition-colors text-sm">Grammar Classes</Link>
              </li>
              <li>
                <Link href="/courses#corporate" className="text-slate-300 hover:text-primary transition-colors text-sm">Corporate Training</Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="flex flex-col gap-4">
            <h3 className="text-lg font-semibold border-b border-white/20 pb-2 inline-block w-fit">Contact Info</h3>
            <ul className="flex flex-col gap-4">
              <li className="flex items-start gap-3 text-sm text-slate-300">
                <MapPin className="h-5 w-5 text-primary shrink-0" />
                <span>1st, Lakshmi Amman Koil St, floor, Kolathur,<br/>Chennai - 600099.</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-slate-300">
                <Phone className="h-5 w-5 text-primary shrink-0" />
                <span>+91 70106 36360</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-slate-300">
                <Mail className="h-5 w-5 text-primary shrink-0" />
                <span>globaltongue.english@gmail.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 mt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-slate-400">
            &copy; {new Date().getFullYear()} Global Tongue Institute. All rights reserved.
          </p>
          <div className="flex gap-4 text-sm text-slate-400">
            <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
