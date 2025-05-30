// export default function Home() {
//   return (
//     <main>

//     </main>
//   );
// }
export default function ArchitectureDesign() {
  return (
    <section className="architecture-design bg-white px-6 py-20 text-gray-800">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 text-center">
          <span className="mr-2 inline-block h-4 w-4 bg-[#b9c9cd] align-middle opacity-50" />
          <h2 className="inline-block align-middle text-3xl font-bold tracking-wide">
            Architecture Design Services
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-gray-600">
            At LEVEL, we blend creativity and precision to shape spaces that inspire and endure. Our
            architectural design services cover every stage from concept to construction.
          </p>
        </div>

        <div className="grid items-start gap-10 md:grid-cols-2">
          <div>
            <h3 className="mb-4 text-xl font-semibold">Our Expertise Includes:</h3>
            <ul className="list-inside list-disc space-y-2 text-gray-700">
              <li>Residential & Commercial Architecture</li>
              <li>Concept Design Development</li>
              <li>Space Planning & Layout Optimization</li>
              <li>3D Visualizations & Renderings</li>
              <li>Municipality Submission Drawings</li>
              <li>Schematic & Detailed Design Packages</li>
              <li>Sustainability-Focused Design</li>
              <li>Collaboration with BIM & MEP teams</li>
            </ul>
          </div>

          <div className="overflow-hidden rounded-lg shadow-lg">
            <img
              src="/hero.png"
              alt="Architectural Concept Rendering"
              className="h-72 w-full object-cover"
            />
          </div>
        </div>

        <div className="mt-16">
          <h3 className="mb-4 text-xl font-semibold">Why Choose LEVEL?</h3>
          <ul className="list-inside list-disc space-y-2 text-gray-700">
            <li>Proven experience across the UAE and Gulf region</li>
            <li>Integration of design, technology, and compliance</li>
            <li>Client-centric approach from briefing to delivery</li>
            <li>Alignment with UAE codes and Green Building standards</li>
            <li>Responsive design for modern, flexible spaces</li>
          </ul>
        </div>

        <div className="mt-20 text-center">
          <p className="text-lg font-medium text-gray-700">Let’s bring your vision to life.</p>
          <a
            href="/contact"
            className="bg-primary hover:bg-navy mt-4 inline-block rounded-full px-6 py-3 text-white transition"
          >
            Contact Our Architects
          </a>
        </div>
      </div>
    </section>
  );
}
