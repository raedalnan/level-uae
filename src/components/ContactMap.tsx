import React from 'react';

const ContactMap = () => {
  return (
    <section className="map-section mt-32 mb-20 flex flex-col items-center px-4">
      <h3 className="font-playfair mb-8 text-center text-[2rem] font-bold text-[#19252e] md:text-[2.5rem]">
        Find Us On the Map
      </h3>
      <div className="map-container h-[500px] w-full max-w-[1200px] overflow-hidden rounded-lg shadow-md md:h-[600px]">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d6815.566959322159!2d55.25993310745386!3d25.189026039616227!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f69d8562441e5%3A0xcda36166d6eb82cc!2sEmarat%20Atrium%20Building!5e0!3m2!1sar!2sae!4v1748616792261!5m2!1sar!2sae"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>
    </section>
  );
};

export default ContactMap;
