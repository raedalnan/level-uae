'use client';

import { useState } from 'react';
import ProjectCard from './ProjectCard';
import ProjectModal from './ProjectModal';
import { Project } from './types';

const projects: Project[] = [
  
  {
    "id": 1,
    "title": "M/s. Bridge education DMCC",
    "type": "Residential + Retail",
    "location": "Jumeirah Village, Dubai, UAE",
    "images": [
      "/DMCC.jpg",
      "/azizi.jpg"
    ],
    "description": "G+3P Upper+17+R Residential + Retail\n\nScope of Work:\nBIM Modelling ARCH, ID, STR and MEP to LOD 500 for BoQ Extraction.",
    "year": 2023,
    "team": "LEVEL Consultancy",
    "status": "Completed"
  },
  {
    "id": 2,
    "title": "A New Icon Rising in Arjan",
    "type": "Residential & Commercial",
    "location": "Dubai, UAE",
    "images": [
      "/arjan.jpg"
    ],
    "description": "Proposed B+G + 1P+16FLOORS RESIDENTIAL & Commercial Building\n\nScope of Work:\nDeveloping the interior design from concept to LOD350. Scope includes technical arch, STR, MEB and interior design requiring attention to detail, coordination and innovation.",
    "year": 2023,
    "team": "LEVEL Consultancy",
    "status": "Ongoing"
  },
  {
    "id": 3,
    "title": "AZIZI VENICE",
    "type": "Residential Building",
    "location": "Dubai, UAE",
    "images": [
      "/azizi.jpg"
    ],
    "description": "Inspired by Venetian architecture, reflected in both exterior and interior design elements.\n\nScope of Work:\nTechnical interior design and smooth coordination between architecture, structure, and MEP. Developed to LOD350.",
    "year": 2023,
    "team": "LEVEL Consultancy",
    "status": "Completed"
  },
  {
    "id": 4,
    "title": "NASHAMA TOWERS",
    "type": "Residential Building",
    "location": "Dubai, UAE",
    "images": [
      "/nashama.jpg"
    ],
    "description": "High-end modern architecture for a mixed-use development.\n\nScope of Work:\nArchitecture, structure, MEP, infrastructure, and landscape up to LOD500 with 5D simulation.",
    "year": 2023,
    "team": "LEVEL Consultancy",
    "status": "Completed"
  },
  {
    "id": 5,
    "title": "A New Icon Rising in Meydan",
    "type": "Residential & Commercial",
    "location": "Meydan Avenue, Dubai, UAE",
    "images": [
      "/meydan.jpg"
    ],
    "description": "G+4 Floors + Roof Residential & Commercial Building.\n\nScope of Work:\nInterior design from concept to LOD350. Scope includes architecture, STR, MEB and interior design.",
    "year": 2023,
    "team": "LEVEL Consultancy",
    "status": "In Progress"
  },
  {
    "id": 6,
    "title": "MAJAN",
    "type": "Residential Building",
    "location": "Wadi Al Safa, UAE",
    "images": [
      "/majan.jpg"
    ],
    "description": "28+G+3P+12 FL Residential Building. Mix of 3, 4, 5, and 6-bedroom villas.\n\nScope of Work:\nInterior design to LOD350. Includes architecture, STR, MEB and coordination.",
    "year": 2023,
    "team": "LEVEL Consultancy",
    "status": "In Progress"
  },
  {
    "id": 7,
    "title": "ALTA BY METEORA",
    "type": "Residential Building",
    "location": "Alta, Dubai, UAE",
    "images": [
      "/alta.jpg"
    ],
    "description": "High-end luxury development focused on style and functionality.\n\nScope of Work:\nConcept design, architecture, landscape, interior design, municipality submission and development to LOD350.",
    "year": 2023,
    "team": "LEVEL Consultancy",
    "status": "In Progress"
  },
  {
    "id": 8,
    "title": "WADI SAFA VILLAS",
    "type": "Residential Villas",
    "location": "Mohammed Bin Rashid Al Maktoum City, Dubai, UAE",
    "images": [
      "/wadi.jpg"
    ],
    "description": "Master plan featuring 4 types of villas.\n\nScope of Work:\nArchitecture, structure, MEP, infrastructure, landscape up to LOD500 with 5D simulation.",
    "year": 2023,
    "team": "LEVEL Consultancy",
    "status": "In Progress"
  },
  {
    "id": 9,
    "title": "Al Reeman II Phase 03",
    "type": "Residential Villas",
    "location": "Nurol Al Shamkha, Abu Dhabi, UAE",
    "images": [
      "/reeman.jpg"
    ],
    "description": "557 villas, 50-hectare infrastructure project.\n\nScope of Work:\nConstruction Engineering, LOD 400 & 500 for buildings, LOD 300 for infrastructure, BIM modeling.",
    "year": 2023,
    "team": "LEVEL Consultancy",
    "status": "In Progress"
  },
  {
    "id": 10,
    "title": "The Sustainable City",
    "type": "Residential Cluster",
    "location": "Yas Island, Abu Dhabi, UAE",
    "images": [
      "/sustainable.jpg"
    ],
    "description": "864 condominiums and townhouses in 10 car-free clusters.\n\nScope of Work:\n138 villas & 37 hectares infra. LOD 400/500 for buildings and LOD 300 for infra. BIM modeling.",
    "year": 2023,
    "team": "LEVEL Consultancy",
    "status": "In Progress"
  },
  {
    "id": 11,
    "title": "Ambassador School",
    "type": "Educational",
    "location": "Dubai, UAE",
    "images": [
      "/ambassador1.jpg",
      "/ambassador2.jpg"
    ],
    "description": "M/s. Bridge education DMCC\n\nScope of Work: LOD 350 - BIM Modelling, DOC ARCH, ID, STR and MEP.",
    "year": 2023,
    "team": "Bridge DMCC Team",
    "status": "Completed"
  },
  {
    "id": 12,
    "title": "Veterinary Services Complex",
    "type": "Government",
    "location": "Al Warsan, Dubai, UAE",
    "images": [
      "/veterinary1.jpg",
      "/veterinary2.jpg"
    ],
    "description": "Dubai Municipality City Beautification and Public Projects Department General Projects Design Section\n\nScope of Work: LOD 350 to 500 BIM Modelling, BoQ, QS, ARCH, STR and MEP.",
    "year": 2023,
    "team": "Dubai Municipality",
    "status": "Completed"
  },
  {
    "id": 13,
    "title": "Basra Park Project",
    "type": "Cultural",
    "location": "Basra, Iraq",
    "images": [
      "/basra1.jpg",
      "/basra2.jpg"
    ],
    "description": "Combining architectural elegance with cultural significance.\n\nScope of Work: Developing the Basra Park project from concept to LOD350, covering architectural, structural integration.",
    "year": 2023,
    "team": "Basra Development Group",
    "status": "In Progress"
  },
  {
    "id": 14,
    "title": "Shoaiba Administration",
    "type": "Government",
    "location": "Rafawid, KSA",
    "images": [
      "/shoaiba1.jpg",
      "/shoaiba2.jpg"
    ],
    "description": "Shoaiba Administration Building for Shoaiba Power and Desalination Plant\n\nScope of Work: Detailed design of Administration Building. Architecture, Structural & MEP. LOD 350 Structural, Architectural BIM Modelling.",
    "year": 2023,
    "team": "F2i + Saudi Team",
    "status": "Completed"
  },
  {
    "id": 15,
    "title": "Shahama Port Buildings",
    "type": "Infrastructure",
    "location": "Shahama, Abu Dhabi, UAE",
    "images": [
      "/shahama1.jpg",
      "/shahama2.jpg"
    ],
    "description": "Port buildings with contemporary design for maritime operations.\n\nScope of Work: Detailed design of 5 port buildings incl. showroom, warehouses, workshops. LOD 300 Structural, Architectural BIM Modelling.",
    "year": 2023,
    "team": "AD Ports | AECOM",
    "status": "In Progress"
  },
  {
    "id": 16,
    "title": "IGO 101",
    "type": "Residential",
    "location": "Dubai, UAE",
    "images": [
      "/igo1.jpg",
      "/igo2.jpg"
    ],
    "description": "Residential Tower with MEP focus.\n\nScope of Work: LOD 300. MEP Design for Residential Tower (6B + GF + 31 Floors).",
    "year": 2023,
    "team": "F2i",
    "status": "In Progress"
  },
  {
    "id": 17,
    "title": "NEOM Circular City Water Reservoirs",
    "type": "Infrastructure",
    "location": "NEOM, KSA",
    "images": [
      "/neom1.jpg",
      "/neom2.jpg",
      "/neom3.jpg",
      "/neom4.jpg"
    ],
    "description": "NEOM Circular City Water & Infra works\n\nScope of Work: Design of 3 sites, 15+ auxiliary buildings, 2 reservoirs, culverts, roads. LOD 350 Structural, Architectural, MEP & Infra BIM Modelling.",
    "year": 2023,
    "team": "Shapoorji | Artelia",
    "status": "In Progress"
  },
  {
    "id": 18,
    "title": "Alitihad School",
    "type": "Educational",
    "location": "Dubai, UAE",
    "images": [
      "/alitihad1.jpg",
      "/alitihad2.jpg",
      "/alitihad3.jpg",
      "/alitihad4.jpg"
    ],
    "description": "Interior design-led educational environment.\n\nScope of Work: Concept interior design, landscape, LOD350. Structured delivery from design to execution.",
    "year": 2023,
    "team": "F2i",
    "status": "In Progress"
  },
  {
    "id": 19,
    "title": "Saadiyat Island Infrastructure Development",
    "type": "Infrastructure",
    "location": "Saadiyat, Abu Dhabi, UAE",
    "images": [
      "/saadiyat1.jpg"
    ],
    "description": "Development of roads, public spaces & luxury infrastructure.\n\nScope of Work: 18 SQKm wide infra dev. LOD 400 & 500 Infra BIM Modelling. Scope includes landscape, culverts, bridges, utilities.",
    "year": 2023,
    "team": "Aldar | Arcadis",
    "status": "In Progress"
  }
];

export default function ProjectsPage() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <div className="min-h-screen bg-white py-16 px-4 sm:px-6 lg:px-8">
      {/* Header Section */}
      <div className="text-center mb-16">
        <span className="text-sm font-semibold text-primary uppercase tracking-wider">
          Our Work
        </span>
        <h1 className="mt-2 text-4xl font-serif font-bold text-navy sm:text-5xl">
          Recent Projects
        </h1>
      </div>

      {/* Projects Grid */}
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onClick={() => setSelectedProject(project)}
            />
          ))}
        </div>
      </div>

      {/* Modal */}
      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </div>
  );
}
