export default function ContactSection() {
    return (
      <section id="contact" className="bg-white py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <span className="uppercase text-sm tracking-widest text-gray-500">CONTACT US</span>
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mt-2">
            Let's Start Your Project Together
          </h2>
          <p className="text-gray-600 mt-4 max-w-xl mx-auto">
            Reach out to LEVEL's team for consultations, collaborations, or inquiries. We're here to
            help bring your vision to life.
          </p>
        </div>
  
        <form method="POST" action="#" className="mt-10 max-w-3xl mx-auto">
          <div className="flex flex-wrap gap-4">
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              required
              className="flex-1 min-w-[220px] p-3 border border-gray-300 rounded-md"
            />
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              required
              className="flex-1 min-w-[220px] p-3 border border-gray-300 rounded-md"
            />
          </div>
          <input
            type="text"
            name="subject"
            placeholder="Subject"
            required
            className="w-full mt-4 p-3 border border-gray-300 rounded-md"
          />
          <textarea
            name="message"
            placeholder="Your Message"
            rows={6}
            required
            className="w-full mt-4 p-3 border border-gray-300 rounded-md resize-none"
          ></textarea>
          <div className="flex justify-center">
            <button
              type="submit"
              className="mt-6 px-6 py-3 bg-navy text-white rounded-md hover:bg-primary justify-center transition"
            >
              Send Message
            </button>
          </div>
        </form>
      </section>
    );
  }
  