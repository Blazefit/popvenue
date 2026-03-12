"use client";

import Link from "next/link";

export default function AboutPage() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-navy-gradient relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "radial-gradient(circle at 30% 40%, rgba(232,213,183,0.3) 0%, transparent 50%), radial-gradient(circle at 70% 60%, rgba(232,213,183,0.2) 0%, transparent 50%)",
            }}
          />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-normal text-gold mb-4 leading-tight tracking-wide">
              About PopVenue
            </h1>
            <p className="text-lg text-gold-muted font-sans leading-relaxed">
              Unlocking Naples&apos; most extraordinary spaces for events, pop-ups, and experiences.
            </p>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-16 md:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-normal text-navy tracking-wide mb-4">
              Our Mission
            </h2>
            <div className="w-16 h-px bg-gold mx-auto mb-6" />
            <p className="text-base text-charcoal font-sans leading-relaxed max-w-2xl mx-auto">
              PopVenue connects event planners, brands, and creators with Naples&apos; finest
              underutilized spaces. We believe every luxury home sitting empty for six months,
              every vacant retail storefront, and every gallery between exhibitions represents
              untapped potential &mdash; for the property owner and for the community.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            {[
              {
                title: "For Hosts",
                description:
                  "Turn your vacant property into a revenue-generating venue. Whether it is a seasonal home, empty retail space, or off-hours restaurant, PopVenue helps you monetize downtime.",
                icon: (
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-4 0a1 1 0 01-1-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 01-1 1" />
                  </svg>
                ),
              },
              {
                title: "For Renters",
                description:
                  "Access a curated collection of venues you will not find anywhere else &mdash; from Port Royal estates to 5th Avenue storefronts. Perfect for events, brand activations, and experiences.",
                icon: (
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                ),
              },
              {
                title: "For Naples",
                description:
                  "We bring vibrancy to the community year-round by activating spaces that would otherwise sit empty, supporting local businesses and enriching the cultural scene.",
                icon: (
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                ),
              },
            ].map((item) => (
              <div key={item.title} className="text-center px-2">
                <div className="w-14 h-14 rounded-full bg-navy flex items-center justify-center text-gold mx-auto mb-4">
                  {item.icon}
                </div>
                <h3 className="text-lg font-semibold text-navy mb-2">{item.title}</h3>
                <p className="text-sm text-gray-500 font-sans leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* The Naples Opportunity */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-3xl font-normal text-navy tracking-wide text-center mb-4">
            The Naples Opportunity
          </h2>
          <div className="w-16 h-px bg-gold mx-auto mb-10" />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-semibold text-navy mb-3">Seasonal Vacancy</h3>
              <p className="text-sm text-gray-500 font-sans leading-relaxed mb-6">
                Naples is one of America&apos;s most desirable communities, yet many of its finest
                properties &mdash; luxury homes in Port Royal, waterfront estates in Royal Harbor,
                and retail spaces on 5th Avenue South &mdash; sit vacant for six to eight months
                each year while owners return north for the summer.
              </p>

              <h3 className="text-lg font-semibold text-navy mb-3">Growing Demand</h3>
              <p className="text-sm text-gray-500 font-sans leading-relaxed">
                Southwest Florida is experiencing unprecedented growth. Event planners, brands,
                and entrepreneurs are seeking unique venue options beyond traditional hotel
                ballrooms. The pop-up economy is thriving, and Naples is perfectly positioned
                to capitalize on this trend.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-navy mb-3">Untapped Revenue</h3>
              <p className="text-sm text-gray-500 font-sans leading-relaxed mb-6">
                Property owners are missing out on significant revenue potential. A luxury home
                that rents for events at $450/hour for just a few bookings per month can generate
                meaningful income during what would otherwise be dead months of maintenance
                costs and vacancy.
              </p>

              <h3 className="text-lg font-semibold text-navy mb-3">Community Impact</h3>
              <p className="text-sm text-gray-500 font-sans leading-relaxed">
                By activating vacant spaces, PopVenue supports the local economy year-round.
                Pop-up shops bring foot traffic, events bring visitors, and brand activations
                bring attention to Naples as a creative destination beyond just a seasonal
                resort town.
              </p>
            </div>
          </div>

          {/* Stats */}
          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { value: "$80B+", label: "US pop-up retail revenue" },
              { value: "6-8 mo", label: "Avg seasonal vacancy" },
              { value: "$343/hr", label: "Avg Naples venue rate" },
              { value: "500K+", label: "Collier County pop." },
            ].map((stat) => (
              <div key={stat.label} className="bg-cream rounded-lg p-4 text-center">
                <div className="text-xl font-semibold text-navy">{stat.value}</div>
                <div className="text-xs text-gold-muted mt-1 font-sans">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How We Differ */}
      <section className="py-16 md:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-3xl font-normal text-navy tracking-wide text-center mb-4">
            What Makes PopVenue Different
          </h2>
          <div className="w-16 h-px bg-gold mx-auto mb-10" />

          <div className="space-y-6">
            {[
              {
                title: "Hyper-Local Curation",
                description:
                  "While platforms like Peerspace cover entire metro areas with thousands of generic listings, PopVenue is laser-focused on Naples and Southwest Florida. We know every neighborhood, every property type, and every opportunity in our market.",
              },
              {
                title: "Luxury-First Approach",
                description:
                  "We specialize in high-end, unique properties that reflect the Naples lifestyle &mdash; waterfront estates, designer homes, upscale retail spaces, and cultural venues. Every listing meets our quality standards.",
              },
              {
                title: "Seasonal Property Specialization",
                description:
                  "We understand the unique dynamics of seasonal markets. Our platform is built specifically for properties with part-time availability, making it easy for snowbird homeowners to monetize their properties when they are away.",
              },
              {
                title: "White-Glove Service",
                description:
                  "Beyond a self-service marketplace, we offer hands-on support for both hosts and renters. From property onboarding to event coordination, we ensure every experience is seamless.",
              },
            ].map((item, i) => (
              <div
                key={item.title}
                className="flex gap-5 bg-white rounded-xl p-6 shadow-sm border border-gray-100"
              >
                <div className="w-10 h-10 rounded-full bg-navy flex items-center justify-center text-gold text-sm font-semibold flex-shrink-0 font-sans">
                  {i + 1}
                </div>
                <div>
                  <h3 className="text-base font-semibold text-navy mb-1">{item.title}</h3>
                  <p className="text-sm text-gray-500 font-sans leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl md:text-3xl font-normal text-navy tracking-wide mb-4">
            Our Team
          </h2>
          <div className="w-16 h-px bg-gold mx-auto mb-10" />

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            {[
              {
                name: "Coming Soon",
                role: "Founder & CEO",
                bio: "Naples native with deep roots in the local real estate and hospitality community.",
              },
              {
                name: "Coming Soon",
                role: "Head of Operations",
                bio: "Experienced in event management and property operations across Southwest Florida.",
              },
              {
                name: "Coming Soon",
                role: "Head of Growth",
                bio: "Background in marketplace strategy and luxury brand partnerships.",
              },
            ].map((member) => (
              <div key={member.role} className="text-center">
                <div className="w-24 h-24 rounded-full bg-cream border-2 border-gold/20 flex items-center justify-center mx-auto mb-4">
                  <svg className="w-10 h-10 text-gold-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
                <h3 className="text-sm font-semibold text-navy">{member.name}</h3>
                <p className="text-xs text-gold-dark font-sans mt-0.5">{member.role}</p>
                <p className="text-xs text-gray-500 font-sans mt-2 leading-relaxed">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="py-16 md:py-20 bg-navy-gradient">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl md:text-3xl font-normal text-gold tracking-wide mb-4">
            Get in Touch
          </h2>
          <p className="text-sm text-gold-muted font-sans mb-8 max-w-lg mx-auto leading-relaxed">
            Whether you are a property owner interested in listing your space, an event planner
            looking for the perfect venue, or a brand seeking activation opportunities &mdash;
            we would love to hear from you.
          </p>

          <a
            href="mailto:hello@popvenuenaples.com"
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-gold text-navy font-sans text-sm font-semibold rounded tracking-wider hover:bg-gold-dark transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            hello@popvenuenaples.com
          </a>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
            {[
              { label: "Email", value: "hello@popvenuenaples.com" },
              { label: "Location", value: "Naples, Florida" },
              { label: "Hours", value: "Mon-Fri 9am-6pm ET" },
            ].map((item) => (
              <div key={item.label}>
                <div className="text-xs text-gold-muted font-sans uppercase tracking-wider mb-1">
                  {item.label}
                </div>
                <div className="text-sm text-gold font-sans">{item.value}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-2xl md:text-3xl font-normal text-navy mb-4 tracking-wide">
            Join the PopVenue Community
          </h2>
          <p className="text-gray-500 font-sans mb-8 max-w-xl mx-auto">
            Whether you have a space to share or an event to plan, PopVenue makes it effortless.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="/list-your-space/"
              className="px-8 py-3.5 bg-navy text-gold font-sans text-sm font-semibold rounded tracking-[2px] hover:bg-navy-light transition-colors"
            >
              LIST YOUR SPACE
            </Link>
            <Link
              href="/search/"
              className="px-8 py-3.5 border border-navy text-navy font-sans text-sm rounded tracking-[2px] hover:bg-navy hover:text-gold transition-colors"
            >
              BROWSE SPACES
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
