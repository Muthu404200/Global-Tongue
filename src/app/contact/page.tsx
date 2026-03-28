import type { Metadata } from "next";
import { Section } from "@/components/ui/Section";
import { Mail, MapPin, Phone, Send, CheckCircle2 } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact Us | Global Tongue Spoken English Kolathur",
  description: "Get in touch with Global Tongue, the best English institute in Kolathur, Chennai. Call us, drop an email, or visit our center for course inquiries.",
};

export default function ContactPage() {
  return (
    <>
      <section className="bg-slate-50 pt-20 pb-16 md:pt-28 md:pb-24 relative">
        <div className="absolute inset-0 bg-primary/5 bg-[radial-gradient(#2E4C9A_1px,transparent_1px)] [background-size:24px_24px] opacity-20" />
        <div className="container relative mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-3xl">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900 mb-6 mt-4">
            Get in Touch
          </h1>
          <p className="text-lg md:text-xl text-slate-600 text-balance">
            Have questions about our English courses? Our team in Kolathur is ready to help you choose the right path to fluency.
          </p>
        </div>
      </section>

      <Section className="bg-white">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Contact Information */}
          <div className="flex flex-col gap-10">
            <div>
              <h2 className="text-3xl font-bold text-slate-900 mb-4">Contact Information</h2>
              <p className="text-slate-600 mb-8 text-lg">
                Reach out to us via phone, email, or visit our institute directly. We are open from Monday to Saturday, 9:00 AM to 8:00 PM.
              </p>
              
              <div className="space-y-6">
                {[
                  { icon: MapPin, title: "Our Location", details: "123, Learning Street, Kolathur, Chennai, Tamil Nadu - 600099" },
                  { icon: Phone, title: "Phone Number", details: "+91 98765 43210\n+91 91234 56789", isPre: true },
                  { icon: Mail, title: "Email Address", details: "info@globaltongue.in\nadmissions@globaltongue.in" }
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-4 p-6 rounded-2xl bg-slate-50 border border-slate-100 transition-shadow hover:shadow-md">
                    <div className="bg-primary/10 p-4 rounded-xl shrink-0">
                      <item.icon className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-slate-900 text-lg mb-2">{item.title}</h4>
                      {item.isPre ? (
                         <pre className="text-slate-600 font-sans whitespace-pre-wrap">{item.details}</pre>
                      ) : (
                         <p className="text-slate-600">{item.details}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="bg-secondary text-white p-8 rounded-3xl relative overflow-hidden">
               <div className="absolute -right-10 -bottom-10 opacity-10">
                  <CheckCircle2 className="w-64 h-64" />
               </div>
               <h3 className="text-2xl font-bold mb-4 relative z-10">Free Counseling Session!</h3>
               <p className="text-secondary-foreground/90 relative z-10 mb-6">
                 Unsure which course fits you best? Walk into our Kolathur center for a free evaluation and counseling session with our experts.
               </p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white p-8 md:p-10 rounded-3xl border shadow-xl shadow-slate-200/50">
            <h2 className="text-2xl font-bold text-slate-900 mb-6">Send us a Message</h2>
            <form className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="firstName" className="text-sm font-medium text-slate-700">First Name</label>
                  <input
                    type="text"
                    id="firstName"
                    className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20"
                    placeholder="John"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="lastName" className="text-sm font-medium text-slate-700">Last Name</label>
                  <input
                    type="text"
                    id="lastName"
                    className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20"
                    placeholder="Doe"
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-medium text-slate-700">Email Address</label>
                <input
                  type="email"
                  id="email"
                  className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20"
                  placeholder="john@example.com"
                />
              </div>
              
              <div className="space-y-2">
                <label htmlFor="course" className="text-sm font-medium text-slate-700">Interested Course</label>
                <select
                  id="course"
                  className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20 bg-white"
                >
                  <option value="">Select a Course</option>
                  <option value="spoken">Spoken English</option>
                  <option value="grammar">Grammar Masterclass</option>
                  <option value="ielts">IELTS Training</option>
                  <option value="other">Other Inquiry</option>
                </select>
              </div>

              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium text-slate-700">Message</label>
                <textarea
                  id="message"
                  rows={4}
                  className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20 resize-none"
                  placeholder="How can we help you?"
                ></textarea>
              </div>

              <button
                type="button" // Change to submit in actual prod with handler
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-8 py-4 text-base font-bold text-white transition-all hover:bg-primary/90 hover:scale-[1.02] shadow-lg shadow-primary/20"
              >
                Send Message
                <Send className="h-5 w-5" />
              </button>
            </form>
          </div>
        </div>
      </Section>

      {/* Map Section */}
      <section className="h-[400px] md:h-[500px] w-full bg-slate-200">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3886.082531627964!2d80.20786521528657!3d13.125725790754877!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a5264eb7c9bca43%3A0xc6bf8476d0ce782e!2sKolathur%2C%20Chennai%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1689100000000!5m2!1sen!2sin"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen={false}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Global Tongue Location Map"
          className="grayscale hover:grayscale-0 transition-all duration-700"
        ></iframe>
      </section>
    </>
  );
}
