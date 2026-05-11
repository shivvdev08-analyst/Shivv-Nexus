function ContactSection() {
  return (
    <section className="min-h-screen px-6 pt-8 pb-20 text-white">
      
      {/* TOP HEADING */}
      <div className="max-w-7xl mx-auto mb-16">
        
        <p className="text-cyan-400 tracking-[8px] uppercase text-sm mb-6">
          Contact
        </p>

        <h1 className="text-5xl md:text-7xl font-bold leading-tight">
          Let&apos;s Build Something{" "}
          <span className="text-cyan-400">
            Amazing
          </span>
        </h1>

      </div>

      {/* CONTACT CONTENT */}
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10">

        {/* LEFT SIDE */}
        <div className="bg-[#111827]/70 border border-white/10 rounded-3xl p-10 backdrop-blur-md">
          
          <h2 className="text-4xl font-bold mb-6">
            Contact Information
          </h2>

          <p className="text-gray-400 text-lg leading-8 mb-10">
            Open to AI, Data Science, Machine Learning,
            and Full Stack opportunities.
            Let&apos;s connect and build impactful
            digital experiences.
          </p>

          <div className="space-y-8">

            <div>
              <h3 className="text-cyan-400 font-semibold mb-2">
                Email
              </h3>

              <p className="text-xl text-gray-300">
                shivv.dev08@gmail.com
              </p>
            </div>

            <div>
              <h3 className="text-cyan-400 font-semibold mb-2">
                Phone
              </h3>

              <p className="text-xl text-gray-300">
                +91 9764635302
              </p>
            </div>

            <div>
              <h3 className="text-cyan-400 font-semibold mb-2">
                LinkedIn
              </h3>

              <p className="text-xl text-gray-300 break-all">
                linkedin.com/in/shivam-chaudhari-30a5ba3a8
              </p>
            </div>

            <div>
              <h3 className="text-cyan-400 font-semibold mb-2">
                GitHub
              </h3>

              <p className="text-xl text-gray-300 break-all">
                github.com/shivvdev08-analyst
              </p>
            </div>

          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="bg-[#111827]/70 border border-white/10 rounded-3xl p-10 backdrop-blur-md">

          <form className="space-y-8">

            <div>
              <label className="block text-lg mb-3">
                Your Name
              </label>

              <input
                type="text"
                placeholder="Enter your name"
                className="w-full bg-[#0b1220] border border-cyan-500/20 rounded-2xl px-6 py-4 outline-none focus:border-cyan-400"
              />
            </div>

            <div>
              <label className="block text-lg mb-3">
                Your Email
              </label>

              <input
                type="email"
                placeholder="Enter your email"
                className="w-full bg-[#0b1220] border border-cyan-500/20 rounded-2xl px-6 py-4 outline-none focus:border-cyan-400"
              />
            </div>

            <div>
              <label className="block text-lg mb-3">
                Message
              </label>

              <textarea
                rows="6"
                placeholder="Write your message..."
                className="w-full bg-[#0b1220] border border-cyan-500/20 rounded-2xl px-6 py-4 outline-none focus:border-cyan-400 resize-none"
              ></textarea>
            </div>

            <button
              className="bg-cyan-400 text-black font-semibold px-8 py-4 rounded-2xl hover:scale-105 transition-all duration-300"
            >
              Send Message
            </button>

          </form>
        </div>

      </div>
    </section>
  );
}

export default ContactSection;