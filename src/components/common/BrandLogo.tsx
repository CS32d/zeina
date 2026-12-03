import logo from "@/assets/images/events-box-logo.svg";

interface BrandLogoProps {
  className?: string;
}

export function BrandLogo({ className = "" }: BrandLogoProps) {
  return (
    <img
      src={logo}
      alt="Events Box"
      className={`block h-12 w-auto object-contain sm:h-14 ${className}`}
    />
  );
}
