export default function ContactInfoGrid() {
    return (
      <div className="flex justify-center items-start gap-16 flex-wrap text-center py-8 border-t border-b border-gray-200">
        <div className="flex flex-col items-center max-w-xs">
          <i className="fas fa-map-marker-alt text-lg text-gray-900 mb-2"></i>
          <div>
            <h4 className="text-base font-bold text-gray-900 mb-1">Our Office</h4>
            <p className="text-sm text-gray-700">Dubai, United Arab Emirates</p>
          </div>
        </div>
  
        <div className="flex flex-col items-center max-w-xs">
          <i className="fas fa-envelope text-lg text-gray-900 mb-2"></i>
          <div>
            <h4 className="text-base font-bold text-gray-900 mb-1">Email Us</h4>
            <p className="text-sm text-gray-700">info@level-consultancy.com</p>
          </div>
        </div>
  
        <div className="flex flex-col items-center max-w-xs">
          <i className="fas fa-phone text-lg text-gray-900 mb-2"></i>
          <div>
            <h4 className="text-base font-bold text-gray-900 mb-1">Call Us</h4>
            <p className="text-sm text-gray-700">+971 4 123 4567</p>
          </div>
        </div>
      </div>
    );
  }
  