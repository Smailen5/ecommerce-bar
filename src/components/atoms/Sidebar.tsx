import { Button } from '../ui/button';
import { navigationLinks } from '@/config/navigation';
import Link from 'next/link';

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
        className={`fixed inset-0 bg-background/80 transition-opacity duration-300 md:hidden z-40 ${
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => setIsOpen(false)}
      />

      <div
        className={`fixed inset-y-0 right-0 top-0 w-64 bg-background border-l shadow-lg transform transition-transform duration-300 ease-in-out z-50 ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        } md:hidden`}
      >
        <div className='p-4'>
          <Button
            onClick={() => setIsOpen(false)}
            variant='destructive'
            className='mb-4 w-full'
          >
            Chiudi
          </Button>
          <ul className='space-y-4'>
            {navigationLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className='block text-foreground hover:text-muted-foreground py-2'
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
