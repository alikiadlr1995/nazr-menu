import {
  SparklesIcon,
  HeartIcon,
  BuildingLibraryIcon,
  TagIcon,
} from "@heroicons/react/24/outline";

interface MenuIconProps {
  slug: string;
  level: number;
  className?: string;
}

export const MenuIcon: React.FC<MenuIconProps> = ({
  slug,
  level,
  className,
}) => {
  if (level === 0) {
    if (slug.includes("farhangi"))
      return <SparklesIcon className={className} />;
    if (slug.includes("darman")) return <HeartIcon className={className} />;
    if (slug.includes("omran"))
      return <BuildingLibraryIcon className={className} />;
  }
  return <TagIcon className={className} />;
};

export const getHeaderIcon = (slug: string) => {
  if (slug.includes("farhangi")) return <SparklesIcon className="w-6 h-6" />;
  if (slug.includes("darman")) return <HeartIcon className="w-6 h-6" />;
  if (slug.includes("omran"))
    return <BuildingLibraryIcon className="w-6 h-6" />;
  return <SparklesIcon className="w-6 h-6" />;
};
