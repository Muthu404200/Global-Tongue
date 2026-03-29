"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, BookOpen, Clock, CheckCircle, GraduationCap, MapPin, Star, Quote } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-slate-50 pt-24 pb-16 md:pt-32 md:pb-24 lg:pt-40 lg:pb-32">
        <div className="absolute inset-0 bg-primary/5 bg-[radial-gradient(#21A8BD_1px,transparent_1px)] [background-size:16px_16px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_70%,transparent_100%)]"></div>
        <div className="container relative mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 rounded-full bg-secondary/10 px-4 py-2 text-sm font-medium text-secondary mb-8"
            >
              <MapPin className="h-4 w-4" />
              <span>Located in Kolathur, Chennai</span>
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl md:text-5xl lg:text-7xl font-extrabold tracking-tight text-slate-900 mb-6 text-balance"
            >
              Best Spoken English Classes in <span className="text-primary relative inline-block">Kolathur
                <span className="absolute -bottom-2 left-0 right-0 h-2 bg-primary/20 rounded-full -z-10 w-full transform -rotate-1"></span>
              </span>
            </motion.h1>
            
            <motion.p 
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.6, delay: 0.2 }}
  className="text-lg md:text-xl text-slate-600 mb-10 max-w-2xl text-balance"
>
  Learn English confidently with Global Tongue. We help students and professionals master communication skills through expert training with a special focus on{" "}
<span className="text-[#21a8bd] font-semibold tracking-wide inline-block [text-shadow:0_0_6px_rgba(33,168,189,0.6),0_0_12px_rgba(33,168,189,0.4)]">
  Individual Coaching
