'use client';

import { Project } from './types';
import { MapPinIcon } from '@heroicons/react/24/outline';

interface ProjectCardProps {
  project: Project;
  onClick: () => void;
}

export default function ProjectCard({ project, onClick }: ProjectCardProps) {
  return (
    <div
      className="group relative bg-white rounded-lg shadow-md overflow-hidden cursor-pointer transform transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
      onClick={onClick}
    >
      {/* Image Container */}
      <div className="grid h-82 w-full place-items-center overflow-hidden bg-gray-100">
        {project.images[0] ? (
          <img
            src={project.images[0]}
            alt={project.title}
            loading="lazy"
            className="w-full h-full object-cover transform transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <span className="text-sm text-gray-600">Project image unavailable</span>
        )}
      </div>

      {/* Content */}
      <div className="p-6">
        <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
          {project.type}
        </span>
        <h3 className="mt-2 text-xl font-bold text-gray-900">
          {project.title}
        </h3>
        <div className="mt-2 flex items-center text-gray-600">
          <MapPinIcon className="h-4 w-4 mr-1" />
          <span className="text-sm">{project.location}</span>
        </div>
      </div>
    </div>
  );
}
