import Image from 'next/image';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Instagram, Mail } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import TelegramIcon from '@/components/icons/telegram';
import WhatsAppIcon from '@/components/icons/whatsapp';
import XLogoIcon from '@/components/icons/x-logo';

export default function Home() {
  const bgImage = PlaceHolderImages.find(p => p.id === 'background-woman-red');
  const profileImage = PlaceHolderImages.find(p => p.id === 'profile-pic-woman');

  const socialLinks = [
    { name: 'GRUPO VIP 🔥', href: '#', icon: <TelegramIcon className="w-6 h-6" /> },
    { name: 'MY WISHLIST', href: '#', icon: null },
    { name: 'LATEST POST', href: '#', icon: null },
  ];

  return (
    <div className="relative flex flex-col items-center w-full min-h-screen bg-background text-foreground animate-in fade-in duration-1000">
      {/* Background Image */}
      {bgImage && (
        <Image
          src={bgImage.imageUrl}
          alt={bgImage.description}
          fill
          className="object-cover object-center blur-sm"
          data-ai-hint={bgImage.imageHint}
          priority
        />
      )}

      {/* Gradient Overlays */}
      <div className="absolute top-0 left-0 w-full h-1/3 bg-gradient-to-b from-background/80 to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-1/3 bg-gradient-to-t from-background/80 to-transparent" />

      {/* Main Content */}
      <main className="relative z-10 flex flex-col items-center justify-between w-full max-w-sm min-h-screen px-6 py-8 sm:px-8">
        {/* Header */}
        <header className="flex flex-col items-center text-center mt-8">
          <Avatar className="w-24 h-24 border-2 border-white">
            {profileImage && (
              <AvatarImage src={profileImage.imageUrl} alt={profileImage.description} data-ai-hint={profileImage.imageHint} />
            )}
            <AvatarFallback>BL</AvatarFallback>
          </Avatar>
          <h1 className="mt-4 text-2xl font-bold text-white font-headline">
            Baddiemi links
          </h1>
          <p className="mt-2 text-base text-gray-200">
            Welcome! Linking my world 🌍
          </p>
        </header>

        {/* Links */}
        <section className="flex flex-col w-full gap-4 my-8">
          {socialLinks.map((link) => (
            <Button
              key={link.name}
              variant="outline"
              className="w-full h-16 text-base font-bold text-white border-2 border-white rounded-full bg-black/30 backdrop-blur-sm hover:bg-accent hover:text-accent-foreground hover:border-accent"
              asChild
            >
              <a href={link.href} target="_blank" rel="noopener noreferrer">
                {link.icon}
                <span>{link.name}</span>
              </a>
            </Button>
          ))}
        </section>

        {/* Footer */}
        <footer className="flex flex-col items-center gap-6 mb-4">
          <div className="flex items-center gap-6">
            <a href="#" aria-label="Instagram" className="text-white transition-colors hover:text-accent">
              <Instagram className="w-7 h-7" />
            </a>
            <a href="#" aria-label="X" className="text-white transition-colors hover:text-accent">
              <XLogoIcon className="w-6 h-6" />
            </a>
            <a href="#" aria-label="WhatsApp" className="text-white transition-colors hover:text-accent">
              <WhatsAppIcon className="w-7 h-7" />
            </a>
            <a href="#" aria-label="Email" className="text-white transition-colors hover:text-accent">
              <Mail className="w-7 h-7" />
            </a>
          </div>
          <p className="text-xs text-gray-300">Site seguro</p>
        </footer>
      </main>
    </div>
  );
}
