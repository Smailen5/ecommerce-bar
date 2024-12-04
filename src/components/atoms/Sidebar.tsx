import { navigationLinks } from "@/config/navigation";
import Link from "next/link";
import { Button } from "../ui/button";

export default function Sidebar({
  isOpen,
  setIsOpen,
}: {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}) {
  const handleLinkClick = () => {
    setIsOpen(false);
  };

  return (
    <>
      <div
        className={`fixed inset-0 z-40 bg-background/80 transition-opacity duration-300 md:hidden ${
          isOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={() => setIsOpen(false)}
      />

      <div
        className={`fixed inset-y-0 right-0 top-0 z-50 w-64 transform border-l bg-background shadow-lg transition-transform duration-300 ease-in-out ${
          isOpen ? "translate-x-0" : "translate-x-full"
        } md:hidden`}
      >
        <div className="p-4">
          <Button
            onClick={() => setIsOpen(false)}
            variant="destructive"
            className="mb-4 w-full"
          >
            Chiudi
          </Button>
          <ul className="space-y-4">
            {navigationLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="block py-2 text-foreground hover:text-muted-foreground"
                  onClick={handleLinkClick}
                >
                  {link.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}
