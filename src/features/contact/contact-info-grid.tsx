export default function ContactInfoGrid() {
  return (
    <div className="flex flex-wrap items-start justify-center gap-16 border-t border-b border-gray-200 py-8 text-center">
      <div className="flex max-w-xs flex-col items-center">
        <i className="fas fa-map-marker-alt mb-2 text-lg text-gray-900"></i>
        <div>
          <h4 className="mb-1 text-base font-bold text-gray-900">Our Office</h4>
          <p className="text-sm text-gray-700">Dubai, United Arab Emirates</p>
        </div>
      </div>

      <div className="flex max-w-xs flex-col items-center">
        <i className="fas fa-envelope mb-2 text-lg text-gray-900"></i>
        <div>
          <h4 className="mb-1 text-base font-bold text-gray-900">Email Us</h4>
          <p className="text-sm text-gray-700">info@leveluae.com</p>
        </div>
      </div>

      <div className="flex max-w-xs flex-col items-center">
        <i className="fas fa-phone mb-2 text-lg text-gray-900"></i>
        <div>
          <h4 className="mb-1 text-base font-bold text-gray-900">Call Us</h4>
          <p className="text-sm text-gray-700">+971 58 500 5061</p>
        </div>
      </div>
    </div>
  );
}
