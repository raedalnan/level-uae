export default function WhatWeDo() {
    return (
      <section className="bg-[#f8f5f1] py-16 px-4">
        <div className="max-w-6xl mx-auto flex flex-wrap gap-12">
          {/* LEFT */}
          <div className="flex-1 min-w-[280px] font-playfair">
            <h2 className="text-2xl font-bold mb-6">
              <span className="inline-block w-5 h-5 bg-[#b9c9cd] opacity-50 mr-2 align-middle" />
              WHAT WE DO
            </h2>
  
            <h3 className="text-base font-bold mt-8">BUILDING INFORMATION MODELLING (BIM)</h3>
            <ul className="list-disc pl-6 mt-2 space-y-1">
              <li>Architecture</li>
              <li>ID</li>
              <li>Structural Engineering</li>
              <li>MEP</li>
              <li>Repair/ rehabilitation of structures</li>
              <li>Geotechnical engineering</li>
              <li>Civil Infrastructure</li>
              <li>Water conveyance systems</li>
              <li>Roads</li>
              <li>Offshore Structural Engineering</li>
            </ul>
  
            <h3 className="text-base font-bold mt-8">WHAT WE ARE</h3>
            <ul className="list-disc pl-6 mt-2 space-y-1">
              <li>A multidisciplinary design consultancy</li>
              <li>Not limited by discipline</li>
              <li>Not restricted by geography</li>
              <li>Not held back by the technology of our time</li>
            </ul>
  
            <h3 className="text-base font-bold mt-8">WHAT WE PROUD OF</h3>
            <ul className="list-disc pl-6 mt-2 space-y-1">
              <li>The technical capability we have on offer</li>
              <li>We regularly receive positive feedback from our clients</li>
              <li>We focus on delivering right first time</li>
            </ul>
          </div>
  
          {/* RIGHT */}
          <div className="flex-1 min-w-[280px] font-playfair mt-12 md:mt-24">
            <h3 className="text-base font-bold mt-6">WHAT VALUE WE ADD</h3>
            <ul className="list-disc pl-6 mt-2 space-y-1">
              <li>Design with passion</li>
              <li>Delivering innovative and practical solutions</li>
              <li>Experienced team members with international exposure</li>
            </ul>
  
            <h3 className="text-base font-bold mt-8">OUR VISION</h3>
            <p className="mt-2 leading-relaxed">
              To lead the transformation of the built environment through smart, collaborative, and
              data-driven BIM solutions — delivering excellence in Architecture, Interior, MEP ...
              Design across the UAE and beyond.
            </p>
  
            <h3 className="text-base font-bold mt-8">Mission</h3>
            <p className="mt-2 leading-relaxed">
              To provide end-to-end BIM services that integrate design, coordination, and technology —
              from concept to construction — ensuring quality, compliance, and innovation in every
              project we deliver.
            </p>
          </div>
        </div>
      </section>
    );
  }
  