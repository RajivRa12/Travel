"use client";
import { useState } from "react";

interface Testimonial {
  name: string;
  location: string;
  text: string;
  rating: number;
  avatar: string;
}

interface TestimonialSectionProps {
  testimonials: Testimonial[];
}

export default function TestimonialSection({ testimonials }: TestimonialSectionProps) {
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  const nextTestimonial = () => {
    setActiveTestimonial((activeTestimonial + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setActiveTestimonial(activeTestimonial === 0 ? testimonials.length - 1 : activeTestimonial - 1);
  };

  return (
    <section className="px-5 py-20 mx-auto my-0 max-w-[1000px] max-sm:px-5 max-sm:py-10">
      <h2 className="mb-4 text-5xl font-bold text-center text-sky-600 max-sm:text-3xl">
        What Our Travelers Say
      </h2>
      <p className="mb-12 text-lg text-center text-stone-500">
        Real experiences from real adventurers
      </p>
      <div className="relative">
        {testimonials.map((testimonial, index) => (
          <article
            className="p-12 rounded-2xl bg-[white] shadow-[0_8px_24px_rgba(0,0,0,0.1)] max-sm:px-6 max-sm:py-8"
            key={index}
            style={{
              display: activeTestimonial === index ? "block" : "none",
            }}
          >
            <div className="flex items-center mb-6 max-sm:flex-col max-sm:text-center">
              <div className="flex shrink-0 justify-center items-center mr-5 w-16 h-16 text-2xl font-semibold bg-sky-600 rounded-full text-[white] max-sm:mb-4">
                {testimonial.avatar}
              </div>
              <div>
                <h3 className="mb-1 text-xl font-semibold text-zinc-800">
                  {testimonial.name}
                </h3>
                <p className="mb-2 text-sm text-stone-500">
                  {testimonial.location}
                </p>
                <div className="text-lg text-yellow-400">
                  {"⭐".repeat(testimonial.rating)}
                </div>
              </div>
            </div>
            <p className="text-lg italic leading-relaxed text-neutral-600">
              &quot;{testimonial.text}&quot;
            </p>
          </article>
        ))}
        <div className="flex gap-4 justify-center mt-8">
          <button
            className="w-12 h-12 text-xl text-sky-600 rounded-full border-2 border-sky-600 border-solid transition-all cursor-pointer bg-[white] duration-[0.3s] ease-[ease]"
            aria-label="Previous testimonial"
            onClick={prevTestimonial}
          >
            ←
          </button>
          <button
            className="w-12 h-12 text-xl text-sky-600 rounded-full border-2 border-sky-600 border-solid transition-all cursor-pointer bg-[white] duration-[0.3s] ease-[ease]"
            aria-label="Next testimonial"
            onClick={nextTestimonial}
          >
            →
          </button>
        </div>
      </div>
    </section>
  );
}
