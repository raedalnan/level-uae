import Image from "next/image";

export default function AboutHero() {
  return (
    <section className="about-hero py-16 mt-20 bg-white px-4">
      <div className="max-w-[1200px] mx-auto flex flex-wrap items-center gap-8">
        {/* LEFT TEXT */}
        <div className="flex-1 min-w-[300px] font-serif text-[#333]">
          <h1 className="text-2xl mb-6 font-bold relative">
            <span className="inline-block w-5 h-5 bg-[#b9c9cd] opacity-50 mr-2 align-middle"></span>
            ABOUT US
          </h1>
          <p className="mb-4 leading-relaxed">
            Welcome to <strong>LEVEL</strong> – Where Innovation Meets Precision.
          </p>
          <p className="mb-4 leading-relaxed">
            Based in the heart of Dubai, LEVEL is a leading engineering consultancy firm,
            specializing in architectural design and advanced <strong>BIM (Building Information Modeling)</strong> solutions.
          </p>
          <p className="mb-4 leading-relaxed">
            Our team brings together creativity and technical excellence, delivering high-end
            interior and exterior designs that redefine modern spaces. From <strong>residential</strong> and <strong>commercial</strong> projects to mixed-use developments, we offer innovative concepts backed by cutting-edge technology.
          </p>
          <p className="mb-4 leading-relaxed">
            <strong>At LEVEL</strong>, we don’t just design buildings — we shape landmarks. Our
            commitment to quality, precision, and forward-thinking solutions puts us at the
            forefront of the industry.
          </p>
        </div>

        {/* RIGHT IMAGE */}
        <div className="flex-1 min-w-[300px] text-center">
          <Image
            src="/about-hero.jpg"
            alt="3D BIM building model"
            width={600}
            height={400}
            className="w-4/5 max-w-[600px] h-auto inline-block"
          />
        </div>
      </div>
    </section>
  );
}
