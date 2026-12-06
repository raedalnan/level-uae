'use client';

import { Project } from './types';
import ImageSlider from './image-slider';
import { XMarkIcon, MapPinIcon } from '@heroicons/react/24/outline';

interface ProjectModalProps {
  project: Project;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 transition-opacity"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="flex min-h-full items-center justify-center p-4">
        <div className="relative w-full max-w-2xl bg-white rounded-lg shadow-xl">
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute right-4 top-4 z-10 bg-white/80 hover:bg-white p-2 rounded-full shadow-lg transition-all duration-300"
          >
            <XMarkIcon className="h-6 w-6 text-gray-800" />
          </button>

          {/* Content */}
          <div className="p-6">
            {/* Image Slider */}
            {project.images.length > 0 && (
              <ImageSlider images={project.images} />
            )}

            {/* Project Details */}
            <div className="mt-6 space-y-6">
              {/* Title and Location */}
              <div>
                <h2 className="text-2xl font-bold text-gray-900">{project.title}</h2>
                <div className="mt-2 flex items-center text-gray-600">
                  <MapPinIcon className="h-5 w-5 mr-1" />
                  <span>{project.location}</span>
                </div>
              </div>

              {/* Description */}
              <div className="prose max-w-none">
                <p className="text-gray-600 leading-relaxed">
                  {project.description}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
