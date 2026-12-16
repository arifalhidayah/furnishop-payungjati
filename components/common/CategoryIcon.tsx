import {
  Coffee,
  Umbrella,
  Waves,
  Armchair,
  UtensilsCrossed,
  Trees,
  Home,
  LayoutGrid,
} from "lucide-react";

interface Props {
  slug: string;
  className?: string;
}

export default function CategoryIcon({ slug, className = "h-5 w-5" }: Props) {
  switch (slug) {
    case "meja-payung-kafe":
      return <Coffee className={className} />;
    case "meja-payung-taman":
      return <Umbrella className={className} />;
    case "sunbed-lounger-kolam":
      return <Waves className={className} />;
    case "kursi-malas-santai":
      return <Armchair className={className} />;
    case "meja-makan-outdoor":
      return <UtensilsCrossed className={className} />;
    case "ayunan-jati-outdoor":
      return <Trees className={className} />;
    case "gazebo-tenda-taman":
      return <Home className={className} />;
    default:
      return <LayoutGrid className={className} />;
  }
}