</span> .
</motion.p>
             
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
            >
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-8 py-4 text-base font-semibold text-white transition-all hover:bg-primary/90 hover:scale-105 shadow-xl shadow-primary/20"
              >
                Enroll Now
                <ArrowRight className="h-5 w-5" />
              </Link>
              <Link
                href="/courses"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-8 py-4 text-base font-semibold text-slate-700 transition-all hover:bg-slate-50 border shadow-sm hover:shadow-md"
              >
                Explore Courses
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <Section className="bg-white">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <div className="relative rounded-3xl overflow-hidden aspect-square md:aspect-video lg:aspect-square bg-slate-100 border shadow-sm">
              <div className="absolute inset-0 bg-primary/20 mix-blend-multiply z-10" />
              {/* Using a solid color placeholder for now. Replace with actual image later */}
              <div className="absolute inset-0 flex items-center justify-center bg-slate-200">
                {/* <BookOpen className="h-32 w-32 text-slate-400" /> */}
                <Image src="/assets/image2.png" alt="Students studying at Global Tongue" fill className="object-cover" sizes="(max-width: 768px) 100vw, 50vw" priority />
              </div>
              
              <div className="absolute -bottom-6 -right-6 md:bottom-10 md:right-10 bg-white p-6 rounded-2xl shadow-xl z-20 hidden sm:block">
                <div className="flex items-center gap-4">
                  <div className="rounded-full bg-primary/10 p-4">
                    <Star className="h-8 w-8 text-primary fill-primary" />
                  </div>
                  <div>
                    <h4 className="font-bold text-xl text-slate-900">5.0/5</h4>
                    <p className="text-sm text-slate-500 font-medium">Student Ratings</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="flex flex-col gap-6"
          >
            <div className="inline-flex items-center gap-2 text-primary font-semibold tracking-wide uppercase text-sm">
              <span className="w-8 h-[2px] bg-primary"></span>
              About Global Tongue
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 leading-tight">
              Transforming Lives Through Better Communication
            </h2>
            <p className="text-lg text-slate-600 leading-relaxed">
              Global Tongue is the premier English coaching institute in Kolathur, Chennai. 
              We believe that language should never be a barrier to your success. Our expert 
              trainers use proven methodologies to help you speak fluent English with confidence.
            </p>
            <ul className="grid sm:grid-cols-2 gap-4 mt-4">
              {[
                "Experienced faculty",
                "Interactive sessions",
                "Personalized attention",
                "Mock interviews"
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-secondary flex-shrink-0" />
                  <span className="text-slate-700 font-medium">{item}</span>
                </li>
              ))}
            </ul>
            <div className="pt-4">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 font-semibold text-primary hover:text-secondary transition-colors"
              >
                Read more about us
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </motion.div>
        </div>
      </Section>

      {/* Courses Section */}
      <Section className="bg-slate-50">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 text-primary font-semibold tracking-wide uppercase text-sm mb-4">
            <span className="w-8 h-[2px] bg-primary"></span>
            Our Programs
            <span className="w-8 h-[2px] bg-primary"></span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
            Comprehensive English Courses
          </h2>
          <p className="text-lg text-slate-600">
            Choose the right program to achieve your personal and professional goals. We offer tailored courses for all proficiency levels.
          </p>
        </div>

        <div className="grid md:grid-cols-1 lg:grid-cols-2 gap-8">
          {[
            {
              title: "Spoken English",
              icon: BookOpen,
              desc: "Overcome hesitation and speak fluent English confidently. Ideal for students, professionals, and homemakers.",
              features: ["Daily speaking practice", "Vocabulary building", "Group discussions"]
            },
            {
              title: "Grammar Masterclass",
              icon: CheckCircle,
              desc: "Build a strong foundation in English grammar. Clear your concepts and write error-free emails and essays.",
              features: ["Tense clarity", "Sentence formation", "Writing skills"]
            }
          ].map((course, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <Card className="h-full flex flex-col group border-primary/10 hover:border-primary/30">
                <CardHeader>
                  <div className="rounded-xl w-14 h-14 bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                    <course.icon className="h-7 w-7 text-primary group-hover:text-white transition-colors duration-300" />
                  </div>
                  <CardTitle className="text-2xl">{course.title}</CardTitle>
                </CardHeader>
                <CardContent className="flex-1">
                  <p className="text-slate-600 mb-6 line-clamp-3">
                    {course.desc}
                  </p>
                  <ul className="space-y-2">
                    {course.features.map((feat, j) => (
                      <li key={j} className="flex items-center gap-2 text-sm text-slate-700">
                        <CheckCircle className="h-4 w-4 text-primary shrink-0" />
                        {feat}
                      </li>
                    ))}
                  </ul>
                </CardContent>
                <CardFooter>
                  <Link
                    href={`/courses#${course.title.toLowerCase().replace(" ", "-")}`}
                    className="w-full inline-flex justify-center items-center gap-2 rounded-lg bg-slate-100 px-4 py-3 text-sm font-semibold text-slate-700 transition-colors hover:bg-primary hover:text-white"
                  >
                    View Details
                  </Link>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </div>
        <div className="mt-12 text-center">
            <Link
                href="/courses"
                className="inline-flex items-center gap-2 font-semibold text-secondary hover:text-primary transition-colors text-lg"
            >
                See all our courses
                <ArrowRight className="h-5 w-5" />
            </Link>
        </div>
      </Section>

      {/* Why Choose Us */}
      <Section className="bg-white overflow-hidden">
         <div className="grid lg:grid-cols-2 gap-12 lg:gap-24 items-center">
             <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6 }}
                className="order-2 lg:order-1"
             >
                <div className="inline-flex items-center gap-2 text-primary font-semibold tracking-wide uppercase text-sm mb-4">
                    <span className="w-8 h-[2px] bg-primary"></span>
                    Why Choose Us
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6 leading-tight">
                    The Best English Institute in Kolathur
                </h2>
                <p className="text-lg text-slate-600 mb-8">
                    We don't just teach English; we build your confidence. Here's why hundreds of students trust Global Tongue for their language journey.
                </p>
                
                <div className="grid sm:grid-cols-2 gap-6">
                    {[
                        { title: "Expert Trainers", icon: GraduationCap, desc: "Certified professionals with years of experience." },
                        { title: "Flexible Timings", icon: Clock, desc: "Morning, evening and weekend batches available." },
                        { title: "Practical Learning", icon: BookOpen, desc: "Focus on real-world scenarios and activities." },
                        { title: "Affordable Fees", icon: Star, desc: "Quality education that fits your budget." },
                    ].map((item, i) => (
                        <div key={i} className="flex gap-4 p-4 rounded-xl bg-slate-50 border border-slate-100 transition-colors hover:border-primary/30 hover:bg-primary/5">
                            <div className="mt-1 bg-primary/10 p-2 rounded-lg shrink-0 w-min h-min">
                                <item.icon className="h-5 w-5 text-primary" />
                            </div>
                            <div>
                                <h4 className="font-semibold text-slate-900 mb-1">{item.title}</h4>
                                <p className="text-sm text-slate-600">{item.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
             </motion.div>

             <div className="order-1 lg:order-2 relative">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9, rotate: -5 }}
                    whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                    className="aspect-[4/3] rounded-3xl bg-secondary rounded-tl-[100px] overflow-hidden relative"
                >
                    <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] rounded-3xl"></div>
                    <div className="absolute inset-0 bg-gradient-to-tr from-secondary/80 to-transparent mix-blend-multiply"></div>
                    <div className="absolute inset-0 flex items-center justify-center">
                        {/* <span className="text-white/20 font-bold text-6xl rotate-12 select-none">Global Tongue</span> */}
                        <Image src="/assets/image1.png" alt="Why choose Global Tongue" fill className="object-cover" sizes="(max-width: 768px) 100vw, 50vw" loading="lazy" />
                    </div>
                </motion.div>
                
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="absolute -bottom-10 -left-10 bg-white p-6 rounded-2xl shadow-xl border hidden md:block"
                >
                    <div className="flex items-center gap-4">
                        <div className="text-4xl font-extrabold text-primary">500+</div>
                        <div className="text-sm font-medium text-slate-600 leading-snug">Happy<br/>Students</div>
                    </div>
                </motion.div>
             </div>
         </div>
      </Section>

      {/* Testimonials */}
      <Section className="bg-slate-900 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 p-32 opacity-5 pointer-events-none">
             <Quote className="h-64 w-64 text-white" />
          </div>
          <div className="text-center max-w-2xl mx-auto mb-16 relative z-10">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
                What Our Students Say
            </h2>
            <p className="text-lg text-slate-400">
                Don't just take our word for it. Read about the success stories of our alumni.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 relative z-10">
              {[
                  { name: "Rahul S.", course: "Spoken English", quote: "Joining Global Tongue was my best decision. My hesitation is gone, and I can speak fluently in my office meetings now. The trainers are highly supportive." },
                  { name: "Priya M.", course: "Grammar Masterclass", quote: "I scored an 8 band in my IELTS exam thanks to the rigorous practice and mock tests here. The tips provided for the speaking module were incredibly helpful." },
                  { name: "Karthik V.", course: "Grammar Masterclass", quote: "My basic grammar was very weak. The faculties here explained concepts so simply. Now I write emails without grammatical errors and feel much more confident." }
              ].map((testimonial, i) => (
                  <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-50px" }}
                      transition={{ duration: 0.5, delay: i * 0.1 }}
                      className="bg-slate-800 p-8 rounded-2xl border border-slate-700 relative"
                  >
                      <Quote className="h-10 w-10 text-primary/40 absolute top-6 right-6" />
                      <div className="flex gap-1 text-primary mb-6">
                          {[1,2,3,4,5].map(star => <Star key={star} className="h-5 w-5 fill-primary" />)}
                      </div>
                      <p className="text-slate-300 mb-8 italic text-lg line-clamp-4">"{testimonial.quote}"</p>
                      <div className="mt-auto">
                          <h4 className="font-bold text-lg text-white">{testimonial.name}</h4>
                          <p className="text-sm text-primary">{testimonial.course}</p>
                      </div>
                  </motion.div>
              ))}
          </div>
      </Section>

      {/* CTA Section */}
      <Section className="bg-primary relative overflow-hidden">
          <div className="absolute inset-0 bg-white/10 [mask-image:linear-gradient(to_bottom_right,white,transparent,transparent)]"></div>
          <div className="relative z-10 flex flex-col items-center text-center max-w-3xl mx-auto">
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
                  Ready to Master English?
              </h2>
              <p className="text-xl text-white/90 mb-10">
                  Join the best English institute in Kolathur today. Take the first step towards fluent communication and better career opportunities.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                  <Link
                      href="/contact"
                      className="rounded-full bg-white px-8 py-4 text-base font-bold text-primary transition-all hover:bg-slate-100 hover:scale-105 shadow-xl"
                  >
                      Contact Us Now
                  </Link>
                  <Link
                      href="/courses"
                      className="rounded-full bg-primary-foreground/10 border border-white/30 px-8 py-4 text-base font-bold text-white transition-all hover:bg-white/20"
                  >
                      Browse Courses
                  </Link>
              </div>
          </div>
      </Section>
    </>
  );
}
