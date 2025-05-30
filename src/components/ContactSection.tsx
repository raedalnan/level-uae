export default function ContactSection() {
  return (
    <section id="contact" className="bg-primary px-4 py-16">
      <div className="mx-auto max-w-4xl text-center">
        <span className="text-sm tracking-widest text-gray-500 uppercase">CONTACT US</span>
        <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
          Let's Start Your Project Together
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-gray-400">
          Reach out to LEVEL's team for consultations, collaborations, or inquiries. We're here to
          help bring your vision to life.
        </p>
      </div>

      <form
        method="POST"
        action="https://formspree.io/f/xgvywknp"
        className="mx-auto mt-10 max-w-3xl text-white"
      >
        <div className="flex flex-wrap gap-4">
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            required
            className="min-w-[220px] flex-1 rounded-md border border-gray-300 p-3"
          />
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            required
            className="min-w-[220px] flex-1 rounded-md border border-gray-300 p-3"
          />
        </div>
        <input
          type="text"
          name="subject"
          placeholder="Subject"
          required
          className="mt-4 w-full rounded-md border border-gray-300 p-3"
        />
        <textarea
          name="message"
          placeholder="Your Message"
          rows={6}
          required
          className="mt-4 w-full resize-none rounded-md border border-gray-300 p-3"
        ></textarea>
        <div className="flex justify-center">
          <button
            type="submit"
            className="hover:text-primary hover:bg-navy text-primary mt-6 justify-center rounded-md bg-white px-6 py-3 transition"
          >
            Send Message
          </button>
        </div>
      </form>
    </section>
  );
}
