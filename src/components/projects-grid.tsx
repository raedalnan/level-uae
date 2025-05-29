import { Destination } from "@/lib/types";
import DestinationCard from "./destination-card";

const topDestinations: Destination[] = [
  {
    id: 1,
    name: "M/s. Bridge education DMCC",
    price: "",
    duration: "Jumeirah Village, Dubai, UAE",
    image: "/italy.jpg",
  },
  {
    id: 2,
    name: "A New Icon Rising in Arjan",
    price: "",
    duration: "Dubai, UAE",
    image: "/london.jpg",
  },
  {
    id: 3,
    name: "AZIZI VENICE",
    price: "RESEDENTIAL BUILDING",
    duration: "Dubai, UAE",
    image: "/europe.jpg",
  },
];

export default function DestinationGrid() {
  return (
    <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3">
      {topDestinations.map((item) => (
        <DestinationCard key={item.id} destination={item} />
      ))}
    </div>
  );
}
