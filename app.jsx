export default function BaystateLandManagementWebsite() {
  const services = [
    "Forestry Mulching",
    "Brush Clearing",
    "Trail Cutting",
    "Lot Clearing",
    "Small Tree & Sapling Removal",
    "Driveway & Property Access Clearing",
  ];

  const steps = [
    {
      title: "Tell us about the property",
      text: "Send the address, photos, acreage, and your goals for the land.",
    },
    {
      title: "We review the job",
      text: "We look at access, brush density, terrain, and the best approach for clearing.",
    },
    {
      title: "Get a clear quote",
      text: "You get a straightforward estimate and a plan for getting the property usable again.",
    },
  ];

  const gallery = [
    {
      title: "Overgrown lots",
      text: "Turn brush-heavy land into usable, maintainable property.",
    },
    {
      title: "Trail systems",
      text: "Cut clean paths for recreation, access, and property management.",
    },
    {
      title: "House lots",
      text: "Open up land for building, cleanup, or improved visibility.",
    },
  ];

  return (
    <div className="min-h-screen bg-stone-950 text-white">
      <section className="relative overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 bg-gradient-to-br from-green-900/30 via-stone-950 to-black" />
        <div className="relative mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-28">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <div className="mb-6 inline-flex items-center rounded-full border border-green-700/40 bg-green-900/20 px-4 py-2 text-sm text-green-200">
                Baystate Land Management
              </div>
              <div className="mt-6 mb-8 flex justify-center lg:justify-start">
                <div className="rounded-[1.5rem] border border-white/10 bg-white/5 p-4 shadow-xl">
                  <img
                    src="/baystate-land-management-logo.png"
                    alt="Baystate Land Management Logo"
                    onError={(e) => {
                      e.currentTarget.src = "https://placehold.co/600x400/0f172a/ffffff?text=Upload+Your+Logo";
                    }}
                    className="w-full max-w-[320px] rounded-xl object-contain"
                  />
                </div>
              </div>
              <h1 className="max-w-2xl text-4xl font-black tracking-tight text-white sm:text-5xl lg:text-6xl">
                Land clearing that turns overgrown property into usable ground.
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-8 text-stone-300">
                Forestry mulching, brush clearing, trail cutting, and lot cleanup for property owners who want fast, professional results without the mess of traditional clearing.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href="#quote"
                  className="rounded-2xl bg-green-700 px-6 py-3 text-base font-semibold text-white shadow-lg transition hover:bg-green-600"
                >
                  Get a Free Quote
                </a>
                <a
                  href="#services"
                  className="rounded-2xl border border-white/15 px-6 py-3 text-base font-semibold text-white transition hover:bg-white/5"
                >
                  View Services
                </a>
              </div>
              <div className="mt-10 grid max-w-xl grid-cols-2 gap-4 sm:grid-cols-3">
                {[
                  "Locally Focused",
                  "Fast Turnaround",
                  "Property First",
                ].map((item) => (
                  <div
                    key={item}
                    className="rounded-2xl border border-white/10 bg-white/5 px-4 py-4 text-center text-sm font-medium text-stone-200"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:pl-8">
              <div className="rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-2xl backdrop-blur">
                <div className="rounded-[1.5rem] bg-stone-900 p-6">
                  <div className="mb-6 flex items-center gap-4">
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-green-800/40 bg-green-950 text-2xl font-black text-green-300">
                      MA
                    </div>
                    <div>
                      <p className="text-2xl font-black tracking-wide text-white">Baystate</p>
                      <p className="text-sm uppercase tracking-[0.3em] text-stone-400">
                        Land Management
                      </p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    {services.slice(0, 4).map((service) => (
                      <div
                        key={service}
                        className="flex items-center justify-between rounded-2xl border border-white/10 bg-stone-950 px-4 py-4"
                      >
                        <span className="font-medium text-stone-200">{service}</span>
                        <span className="rounded-full bg-green-900/30 px-3 py-1 text-xs font-semibold text-green-300">
                          Available
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <div className="mb-12 max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-green-400">
            Services
          </p>
          <h2 className="mt-4 text-3xl font-black text-white sm:text-4xl">
            Built for landowners, homeowners, and property improvements.
          </h2>
          <p className="mt-4 text-lg text-stone-300">
            Whether you need to reclaim a backyard, open trails, clear a lot, or clean up dense brush, Baystate Land Management helps you make the property usable again.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service) => (
            <div
              key={service}
              className="rounded-[1.75rem] border border-white/10 bg-white/5 p-6 shadow-lg"
            >
              <div className="mb-4 h-12 w-12 rounded-2xl bg-green-800/20" />
              <h3 className="text-xl font-bold text-white">{service}</h3>
              <p className="mt-3 text-stone-300">
                Ideal for reclaiming overgrown land, opening trails, improving access, and clearing smaller trees, brush, and thick vegetation using a forestry mulching attachment.
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y border-white/10 bg-white/5">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-green-400">
                Why choose us
              </p>
              <h2 className="mt-4 text-3xl font-black text-white sm:text-4xl">
                Clean work. Straight answers. Real results.
              </h2>
              <p className="mt-5 text-lg text-stone-300">
                We focus on practical land improvement with a simple process, dependable communication, and work that helps you get more out of your property.
              </p>
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {[
                  "Reduced ground disturbance",
                  "Fast clearing for brush and saplings",
                  "Great for trails and lot cleanup",
                  "Simple quote process",
                ].map((point) => (
                  <div
                    key={point}
                    className="rounded-2xl border border-white/10 bg-stone-950 px-4 py-4 text-stone-200"
                  >
                    {point}
                  </div>
                ))}
              </div>
            </div>

            <div className="grid gap-5">
              {steps.map((step, index) => (
                <div
                  key={step.title}
                  className="rounded-[1.75rem] border border-white/10 bg-stone-950 p-6"
                >
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-green-700 text-lg font-black text-white">
                    {index + 1}
                  </div>
                  <h3 className="text-xl font-bold text-white">{step.title}</h3>
                  <p className="mt-3 text-stone-300">{step.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <div className="mb-12 max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-green-400">
            Common projects
          </p>
          <h2 className="mt-4 text-3xl font-black text-white sm:text-4xl">
            The kind of work this business is built for.
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {gallery.map((item) => (
            <div
              key={item.title}
              className="overflow-hidden rounded-[1.75rem] border border-white/10 bg-stone-900"
            >
              <div className="h-52 bg-gradient-to-br from-green-900/50 via-stone-800 to-stone-950" />
              <div className="p-6">
                <h3 className="text-xl font-bold text-white">{item.title}</h3>
                <p className="mt-3 text-stone-300">{item.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="quote" className="border-t border-white/10 bg-green-950/20">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-20 lg:grid-cols-2 lg:px-8">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-green-400">
              Request a quote
            </p>
            <h2 className="mt-4 text-3xl font-black text-white sm:text-4xl">
              Ready to clear your property?
            </h2>
            <p className="mt-5 max-w-xl text-lg text-stone-300">
              Send a few details and Baystate Land Management can review the project and reach out with next steps.
            </p>
            <div className="mt-8 space-y-4 text-stone-300">
              <p><span className="font-semibold text-white">Phone:</span> 774-400-7122</p>
              <p><span className="font-semibold text-white">Email:</span> jaredx83xgmail.com</p>
              <p><span className="font-semibold text-white">Service Area:</span> Southeastern Massachusetts</p>
            </div>
          </div>

          <form className="rounded-[2rem] border border-white/10 bg-stone-950 p-6 shadow-2xl">
            <div className="grid gap-4 sm:grid-cols-2">
              <input
                className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-stone-400 focus:outline-none"
                placeholder="Name"
              />
              <input
                className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-stone-400 focus:outline-none"
                placeholder="Phone"
              />
              <input
                className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-stone-400 focus:outline-none sm:col-span-2"
                placeholder="Email"
              />
              <input
                className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-stone-400 focus:outline-none sm:col-span-2"
                placeholder="Property Address"
              />
              <input
                className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-stone-400 focus:outline-none"
                placeholder="Approx. Acreage"
              />
              <input
                className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-stone-400 focus:outline-none"
                placeholder="Desired Timeline"
              />
              <textarea
                className="min-h-[140px] rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-stone-400 focus:outline-none sm:col-span-2"
                placeholder="Tell us about the brush, trees, access, terrain, and what you want done"
              />
            </div>
            <button
              type="button"
              className="mt-6 w-full rounded-2xl bg-green-700 px-6 py-3 text-base font-semibold text-white transition hover:bg-green-600"
            >
              Submit Request
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
