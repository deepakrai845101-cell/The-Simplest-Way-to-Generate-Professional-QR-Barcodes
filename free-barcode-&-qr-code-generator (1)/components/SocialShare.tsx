
import React from 'react';
import { MessageCircle, Facebook, Twitter, Instagram } from 'lucide-react';

interface SocialShareProps {
  imageUrl?: string;
}

const SocialShare: React.FC<SocialShareProps> = ({ imageUrl }) => {
  const shareUrl = window.location.href;
  const message = "Check out this free Barcode & QR Generator!";

  const links = [
    {
      name: 'WhatsApp',
      icon: <MessageCircle className="w-5 h-5" />,
      color: 'bg-[#25D366]',
      url: `https://wa.me/?text=${encodeURIComponent(message + ' ' + shareUrl)}`
    },
    {
      name: 'Facebook',
      icon: <Facebook className="w-5 h-5" />,
      color: 'bg-[#1877F2]',
      url: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`
    },
    {
      name: 'Twitter',
      icon: <Twitter className="w-5 h-5" />,
      color: 'bg-[#1DA1F2]',
      url: `https://twitter.com/intent/tweet?text=${encodeURIComponent(message)}&url=${encodeURIComponent(shareUrl)}`
    }
  ];

  return (
    <div className="flex flex-wrap justify-center gap-4">
      {links.map((link) => (
        <a
          key={link.name}
          href={link.url}
          target="_blank"
          rel="noopener noreferrer"
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-white font-medium transition-transform hover:scale-105 active:scale-95 ${link.color}`}
        >
          {link.icon}
          <span className="text-sm">{link.name}</span>
        </a>
      ))}
      <button
        onClick={() => {
            alert('To share on Instagram: Download your code, then open Instagram Notes or Stories to upload it!');
        }}
        className="flex items-center gap-2 px-4 py-2 rounded-lg text-white font-medium bg-gradient-to-br from-[#833ab4] via-[#fd1d1d] to-[#fcb045] transition-transform hover:scale-105 active:scale-95"
      >
        <Instagram className="w-5 h-5" />
        <span className="text-sm">Instagram</span>
      </button>
    </div>
  );
};

export default SocialShare;
