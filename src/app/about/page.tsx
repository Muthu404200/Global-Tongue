import type { Metadata } from "next";
import { Section } from "@/components/ui/Section";
import { BookOpen, Target, Heart, Award } from "lucide-react";
import Image from "next/image";

export const metadata: Metadata = {
  title: "About Us | Global Tongue Kolathur Chennai",
  description: "Learn more about Global Tongue, the top-rated English training institute in Kolathur, Chennai, dedicated to empowering students with world-class language skills.",
};

export default function AboutPage() {
  return (
    <>
      {/* Header Section */}
      <section className="bg-slate-50 pt-20 pb-16 md:pt-28 md:pb-24 overflow-hidden relative">
        <div className="absolute inset-0 bg-[radial-gradient(#21A8BD_1px,transparent_1px)] [background-size:16px_16px] opacity-10" />
        <div className="container relative mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-3xl">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900 mb-6">
            About <span className="text-primary">Global Tongue</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-600 text-balance">
            Your trusted partner in language mastery, dedicated to creating confident English speakers in Kolathur, Chennai.
          </p>
        </div>
      </section>

      {/* Our Story Section */}
      <Section className="bg-white">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className="order-2 lg:order-1 flex flex-col gap-6">
            <div className="inline-flex items-center gap-2 text-primary font-semibold tracking-wide uppercase text-sm">
              <span className="w-8 h-[2px] bg-primary"></span>
              Our Story
            </div>
            <h2 className="text-3xl font-bold text-slate-900">
              A Legacy of Excellence in Learning
            </h2>
            <div className="text-slate-600 space-y-4 text-lg leading-relaxed">
              <p>
                Founded with a passion for language education, <strong className="text-slate-800">Global Tongue</strong> was established in Kolathur, Chennai to bridge the gap between academic knowledge and practical communication skills.
              </p>
              <p>
                We recognized that many individuals struggle not with the rules of English, but with the confidence to use it in real-world situations. Our journey began with a simple mission: to provide an immersive, supportive environment where learners of all ages can practice, make mistakes, and grow.
              </p>
              <p>
                Today, as one of the best English institutes in the region, we take pride in our hundreds of alumni who have successfully cleared IELTS exams, aced job interviews, and transformed their personal and professional lives through fluent communication.
              </p>
            </div>
          </div>
          <div className="order-1 lg:order-2">
            <div className="aspect-square md:aspect-video lg:aspect-square bg-slate-100 rounded-3xl overflow-hidden relative border shadow-sm flex items-center justify-center">
               <div className="absolute inset-0 bg-secondary/5" />
               {/* <BookOpen className="h-32 w-32 text-slate-300 relative z-10" /> */}
               <img src="/assets/image3.png" className="" alt="logo" />
            </div>
          </div>
        </div>
      </Section>

      {/* Mission & Vision */}
      <Section className="bg-slate-50">
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-white p-8 md:p-12 rounded-3xl border shadow-sm">
             <div className="rounded-2xl bg-primary/10 w-16 h-16 flex items-center justify-center mb-6">
                <Target className="h-8 w-8 text-primary" />
             </div>
             <h3 className="text-2xl font-bold text-slate-900 mb-4">Our Mission</h3>
             <p className="text-slate-600 text-lg leading-relaxed">
               To empower individuals in Kolathur and surrounding areas with top-tier English communication skills, fostering self-belief and opening doors to global opportunities through innovative and practical teaching methods.
             </p>
          </div>
          <div className="bg-white p-8 md:p-12 rounded-3xl border shadow-sm">
             <div className="rounded-2xl bg-secondary/10 w-16 h-16 flex items-center justify-center mb-6">
                <Heart className="h-8 w-8 text-secondary" />
             </div>
             <h3 className="text-2xl font-bold text-slate-900 mb-4">Our Vision</h3>
             <p className="text-slate-600 text-lg leading-relaxed">
               To become the most universally recognized and trusted English language training institute in Chennai, creating a community where every individual communicates without hesitation.
             </p>
          </div>
        </div>
      </Section>

      {/* Core Values */}
       <Section className="bg-white">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">
            Our Core Values
          </h2>
          <p className="text-lg text-slate-600">
            The principles that guide our teaching and shape our institute's culture.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
           {[
             { title: "Excellence", desc: "Commitment to the highest standards of education.", icon: Award },
             { title: "Empowerment", desc: "Building confidence through practical learning.", icon: Target },
             { title: "Integrity", desc: "Honest feedback and transparent processes.", icon: Heart },
             { title: "Innovation", desc: "Adopting modern techniques for better results.", icon: BookOpen }
           ].map((val, i) => (
              <div key={i} className="text-center flex flex-col items-center p-6">
                 <div className="w-16 h-16 rounded-full bg-slate-50 border flex items-center justify-center mb-6 transition-transform hover:scale-110">
                    <val.icon className="h-7 w-7 text-primary" />
                 </div>
                 <h4 className="font-bold text-lg text-slate-900 mb-2">{val.title}</h4>
                 <p className="text-slate-600">{val.desc}</p>
              </div>
           ))}
        </div>
      </Section>
    </>
  );
}
