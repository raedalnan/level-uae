import React from 'react';

const ContactMap = () => {
  return (
    <section className="map-section mt-32 mb-20 flex flex-col items-center px-4">
      <h3 className="text-center text-[2rem] md:text-[2.5rem] font-playfair font-bold text-[#19252e] mb-8">
        Find Us On the Map
      </h3>
      <div className="map-container w-full max-w-[1200px] h-[500px] md:h-[600px] rounded-lg overflow-hidden shadow-md">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3609.3240347692156!2d55.27078241500848!3d25.204849983902315!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f5c5bbf6dbd6b%3A0x9d6d741ca9279010!2sDubai%20-%20United%20Arab%20Emirates!5e0!3m2!1sen!2sae!4v1715411979503!5m2!1sen!2sae"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen={true}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>
    </section>
  );
};

export default ContactMap;
