import type { Metadata } from "next";
import { Section } from "@/components/ui/Section";
import { CheckCircle, Clock, BookOpen, GraduationCap, ArrowRight } from "lucide-react";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "English Courses | Spoken English, Grammar, IELTS in Kolathur",
  description: "Explore our comprehensive range of English courses at Global Tongue in Kolathur, Chennai. Choose from Spoken English, Grammar Masterclass, and IELTS Training.",
};

export default function CoursesPage() {
  const courses = [
    {
      id: "spoken-english",
      title: "Spoken English",
      icon: BookOpen,
      duration: "6 Months",
      type: "Beginner & Intermediate",
      description: "Designed for individuals who want to overcome hesitation and speak fluent English. We focus on daily life conversations, pronunciation, and building vocabulary.",
      curriculum: [
        "Everyday vocabulary building",
        "Pronunciation correction",
        "Group discussions & debates",
        "Public speaking basics",
        "Role-playing scenarios"
      ]
    },
    {
      id: "grammar",
      title: "Grammar Masterclass",
      icon: CheckCircle,
      duration: "6 Month",
      type: "All Levels",
      description: "A deep dive into the rules of the English language. Perfect for students preparing for exams or professionals wanting to write error-free emails and reports.",
      curriculum: [
        "Parts of speech in depth",
        "Tenses and their applications",
        "Active and passive voice",
        "Direct and indirect speech",
        "Sentence formation strategies"
      ]
    }
  ];

  return (
    <>
      {/* Header Section */}
      <section className="bg-slate-900 text-white pt-20 pb-16 md:pt-28 md:pb-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/20 mix-blend-overlay"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/30 rounded-full blur-3xl opacity-50 transform translate-x-1/2 -translate-y-1/2"></div>
        <div className="container relative mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-3xl z-10">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-6 mt-4">
            Our English Courses
          </h1>
          <p className="text-lg md:text-xl text-slate-300 text-balance">
            Tailored programs designed to help you achieve fluency, clear concepts, and excel in global English proficiency tests.
          </p>
        </div>
      </section>

      <div className="bg-slate-50 py-12 md:py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
          <div className="space-y-16">
            {courses.map((course, index) => (
              <div 
                key={course.id} 
                id={course.id}
                className="scroll-mt-24"
              >
                <Card className="overflow-hidden border-none shadow-lg">
                  <div className="grid grid-cols-1 lg:grid-cols-[1fr_400px]">
                    <div className="p-8 md:p-10 flex flex-col justify-center">
                      <div className="flex items-center gap-4 mb-6">
                        <div className="p-3 bg-primary/10 rounded-xl">
                          <course.icon className="h-8 w-8 text-primary shrink-0" />
                        </div>
                        <h2 className="text-3xl font-bold text-slate-900">{course.title}</h2>
                      </div>
                      <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                        {course.description}
                      </p>
                      
                      <h3 className="text-lg font-semibold text-slate-900 mb-4">What you will learn:</h3>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                        {course.curriculum.map((item, i) => (
                          <li key={i} className="flex items-start gap-2 text-slate-700">
                             <CheckCircle className="h-5 w-5 text-secondary shrink-0 mt-0.5" />
                             <span>{item}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-auto pt-6 border-t flex flex-wrap gap-6 text-sm text-slate-600 font-medium">
                        <div className="flex items-center gap-2">
                           <Clock className="h-5 w-5 text-primary shrink-0" />
                           Duration: {course.duration}
                        </div>
                        <div className="flex items-center gap-2">
                           <GraduationCap className="h-5 w-5 text-primary shrink-0" />
                           Level: {course.type}
                        </div>
                      </div>
                    </div>
                    
                    <div className="bg-slate-900 p-8 md:p-10 text-white flex flex-col justify-center items-center text-center">
                      <h3 className="text-2xl font-bold mb-4">Ready to start?</h3>
                      <p className="text-slate-300 mb-8 max-w-xs">
                        Join our next batch in Kolathur and transform your communication skills.
                      </p>
                      <Link
                        href="/contact"
                        className="inline-flex items-center justify-center gap-2 w-full rounded-full bg-primary px-6 py-4 text-base font-bold text-white transition-all hover:bg-white hover:text-primary hover:scale-105 shadow-xl shadow-primary/20"
                      >
                        Enroll in this Course
                        <ArrowRight className="h-5 w-5 shrink-0" />
                      </Link>
                    </div>
                  </div>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
