import type { Project } from "@/features/projects/types";
import Image from "next/image";
import Link from "next/link";
import { FaLocationArrow } from "react-icons/fa";

export default function ProjectPreviewCard({ project }: { project: Project }) {
  return (
    <Link href="/projects">
      <div className="cursor-pointer shadow-xl hover:shadow-2xl rounded-md overflow-hidden relative h-[457px]">
        {project.images[0] && (
          <Image
            className="object-cover z-0"
            fill
            src={project.images[0]}
            alt=""
          />
        )}
        <div className="absolute bottom-0 left-0 right-0 z-10 px-6 pt-4 pb-10 bg-white">
          <h5 className="flex justify-between text-primary text-xl font-bold font-poppins items-center">
            {project.title}
          </h5>
          <p className="mt-5 flex gap-2 items-center capitalize text-lg">
            <FaLocationArrow className="text-black" />
            {project.location}
          </p>
        </div>
      </div>
    </Link>
  );
}
