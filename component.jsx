import React, { useState, useEffect } from 'react';
import { Star, Moon, Heart, Sparkles, MessageCircle, Shuffle, X, Send, Eye, Zap, Crown, Sun, Shield, Volume2, VolumeX } from 'lucide-react';

// Holographic Card Component
const HolographicCard = React.memo(({ children, className = '' }) => {
  const [isActive, setIsActive] = useState(false);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [pointerX, setPointerX] = useState(50);
  const [pointerY, setPointerY] = useState(50);
  const [backgroundX, setBackgroundX] = useState(50);
  const [backgroundY, setBackgroundY] = useState(50);
  const [pointerFromCenter, setPointerFromCenter] = useState(0);
  const [cardOpacity, setCardOpacity] = useState(0);

  const handleMouseMove = (e) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotY = ((x - centerX) / centerX) * 15;
    const rotX = ((centerY - y) / centerY) * 15;

    setRotateX(rotX);
    setRotateY(rotY);
    setPointerX((x / rect.width) * 100);
    setPointerY((y / rect.height) * 100);
    setBackgroundX(((x / rect.width) * 100) - 50);
    setBackgroundY(((y / rect.height) * 100) - 50);

    const distance = Math.sqrt(Math.pow(x - centerX, 2) + Math.pow(y - centerY, 2));
    const maxDistance = Math.sqrt(Math.pow(centerX, 2) + Math.pow(centerY, 2));
    setPointerFromCenter(distance / maxDistance);
    setCardOpacity(Math.min(pointerFromCenter, 0.8));
  };

  const handleMouseEnter = () => {
    setIsActive(true);
  };

  const handleMouseLeave = () => {
    setIsActive(false);
    setRotateX(0);
    setRotateY(0);
    setPointerX(50);
    setPointerY(50);
    setBackgroundX(50);
    setBackgroundY(50);
    setPointerFromCenter(0);
    setCardOpacity(0);
  };

  return (
    <div
      className={`${className}`}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{
        perspective: '600px',
        transformStyle: 'preserve-3d',
        position: 'relative'
      }}
    >
      <div
        style={{
          width: '320px',
          height: '480px',
          borderRadius: '24px',
          position: 'relative',
          background: `radial-gradient(farthest-side circle at ${pointerX}% ${pointerY}%, hsla(266, 100%, 90%, ${cardOpacity}) 4%, hsla(266, 0%, 60%, 0) 100%), radial-gradient(35% 52% at 55% 20%, #00ffaac4 0%, #073aff00 100%), radial-gradient(100% 100% at 50% 50%, #00c1ffff 1%, #073aff00 76%), conic-gradient(from 124deg at 50% 50%, #c137ffff 0%, #07c6ffff 40%, #07c6ffff 60%, #c137ffff 100%)`,
          overflow: 'hidden',
          transformStyle: 'preserve-3d',
          transition: isActive ? 'transform 0.1s ease' : 'transform 1s ease',
          transform: `rotateY(${rotateY}deg) rotateX(${rotateX}deg)`,
          boxShadow: isActive ? '0 25px 50px rgba(0, 193, 255, 0.3)' : '0 10px 30px rgba(0, 0, 0, 0.3)'
        }}
      >
        {/* Inner card */}
        <div
          style={{
            position: 'absolute',
            inset: '1px',
            borderRadius: '24px',
            background: 'linear-gradient(145deg, #2d2333 0%, #3a5e74 100%)',
            overflow: 'hidden'
          }}
        />

        {/* Shine effect */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            zIndex: 3,
            background: `repeating-linear-gradient(0deg, hsl(53, 100%, 69%) 5%, hsl(93, 100%, 69%) 10%, hsl(176, 100%, 76%) 15%, hsl(228, 100%, 74%) 20%, hsl(283, 100%, 73%) 25%, hsl(2, 100%, 73%) 30%, hsl(53, 100%, 69%) 35%), repeating-linear-gradient(-45deg, #0e152e 0%, hsl(180, 10%, 60%) 3.8%, hsl(180, 29%, 66%) 4.5%, hsl(180, 10%, 60%) 5.2%, #0e152e 10%, #0e152e 12%)`,
            backgroundPosition: `0 ${backgroundY}%, ${backgroundX}% ${backgroundY}%`,
            backgroundSize: '100% 48px, 8px 30px',
            mask: `radial-gradient(farthest-side circle at ${pointerX}% ${pointerY}%, transparent 2.7%, white 30.5%)`,
            WebkitMask: `radial-gradient(farthest-side circle at ${pointerX}% ${pointerY}%, transparent 2.7%, white 30.5%)`,
            opacity: pointerFromCenter * 0.6
          }}
        />

        {/* Content */}
        <div style={{ position: 'relative', zIndex: 4, height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          {children}
        </div>
      </div>
    </div>
  );
});

// Testimonial Card Component
function TestimonialCard({ testimonial, author, profileImage, handleShuffle, position }) {
  const [isActive, setIsActive] = useState(false);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [pointerX, setPointerX] = useState(50);
  const [pointerY, setPointerY] = useState(50);
  const [backgroundX, setBackgroundX] = useState(50);
  const [backgroundY, setBackgroundY] = useState(50);
  const [pointerFromCenter, setPointerFromCenter] = useState(0);
  const [cardOpacity, setCardOpacity] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 640);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const handleMouseMove = (e) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotY = ((x - centerX) / centerX) * 15;
    const rotX = ((centerY - y) / centerY) * 15;

    setRotateX(rotX);
    setRotateY(rotY);
    setPointerX((x / rect.width) * 100);
    setPointerY((y / rect.height) * 100);
    setBackgroundX(((x / rect.width) * 100) - 50);
    setBackgroundY(((y / rect.height) * 100) - 50);

    const distance = Math.sqrt(Math.pow(x - centerX, 2) + Math.pow(y - centerY, 2));
    const maxDistance = Math.sqrt(Math.pow(centerX, 2) + Math.pow(centerY, 2));
    setPointerFromCenter(distance / maxDistance);
    setCardOpacity(Math.min(pointerFromCenter, 0.8));
  };

  const handleMouseEnter = () => {
    setIsActive(true);
  };

  const handleMouseLeave = () => {
    setIsActive(false);
    setRotateX(0);
    setRotateY(0);
    setPointerX(50);
    setPointerY(50);
    setBackgroundX(50);
    setBackgroundY(50);
    setPointerFromCenter(0);
    setCardOpacity(0);
  };

  const positionStyles = {
    front: {
      zIndex: 3,
      transform: 'translateX(0px) translateZ(0px) scale(1)',
      filter: 'blur(0px)'
    },
    middle: {
      zIndex: 2,
      transform: isMobile ? 'translateX(12px) translateZ(-100px) scale(0.95)' : 'translateX(20px) translateZ(-100px) scale(0.95)',
      filter: 'blur(1px)'
    },
    back: {
      zIndex: 1,
      transform: isMobile ? 'translateX(24px) translateZ(-200px) scale(0.9)' : 'translateX(40px) translateZ(-200px) scale(0.9)',
      filter: 'blur(2px)'
    }
  };

  return (
    <div
      className="absolute cursor-pointer transition-all duration-300"
      style={{
        ...positionStyles[position],
        perspective: '600px',
        transformStyle: 'preserve-3d'
      }}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={handleShuffle}
    >
      <div
        style={{
          width: isMobile ? '220px' : '280px',
          height: '200px',
          borderRadius: '16px',
          position: 'relative',
          background: `radial-gradient(farthest-side circle at ${pointerX}% ${pointerY}%, hsla(266, 100%, 90%, ${cardOpacity}) 4%, hsla(266, 0%, 60%, 0) 100%), radial-gradient(35% 52% at 55% 20%, #00ffaac4 0%, #073aff00 100%), radial-gradient(100% 100% at 50% 50%, #00c1ffff 1%, #073aff00 76%), conic-gradient(from 124deg at 50% 50%, #c137ffff 0%, #07c6ffff 40%, #07c6ffff 60%, #c137ffff 100%)`,
          overflow: 'hidden',
          transformStyle: 'preserve-3d',
          transition: isActive ? 'transform 0.1s ease' : 'transform 1s ease',
          transform: `rotateY(${rotateY}deg) rotateX(${rotateX}deg)`,
          boxShadow: isActive ? '0 15px 30px rgba(0, 193, 255, 0.3)' : '0 5px 15px rgba(0, 0, 0, 0.3)'
        }}
      >
        <div
          style={{
            position: 'absolute',
            inset: '1px',
            borderRadius: '16px',
            background: 'linear-gradient(145deg, #1e1b2e 0%, #2a3f54 100%)',
            overflow: 'hidden'
          }}
        />
        
        <div
          style={{
            position: 'absolute',
            inset: 0,
            zIndex: 3,
            background: `repeating-linear-gradient(0deg, hsl(53, 100%, 69%) 5%, hsl(93, 100%, 69%) 10%, hsl(176, 100%, 76%) 15%, hsl(228, 100%, 74%) 20%, hsl(283, 100%, 73%) 25%, hsl(2, 100%, 73%) 30%, hsl(53, 100%, 69%) 35%)`,
            backgroundPosition: `0 ${backgroundY}%, ${backgroundX}% ${backgroundY}%`,
            backgroundSize: '300px 300px, 200% 200%',
            mixBlendMode: 'color-dodge',
            opacity: isActive ? 0.5 : 0,
            transition: 'opacity 0.3s ease'
          }}
        />
        
        <div className="relative z-10 p-6 h-full flex flex-col justify-between text-white">
          <div className="flex items-start mb-3">
            <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-purple-300 mr-3 flex-shrink-0">
              <img 
                src={profileImage} 
                alt={`Foto de ${author.split(' ')[0]}`}
                loading="lazy" decoding="async" className="w-full h-full object-cover"
              />
            </div>
            <div className="flex-1">
              <div className="flex text-yellow-400 mb-1">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
              </div>
            </div>
          </div>
          <p className="text-xs sm:text-sm text-slate-200 mb-4 leading-relaxed">
            "{testimonial}"
          </p>
          <p className="text-xs text-slate-400 font-medium">
            {author}
          </p>
        </div>
      </div>
    </div>
  );
}

// Marquee Component
function Marquee({ children, vertical = false, reverse = false, repeat = 1, pauseOnHover = false, className = '', ...props }) {
  const direction = vertical ? (reverse ? 'column-reverse' : 'column') : (reverse ? 'row-reverse' : 'row');
  const duration = '40s';
  
  const marqueeStyle = {
    display: 'flex',
    flexDirection: direction,
    gap: '1rem',
    animation: `marquee ${duration} linear infinite`,
    animationPlayState: pauseOnHover ? 'running' : 'running'
  };

  const items = Array.from({ length: repeat }, (_, i) => (
    <div key={i} style={{ display: 'flex', flexDirection: direction, gap: '1rem' }}>
      {children}
    </div>
  ));

  return (
    <div 
      className={`overflow-hidden ${className}`} 
      style={{ maskImage: vertical ? 'linear-gradient(to bottom, transparent, white 10%, white 90%, transparent)' : 'linear-gradient(to right, transparent, white 10%, white 90%, transparent)' }}
      onMouseEnter={(e) => pauseOnHover && (e.currentTarget.querySelector('[style*="animation"]').style.animationPlayState = 'paused')}
      onMouseLeave={(e) => pauseOnHover && (e.currentTarget.querySelector('[style*="animation"]').style.animationPlayState = 'running')}
      {...props}
    >
      <div style={marqueeStyle}>
        {items}
      </div>
    </div>
  );
}

// User Rank Card Component
function UserRankCard({ name, country, reading, rating, img }) {
  return (
    <div className="bg-gradient-to-br from-purple-800/50 to-indigo-800/50 backdrop-blur-sm rounded-lg p-3 border border-purple-400/30 w-full max-w-[140px] flex-shrink-0 mx-1">
      <div className="text-center mb-2">
        <div className="w-8 h-8 rounded-full overflow-hidden border-2 border-purple-300 mx-auto mb-1">
          <img src={img} alt={name} loading="lazy" decoding="async" className="w-full h-full object-cover" />
        </div>
        <h4 className="text-xs font-semibold text-purple-100 truncate">{name}</h4>
        <div className="flex items-center justify-center">
          <span className="text-xs mr-1">{country}</span>
          <div className="flex">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className={`w-2 h-2 ${i < rating ? 'text-yellow-400 fill-current' : 'text-gray-400'}`} />
            ))}
          </div>
        </div>
      </div>
      <div className="bg-black/40 rounded p-2">
        <p className="text-xs text-purple-200 leading-tight line-clamp-3">"{reading}"</p>
      </div>
    </div>
  );
}

// User Rank Marquee Section
function UserRankMarquee() {
  const userRankings = [
    {
      name: 'Luna Mystique',
      country: '🇧🇷',
      reading: 'Descobri minha verdadeira vocação através das cartas!',
      rating: 5,
      img: 'keys/luna-user?prompt=mystical%20woman%20with%20dark%20hair%20crystal%20jewelry%20spiritual%20aura%20tarot%20reader%20portrait'
    },
    {
      name: 'Carlos Espirito',
      country: '🇧🇷', 
      reading: 'As previsões se realizaram exatamente como o tarot disse!',
      rating: 5,
      img: 'keys/carlos-user?prompt=brazilian%20man%20spiritual%20beard%20wise%20eyes%20meditation%20portrait%20mystical'
    },
    {
      name: 'Jade Lunar',
      country: '🇺🇸',
      reading: 'Found my soulmate after the reading predicted it!',
      rating: 5,
      img: 'keys/jade-user?prompt=american%20woman%20blonde%20hair%20spiritual%20jewelry%20happy%20smile%20tarot%20believer'
    },
    {
      name: 'Ricardo Santos',
      country: '🇧🇷',
      reading: 'A orientação financeira mudou minha vida completamente!',
      rating: 4,
      img: 'keys/ricardo-user?prompt=brazilian%20businessman%20suit%20confident%20smile%20successful%20professional%20portrait'
    },
    {
      name: 'Isabella Moon',
      country: '🇮🇹',
      reading: 'Le carte hanno rivelato il mio vero destino!',
      rating: 5,
      img: 'keys/isabella-user?prompt=italian%20woman%20elegant%20dark%20hair%20mediterranean%20beauty%20mystical%20expression'
    },
    {
      name: 'Pedro Cosmos',
      country: '🇧🇷',
      reading: 'Nunca imaginei que o tarot fosse tão preciso!',
      rating: 5,
      img: 'keys/pedro-user?prompt=young%20brazilian%20man%20casual%20shirt%20surprised%20expression%20genuine%20smile'
    },
    {
      name: 'Sofia Crystal',
      country: '🇫🇷',
      reading: 'Les prédictions étaient incroyablement exactes!',
      rating: 4,
      img: 'keys/sofia-user?prompt=french%20woman%20chic%20style%20crystal%20necklace%20elegant%20sophisticated%20portrait'
    },
    {
      name: 'Miguel Astral',
      country: '🇧🇷',
      reading: 'O TarotIA me ajudou a tomar a decisão mais importante da vida!',
      rating: 5,
      img: 'keys/miguel-user?prompt=brazilian%20man%20casual%20thoughtful%20expression%20decision%20maker%20confident'
    },
  ];

  useEffect(() => {
    const existingStyle = document.querySelector('#marquee-styles');
    if (!existingStyle) {
      const style = document.createElement('style');
      style.id = 'marquee-styles';
      style.textContent = `
        @keyframes marquee-up {
          from { transform: translateY(100%); }
          to { transform: translateY(-100%); }
        }
        @keyframes marquee-down {
          from { transform: translateY(-100%); }
          to { transform: translateY(100%); }
        }
        .marquee-container {
          animation-duration: 30s;
          animation-timing-function: linear;
          animation-iteration-count: infinite;
        }
        .marquee-up {
          animation-name: marquee-up;
        }
        .marquee-down {
          animation-name: marquee-down;
        }
      `;
      document.head.appendChild(style);
    }
  }, []);

  return (
    <div className="absolute right-4 top-20 bottom-4 w-80 hidden md:block z-10">
      <div className="bg-black/60 backdrop-blur-md rounded-2xl p-4 border-2 border-purple-400/50 h-full shadow-2xl">
        <div className="text-center mb-4">
          <h3 className="text-lg font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-300 to-cyan-300">
            🏆 Rank dos Usuários
          </h3>
          <p className="text-xs text-purple-400">Leituras em destaque</p>
        </div>
        
        <div className="h-[calc(100%-80px)] relative overflow-hidden rounded-xl">
          {/* Coluna 1 - Movimento para cima */}
          <div className="absolute left-0 top-0 w-1/2 h-full overflow-hidden">
            <div className="marquee-container marquee-up flex flex-col gap-4">
              {[...userRankings.slice(0, 4), ...userRankings.slice(0, 4)].map((user, index) => (
                <UserRankCard key={`col1-${user.name}-${index}`} {...user} />
              ))}
            </div>
          </div>
          
          {/* Coluna 2 - Movimento para baixo */}
          <div className="absolute right-0 top-0 w-1/2 h-full overflow-hidden">
            <div className="marquee-container marquee-down flex flex-col gap-4">
              {[...userRankings.slice(4), ...userRankings.slice(4)].map((user, index) => (
                <UserRankCard key={`col2-${user.name}-${index}`} {...user} />
              ))}
            </div>
          </div>
          
          {/* Gradient overlays */}
          <div className="pointer-events-none absolute inset-x-0 top-0 h-1/4 bg-gradient-to-b from-black/80 to-transparent z-10"></div>
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-black/80 to-transparent z-10"></div>
        </div>
      </div>
    </div>
  );
}

// Testimonials Section
const TestimonialsSection = React.memo(() => {
  const testimonials = [
    {
      id: 1,
      testimonial: "O TarotIA mudou minha vida! As leituras são incrivelmente precisas e os tarólogos são fantásticos.",
      author: "Maria S. - Empresária",
      profileImage: "keys/maria-profile?prompt=professional%20businesswoman%20headshot%20smiling%20brunette%20wearing%20elegant%20blazer%20warm%20lighting%20corporate%20portrait"
    },
    {
      id: 2,
      testimonial: "Nunca acreditei em tarot, mas o TarotIA me conquistou. A tecnologia quântica é impressionante!",
      author: "João P. - Desenvolvedor",
      profileImage: "keys/joao-profile?prompt=young%20male%20software%20developer%20portrait%20glasses%20casual%20shirt%20friendly%20smile%20tech%20professional%20headshot"
    },
    {
      id: 3,
      testimonial: "As leituras personalizadas e a narração por voz fazem toda a diferença. Recomendo demais!",
      author: "Ana L. - Psicóloga",
      profileImage: "keys/ana-profile?prompt=professional%20female%20psychologist%20portrait%20warm%20expression%20shoulder%20length%20hair%20professional%20attire%20kind%20eyes"
    }
  ];

  const [positions, setPositions] = useState(["front", "middle", "back"]);

  const handleShuffle = () => {
    const newPositions = [...positions];
    newPositions.unshift(newPositions.pop());
    setPositions(newPositions);
  };

  return (
    <div className="text-center mb-16">
      <div className="mb-8 px-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-300 via-cyan-300 to-pink-300 mb-4">
          ⭐ O que nossos usuários dizem ⭐
        </h2>
        <p className="text-slate-300 text-base sm:text-lg mb-4">Descubra por que milhares confiam no TarotIA</p>
        
        <div className="text-center">
          <p className="text-xs sm:text-sm text-purple-300 bg-purple-900/30 backdrop-blur-sm inline-block px-3 sm:px-4 py-2 rounded-full border border-purple-400/30">
            💫 Clique nos cartões para ver mais depoimentos 💫
          </p>
        </div>
      </div>
      
      <div className="flex justify-center overflow-visible px-2 sm:px-8">
        <div className="relative h-[260px] w-full max-w-[320px] sm:max-w-[400px] sm:-ml-[60px] -ml-[15px]">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard
              key={testimonial.id}
              {...testimonial}
              handleShuffle={handleShuffle}
              position={positions[index]}
            />
          ))}
        </div>
      </div>

    </div>
  );
});

// User Rank Marquee para Home Page
const UserRankMarqueeHome = React.memo(() => {
  const userRankings = [
    {
      name: 'Ana Celestial',
      country: '🇧🇷',
      reading: 'Encontrei minha alma gêmea após a consulta!',
      rating: 5,
      img: 'keys/ana-celestial?prompt=brazilian%20woman%20long%20wavy%20hair%20spiritual%20smile%20crystal%20earrings%20mystical%20portrait'
    },
    {
      name: 'Marcus Vision',
      country: '🇺🇸',
      reading: 'The cards revealed my true career path perfectly!',
      rating: 5,
      img: 'keys/marcus-vision?prompt=american%20man%20professional%20beard%20confident%20expression%20business%20casual%20portrait'
    },
    {
      name: 'Isabella Rosa',
      country: '🇮🇹',
      reading: 'Le previsioni mi hanno guidata verso la felicità!',
      rating: 5,
      img: 'keys/isabella-rosa?prompt=italian%20woman%20elegant%20dark%20curly%20hair%20red%20lipstick%20sophisticated%20portrait'
    },
    {
      name: 'Jean-Luc Mystique',
      country: '🇫🇷',
      reading: 'Une révélation qui a transformé ma vie entière!',
      rating: 4,
      img: 'keys/jean-luc?prompt=french%20man%20artistic%20beard%20thoughtful%20eyes%20creative%20casual%20portrait'
    },
    {
      name: 'Akira Cosmic',
      country: '🇯🇵',
      reading: 'カードが私の未来を完璧に示してくれました！',
      rating: 5,
      img: 'keys/akira-cosmic?prompt=japanese%20man%20modern%20style%20gentle%20smile%20tech%20professional%20clean%20portrait'
    },
    {
      name: 'Carmen Luna',
      country: '🇪🇸',
      reading: 'Las cartas me ayudaron a superar mis miedos!',
      rating: 5,
      img: 'keys/carmen-luna?prompt=spanish%20woman%20mediterranean%20beauty%20warm%20smile%20bohemian%20style%20portrait'
    },
    {
      name: 'David Sterling',
      country: '🇬🇧',
      reading: 'Brilliant reading that changed my perspective entirely!',
      rating: 4,
      img: 'keys/david-sterling?prompt=british%20man%20distinguished%20salt%20pepper%20hair%20kind%20eyes%20gentleman%20portrait'
    },
    {
      name: 'Priya Starlight',
      country: '🇮🇳',
      reading: 'मेरे जीवन की दिशा बदल गई!',
      rating: 5,
      img: 'keys/priya-starlight?prompt=indian%20woman%20beautiful%20traditional%20jewelry%20bright%20smile%20cultural%20elegant%20portrait'
    },
    {
      name: 'Erik Nordkvist',
      country: '🇸🇪',
      reading: 'Otroligt noggrann spådom som förändrade allt!',
      rating: 5,
      img: 'keys/erik-nordkvist?prompt=swedish%20man%20blonde%20hair%20blue%20eyes%20minimalist%20style%20nordic%20portrait'
    },
    {
      name: 'Fatima Sahara',
      country: '🇲🇦',
      reading: 'الكوتش أرشدني إلى طريق النجاح!',
      rating: 4,
      img: 'keys/fatima-sahara?prompt=moroccan%20woman%20hijab%20elegant%20warm%20eyes%20cultural%20traditional%20portrait'
    },
    {
      name: 'Lucas Aurora',
      country: '🇦🇷',
      reading: 'El tarot me reveló secretos que cambiaron todo!',
      rating: 5,
      img: 'keys/lucas-aurora?prompt=argentinian%20man%20tango%20dancer%20passionate%20eyes%20artistic%20style%20portrait'
    },
    {
      name: 'Amara Sunshine',
      country: '🇳🇬',
      reading: 'The reading brought clarity to my confused mind!',
      rating: 5,
      img: 'keys/amara-sunshine?prompt=nigerian%20woman%20colorful%20headwrap%20joyful%20smile%20african%20beauty%20portrait'
    }
  ];

  useEffect(() => {
    const existingStyle = document.querySelector('#marquee-home-styles');
    if (!existingStyle) {
      const style = document.createElement('style');
      style.id = 'marquee-home-styles';
      style.textContent = `
        @keyframes marquee-horizontal-left {
          from { transform: translate3d(100%, 0, 0); }
          to { transform: translate3d(-100%, 0, 0); }
        }
        @keyframes marquee-horizontal-right {
          from { transform: translate3d(-100%, 0, 0); }
          to { transform: translate3d(100%, 0, 0); }
        }
        .marquee-home-container {
          animation-duration: 40s;
          animation-timing-function: linear;
          animation-iteration-count: infinite;
          will-change: transform;
          contain: layout;
        }
        .marquee-horizontal-left {
          animation-name: marquee-horizontal-left;
        }
        .marquee-horizontal-right {
          animation-name: marquee-horizontal-right;
        }
      `;
      document.head.appendChild(style);
    }
  }, []);

  return (
    <div className="relative h-[400px] w-full overflow-hidden rounded-2xl bg-gradient-to-br from-black/20 via-purple-900/10 to-black/20 border border-purple-400/30">
      <div className="absolute inset-0 flex flex-col gap-4 p-4">
        {/* Primeira linha - movimento da direita para esquerda */}
        <div className="flex gap-4 overflow-hidden h-1/3">
          <div className="marquee-home-container marquee-horizontal-left flex gap-4 flex-shrink-0">
            {[...userRankings.slice(0, 4), ...userRankings.slice(0, 4)].map((user, index) => (
              <UserRankCardHome key={`row1-${user.name}-${index}`} {...user} />
            ))}
          </div>
        </div>
        
        {/* Segunda linha - movimento da esquerda para direita */}
        <div className="flex gap-4 overflow-hidden h-1/3">
          <div className="marquee-home-container marquee-horizontal-right flex gap-4 flex-shrink-0">
            {[...userRankings.slice(4, 8), ...userRankings.slice(4, 8)].map((user, index) => (
              <UserRankCardHome key={`row2-${user.name}-${index}`} {...user} />
            ))}
          </div>
        </div>
        
        {/* Terceira linha - movimento da direita para esquerda */}
        <div className="flex gap-4 overflow-hidden h-1/3">
          <div className="marquee-home-container marquee-horizontal-left flex gap-4 flex-shrink-0" style={{ animationDelay: '-20s' }}>
            {[...userRankings.slice(8, 12), ...userRankings.slice(8, 12)].map((user, index) => (
              <UserRankCardHome key={`row3-${user.name}-${index}`} {...user} />
            ))}
          </div>
        </div>
      </div>
      
      {/* Gradient overlays */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-black/80 to-transparent z-10"></div>
      <div className="pointer-events-none absolute inset-y-0 right-0 w-1/4 bg-gradient-to-l from-black/80 to-transparent z-10"></div>
      <div className="pointer-events-none absolute inset-x-0 top-0 h-1/4 bg-gradient-to-b from-black/60 to-transparent z-10"></div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-black/60 to-transparent z-10"></div>
    </div>
  );
});

// User Rank Card para Home Page
const UserRankCardHome = React.memo(({ name, country, reading, rating, img }) => {
  return (
    <div className="bg-gradient-to-br from-purple-800/80 to-indigo-800/80 backdrop-blur-sm rounded-xl p-3 border border-purple-400/50 w-64 flex-shrink-0 shadow-lg hover:shadow-purple-500/30 transition-all duration-300 hover:scale-[1.02]">
      {/* Header com foto e info */}
      <div className="flex items-center gap-2 mb-3">
        <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-purple-300/70 flex-shrink-0">
          <img src={img} alt={name} loading="lazy" decoding="async" className="w-full h-full object-cover" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1 mb-1">
            <h4 className="text-xs font-bold text-white truncate">{name}</h4>
            <span className="text-sm flex-shrink-0">{country}</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className={`w-2.5 h-2.5 ${i < rating ? 'text-yellow-400 fill-current' : 'text-gray-500'}`} />
              ))}
            </div>
            <span className="text-[10px] text-purple-300 ml-1">({rating}.0)</span>
          </div>
        </div>
      </div>
      
      {/* Depoimento */}
      <div className="bg-black/60 rounded-lg p-2.5 border border-purple-500/20">
        <p className="text-xs text-purple-100 leading-snug line-clamp-3">
          "{reading}"
        </p>
      </div>
      
      {/* Badge de verificado */}
      <div className="flex justify-end mt-2">
        <div className="bg-green-500/20 border border-green-400/40 rounded-full px-2 py-0.5">
          <span className="text-[9px] text-green-300 font-semibold">✓ VERIFICADO</span>
        </div>
      </div>
    </div>
  );
});

export default function TarotIA() {
  // Add CSS animations
  useEffect(() => {
    const style = document.createElement('style');
    style.textContent = `
      @keyframes slideDown {
        from {
          opacity: 0;
          transform: translateY(-20px);
        }
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }
      .animate-slideDown {
        animation: slideDown 0.3s ease-out;
      }
      @keyframes audio-wave {
        0%, 100% { height: 1rem; }
        50% { height: 1.5rem; }
      }
      .audio-wave {
        animation: audio-wave 1s ease-in-out infinite;
      }
      @keyframes holographic-scan {
        0% { top: -100%; }
        100% { top: 100%; }
      }
      .holographic-scanner {
        animation: holographic-scan 2s ease-in-out infinite;
      }

    `;
    document.head.appendChild(style);

    return () => {
      document.head.removeChild(style);
    };
  }, []);

  // Initialize speech synthesis
  useEffect(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      setAudioSynthesis(window.speechSynthesis);
    }
  }, []);
  
  // All state declarations
  const [currentView, setCurrentView] = useState('home');
  const [selectedReader, setSelectedReader] = useState(null);
  const [chatMessages, setChatMessages] = useState([]);
  const [userInput, setUserInput] = useState('');
  const [drawnCards, setDrawnCards] = useState([]);
  const [isReading, setIsReading] = useState(false);
  const [expandedReading, setExpandedReading] = useState(null);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [showRegistration, setShowRegistration] = useState(false);
  const [showPlans, setShowPlans] = useState(false);
  const [userData, setUserData] = useState(null);
  const [registrationData, setRegistrationData] = useState({
    nome: '',
    idade: '',
    sexo: '',
    contato: ''
  });
  const [userDatabase, setUserDatabase] = useState([]);
  const [showQuantumReading, setShowQuantumReading] = useState(false);
  const [quantumReading, setQuantumReading] = useState('');
  const [isNarrating, setIsNarrating] = useState(false);
  const [audioSynthesis, setAudioSynthesis] = useState(null);
  const [readersStatus, setReadersStatus] = useState({});

  // Sistema dinâmico de status dos tarólogos
  useEffect(() => {
    const updateReadersStatus = () => {
      const now = new Date();
      const hour = now.getHours();
      const minute = now.getMinutes();
      const dayOfWeek = now.getDay(); // 0 = domingo, 1 = segunda, etc.
      
      // Variações baseadas em horário real e aleatoriedade
      const statusVariations = {
        'luna-celeste': {
          isOnline: Math.random() > 0.2, // 80% chance online
          consultasAtivas: Math.floor(Math.random() * 35) + 15, // 15-50 consultas
          tempoResposta: Math.random() > 0.7 ? '~30 seg' : Math.random() > 0.4 ? '~1 min' : '~2 min'
        },
        'claridade': {
          isOnline: hour >= 8 && hour <= 22 && Math.random() > 0.3, // 70% online das 8h às 22h
          consultasAtivas: Math.floor(Math.random() * 28) + 12, // 12-40 consultas
          tempoResposta: Math.random() > 0.6 ? '~1 min' : '~2 min'
        },
        'solano': {
          isOnline: (hour >= 9 && hour <= 18) && dayOfWeek >= 1 && dayOfWeek <= 5 && Math.random() > 0.4, // 60% online horário comercial
          consultasAtivas: Math.floor(Math.random() * 20) + 5, // 5-25 consultas
          tempoResposta: hour < 12 ? 'Offline até 14:30' : hour > 18 ? 'Offline até 09:00' : '~3 min'
        },
        'lua-azul': {
          isOnline: Math.random() > 0.15, // 85% chance online (mais popular)
          consultasAtivas: Math.floor(Math.random() * 45) + 20, // 20-65 consultas
          tempoResposta: Math.random() > 0.8 ? '~15 seg' : Math.random() > 0.5 ? '~30 seg' : '~1 min'
        }
      };
      
      setReadersStatus(statusVariations);
    };
    
    // Atualiza status imediatamente
    updateReadersStatus();
    
    // Atualiza a cada 30-60 segundos para simular dinamismo
    const interval = setInterval(() => {
      updateReadersStatus();
    }, Math.random() * 30000 + 30000); // 30-60s
    
    return () => clearInterval(interval);
  }, []);

  const tarotReaders = [
    {
      id: 'luna-celeste',
      name: 'Luna Celeste',
      description: '✨ De aura enigmática, Luna revela os mistérios do destino e descobre sua alma gêmea! 🔮💫',
      avatar: 'keys/luna-celeste?prompt=mystical ethereal woman with celestial aura, starlight eyes, silver hair, cosmic background, enigmatic mysterious atmosphere',
      personality: 'enigmática e reveladora',
      specialty: 'descoberta da alma gêmea e destino amoroso',
      hasImageGeneration: true,
      isOnline: readersStatus['luna-celeste']?.isOnline ?? true,
      consultasAtivas: readersStatus['luna-celeste']?.consultasAtivas ?? 23,
      tempoResposta: readersStatus['luna-celeste']?.tempoResposta ?? '~1 min'
    },
    {
      id: 'claridade',
      name: 'Dona Claridade',
      description: 'Com sabedoria e compaixão, ilumina seu caminho com conselhos claros e profundos.',
      avatar: 'keys/dona-claridade?prompt=wise elderly woman with long silver hair, tarot cards, mystical setting, warm lighting',
      personality: 'sábia e maternal',
      specialty: 'relacionamentos e orientação de vida',
      isOnline: readersStatus['claridade']?.isOnline ?? true,
      consultasAtivas: readersStatus['claridade']?.consultasAtivas ?? 18,
      tempoResposta: readersStatus['claridade']?.tempoResposta ?? '~2 min'
    },
    {
      id: 'solano',
      name: 'Mestre Solano',
      description: 'Sábio e caloroso, combina conhecimento ancestral e humor em cada leitura.',
      avatar: 'keys/mestre-solano?prompt=wise elderly man with white beard, mystical books, tarot cards, ancient wisdom',
      personality: 'sábio e bem-humorado',
      specialty: 'questões espirituais e crescimento pessoal',
      isOnline: readersStatus['solano']?.isOnline ?? false,
      consultasAtivas: readersStatus['solano']?.isOnline ? (readersStatus['solano']?.consultasAtivas ?? 8) : 0,
      tempoResposta: readersStatus['solano']?.isOnline ? (readersStatus['solano']?.tempoResposta ?? '~3 min') : (readersStatus['solano']?.tempoResposta ?? 'Volta às 14:00')
    },
    {
      id: 'lua-azul',
      name: 'Lua Azul',
      description: 'Intuitiva e emocional, te guia em uma jornada espiritual de descoberta interior.',
      avatar: 'keys/lua-azul?prompt=mystical young woman with blue hair, spiritual jewelry, moon symbols, ethereal atmosphere',
      personality: 'intuitiva e empática',
      specialty: 'intuição e descobertas interiores',
      isOnline: readersStatus['lua-azul']?.isOnline ?? true,
      consultasAtivas: readersStatus['lua-azul']?.consultasAtivas ?? 31,
      tempoResposta: readersStatus['lua-azul']?.tempoResposta ?? '~30 seg'
    }
  ];

  const tarotCards = [
    { name: 'O Louco', meaning: 'Novos começos, espontaneidade, fé no desconhecido', image: 'keys/louco-tarot?prompt=the fool tarot card mystical illustration colorful ornate border', symbol: '🃏' },
    { name: 'O Mago', meaning: 'Manifestação, poder pessoal, ação', image: 'keys/mago-tarot?prompt=the magician tarot card with magical tools wands cups swords pentacles', symbol: '🔮' },
    { name: 'A Sacerdotisa', meaning: 'Intuição, mistério, conhecimento interior', image: 'keys/sacerdotisa-tarot?prompt=high priestess tarot card mystical woman with moon crown sacred pillars', symbol: '🌙' },
    { name: 'A Imperatriz', meaning: 'Fertilidade, criatividade, abundância', image: 'keys/imperatriz-tarot?prompt=the empress tarot card beautiful woman nature crown wheat field', symbol: '👑' },
    { name: 'O Imperador', meaning: 'Autoridade, estrutura, controle', image: 'keys/imperador-tarot?prompt=the emperor tarot card powerful ruler throne armor authority', symbol: '⚔️' },
    { name: 'O Hierofante', meaning: 'Tradição, conformidade, moralidade', image: 'keys/hierofante-tarot?prompt=the hierophant tarot card religious figure keys crossed spiritual guidance', symbol: '🗝️' },
    { name: 'Os Amantes', meaning: 'Amor, união, escolhas importantes', image: 'keys/amantes-tarot?prompt=the lovers tarot card couple angel garden of eden choice', symbol: '💕' },
    { name: 'O Carro', meaning: 'Determinação, controle, vitória', image: 'keys/carro-tarot?prompt=the chariot tarot card warrior vehicle sphinx triumph victory', symbol: '🏆' },
    { name: 'A Força', meaning: 'Força interior, coragem, paciência', image: 'keys/forca-tarot?prompt=strength tarot card woman taming lion inner courage gentle power', symbol: '🦁' },
    { name: 'O Eremita', meaning: 'Introspecção, busca interior, orientação', image: 'keys/eremita-tarot?prompt=the hermit tarot card old sage lantern mountain path wisdom solitude', symbol: '🏮' },
    { name: 'A Roda da Fortuna', meaning: 'Mudanças, destino, ciclos da vida', image: 'keys/roda-fortuna-tarot?prompt=wheel of fortune tarot card mystical wheel symbols fate destiny', symbol: '🎡' },
    { name: 'A Justiça', meaning: 'Equilíbrio, verdade, consequências', image: 'keys/justica-tarot?prompt=justice tarot card balanced scales sword divine law fairness', symbol: '⚖️' },
    { name: 'O Enforcado', meaning: 'Suspensão, sacrifício, nova perspectiva', image: 'keys/enforcado-tarot?prompt=hanged man tarot card upside down figure tree sacrifice enlightenment', symbol: '🙃' },
    { name: 'A Morte', meaning: 'Transformação, fim de ciclos, renascimento', image: 'keys/morte-tarot?prompt=death tarot card skeleton armor flag transformation rebirth', symbol: '💀' },
    { name: 'A Temperança', meaning: 'Moderação, paciência, cura', image: 'keys/temperanca-tarot?prompt=temperance tarot card angel pouring water moderation balance healing', symbol: '🏺' },
    { name: 'O Diabo', meaning: 'Tentação, materialismo, aprisionamento', image: 'keys/diabo-tarot?prompt=devil tarot card dark figure chains temptation material bondage', symbol: '😈' },
    { name: 'A Torre', meaning: 'Mudança súbita, revelação, libertação', image: 'keys/torre-tarot?prompt=tower tarot card lightning bolt destruction revelation sudden change', symbol: '🏰' },
    { name: 'A Estrela', meaning: 'Esperança, inspiração, orientação espiritual', image: 'keys/estrela-tarot?prompt=star tarot card woman pouring water stars hope inspiration guidance', symbol: '⭐' },
    { name: 'A Lua', meaning: 'Ilusão, intuição, mundo subconsciente', image: 'keys/lua-tarot?prompt=moon tarot card full moon dogs wolf path illusion subconscious', symbol: '🌙' },
    { name: 'O Sol', meaning: 'Alegria, sucesso, vitalidade', image: 'keys/sol-tarot?prompt=sun tarot card bright sun child horse joy success vitality', symbol: '☀️' },
    { name: 'O Julgamento', meaning: 'Renascimento, chamado interior, julgamento', image: 'keys/julgamento-tarot?prompt=judgement tarot card angel trumpet resurrection rebirth calling', symbol: '📯' },
    { name: 'O Mundo', meaning: 'Conclusão, realização, unidade', image: 'keys/mundo-tarot?prompt=world tarot card dancing figure wreath completion accomplishment unity', symbol: '🌍' }
  ];

  const processPayment = (plano) => {
    setTimeout(() => {
      setUserDatabase(prev => prev.map(user => {
        if (user.id === userData.id) {
          return {
            ...user,
            plano,
            consultasRestantes: plano === 'premium' ? 50 : 10
          };
        }
        return user;
      }));
      setUserData(prev => ({
        ...prev,
        plano,
        consultasRestantes: plano === 'premium' ? 50 : 10
      }));
      setShowPlans(false);
      alert(`Pagamento aprovado! Bem-vinda ao plano ${plano}. Suas consultas foram liberadas!`);
    }, 2000);
  };

  const checkUserAccess = () => {
    if (!userData) {
      setShowRegistration(true);
      return false;
    }
    
    if (userData.consultasRestantes <= 0) {
      setShowPlans(true);
      return false;
    }
    
    return true;
  };

  const generateSoulmateImage = async () => {
    const reader = tarotReaders.find(r => r.id === selectedReader);
    if (reader?.hasImageGeneration && userData) {
      let genderPrompt = '';
      
      // Lógica baseada no sexo do usuário para determinar o gênero da alma gêmea
      if (userData.sexo === 'feminino') {
        genderPrompt = 'handsome male man masculine face strong jawline';
      } else if (userData.sexo === 'masculino') {
        genderPrompt = 'beautiful female woman feminine face elegant features';
      } else if (userData.sexo === 'outro') {
        // Para "outro", alterna aleatoriamente entre masculino e feminino
        const isGenderRandom = Math.random() > 0.5;
        genderPrompt = isGenderRandom 
          ? 'beautiful female woman feminine face elegant features'
          : 'handsome male man masculine face strong jawline';
      } else {
        // Fallback caso não tenha sexo definido
        genderPrompt = 'person human face gentle features';
      }
      
      const imagePrompt = `keys/alma-gemea-${Date.now()}?prompt=realistic hand drawn pencil sketch portrait black and white charcoal drawing ${genderPrompt} detailed shading artistic sketch romantic mystical aura`;
      return imagePrompt;
    }
    return null;
  };

  const handleQuantumReading = () => {
    const quantumAnalysis = generateQuantumAnalysis();
    setQuantumReading(quantumAnalysis);
    setShowQuantumReading(true);
    // Auto-start narration after 1.5 seconds
    setTimeout(() => {
      startQuantumNarration(quantumAnalysis);
    }, 1500);
  };

  const generateQuantumAnalysis = () => {
    // Elementos mais humanizados e místicos
    const timeframes = ['No seu passado oculto', 'Neste exato momento', 'Em seu futuro próximo'];
    const insights = [
      'Há segredos que ainda não foram revelados sobre você...',
      'Sua alma carrega uma energia muito especial, sabia disso?',
      'Existe uma força magnética ao seu redor que poucos percebem.',
      'Você possui um dom natural que ainda não descobriu completamente.',
      'Há pessoas pensando em você neste momento, em lugares distantes.',
      'Seu coração guarda uma sabedoria antiga que está despertando.',
      'Uma mudança surpreendente se aproxima, mais cedo do que imagina.'
    ];
    
    const revelations = [
      'está vibrando numa frequência muito elevada',
      'tem uma conexão especial com energias universais',
      'carrega uma missão importante nesta existência',
      'possui uma intuição mais aguçada que a maioria',
      'está sendo preparado(a) para algo grandioso',
      'tem um magnetismo natural que atrai oportunidades',
      'está sincronizado(a) com forças além do comum'
    ];
    
    let analysis = '# 🔮 LEITURA QUÂNTICA REVELADORA\n\n';
    analysis += '*Algo extraordinário acabou de ser descoberto sobre você...*\n\n';
    analysis += '---\n\n';
    
    drawnCards.forEach((card, index) => {
      const timeframe = timeframes[index] || `Em outra dimensão da sua vida`;
      const insight = insights[Math.floor(Math.random() * insights.length)];
      const revelation = revelations[Math.floor(Math.random() * revelations.length)];
      const percentage = Math.floor(Math.random() * 30) + 70; // 70-100%
      const days = Math.floor(Math.random() * 21) + 1; // 1-21 dias
      
      analysis += `## 💫 **${card.name}** ${card.symbol}\n\n`;
      analysis += `**${timeframe}:** ${card.meaning}\n\n`;
      
      analysis += `**🔍 Revelação Surpreendente:** ${insight}\n\n`;
      
      analysis += `**✨ Descoberta Quântica:** Sua energia ${revelation}.\n\n`;
      
      analysis += `**📊 Nível de Sincronização:** ${percentage}% - *Impressionante!*\n\n`;
      
      analysis += `**⏰ Tempo Quântico:** Mudanças significativas em até ${days} dias.\n\n`;
      
      analysis += '---\n\n';
    });
    
    const finalInsight = insights[Math.floor(Math.random() * insights.length)];
    const luckyNumber = Math.floor(Math.random() * 9) + 1;
    const luckyDay = ['Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado', 'Domingo'][Math.floor(Math.random() * 7)];
    
    analysis += '## 🌟 **SÍNTESE FINAL REVELADORA**\n\n';
    analysis += `**💎 Sua Essência Única:** ${finalInsight}\n\n`;
    analysis += `**🎯 Número da Sorte Quântica:** ${luckyNumber}\n\n`;
    analysis += `**📅 Dia de Maior Energia:** ${luckyDay}-feira\n\n`;
    analysis += '**🚀 Mensagem do Universo:**\n\n';
    analysis += '*Você está exatamente onde precisa estar. Confie no processo, pois grandes surpresas estão a caminho. Sua energia está alinhada com algo muito especial que o universo preparou especialmente para você.*\n\n';
    analysis += '**🔮 Conselho Quântico Final:** Nos próximos dias, preste atenção aos sinais que o universo enviará. Eles podem vir através de sonhos, coincidências, números repetidos ou encontros inesperados. Você está sendo guiado(a) para algo incrível!\n\n';
    analysis += '✨ *Esta leitura foi gerada através de algoritmos quânticos baseados na vibração única da sua energia pessoal.*';
    
    return analysis;
  };

  const cleanTextForSpeech = (text) => {
    return text
      .replace(/[🌌🎯🧬🎵🛸️📊⚡🔮📫🌟🎪🎭🎨🎮🎲🎪🎯🎵🎶🎸🎹🥁🎤🎧🎬🎥📹📷📸🖼️🎨🖌️🖍️✏️📝📄📃📑📊📈📉📋📌📍📎🔗📁📂📇📋📄🔨⚒️🔧🔩⚙️🛠️⚖️🔗⛓️🧰🧲🔫💣🧨🔪🗡️⚔️🛡️🏹🎣🥍🥎🏀⚽🏈🏐🏓🏸🥅⛳🏌️‍♂️🏌️‍♀️🏇🤺⛷️🏂🏄‍♂️🏄‍♀️🚣‍♂️🚣‍♀️🏊‍♂️🏊‍♀️⛹️‍♂️⛹️‍♀️🏋️‍♂️🏋️‍♀️🚴‍♂️🚴‍♀️🚵‍♂️🚵‍♀️🤸‍♂️🤸‍♀️🤼‍♂️🤼‍♀️🤽‍♂️🤽‍♀️🧘‍♂️🧘‍♀️🛀]/g, '')
      .replace(/\*\*/g, '')
      .replace(/\*/g, '')
      .replace(/###/g, '')
      .replace(/##/g, '')
      .replace(/#/g, '')
      .replace(/```[\s\S]*?```/g, '')
      .replace(/---/g, '')
      .replace(/[║╔╚═╗╝▓█]/g, '')
      .replace(/\n+/g, '. ')
      .replace(/\s+/g, ' ')
      .trim();
  };

  const startQuantumNarration = (analysisText) => {
    if (typeof window === 'undefined' || !window.speechSynthesis) return;
    
    setIsNarrating(true);
    window.speechSynthesis.cancel();
    
    const cleanText = cleanTextForSpeech(analysisText);
    
    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.lang = 'pt-BR';
    utterance.rate = 0.85;
    utterance.pitch = 1.1;
    utterance.volume = 0.9;
    
    utterance.onend = () => {
      setIsNarrating(false);
    };
    
    utterance.onerror = () => {
      setIsNarrating(false);
    };
    
    window.speechSynthesis.speak(utterance);
  };

  const stopNarration = () => {
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      window.speechSynthesis.cancel();
      setIsNarrating(false);
    }
  };

  const restartNarration = () => {
    if (quantumReading) {
      startQuantumNarration(quantumReading);
    }
  };

  const interpretTarotCard = (card, reader, question) => {
    const baseInterpretations = {
      'O Louco': 'Uma nova fase está começando em sua vida, cheia de possibilidades.',
      'O Mago': 'Você tem o poder de manifestar seus desejos através da ação.',
      'A Sacerdotisa': 'Confie em sua intuição, ela está te guiando corretamente.',
      'A Imperatriz': 'Criatividade e abundância estão florescendo ao seu redor.',
      'O Imperador': 'É hora de tomar controle e estabelecer estruturas sólidas.',
      'O Hierofante': 'Busque conhecimento tradicional e orientação espiritual.',
      'Os Amantes': 'Uma escolha importante relacionada ao amor está por vir.',
      'O Carro': 'Determinação e força de vontade te levarão ao sucesso.',
      'A Força': 'Use sua força interior e compaixão para superar desafios.',
      'O Eremita': 'É momento de introspecção e busca por sabedoria interior.',
      'A Roda da Fortuna': 'Mudanças positivas estão chegando em sua vida.',
      'A Justiça': 'O equilíbrio será restaurado, a verdade prevalecerá.',
      'O Enforcado': 'Uma pausa é necessária para ganhar nova perspectiva.',
      'A Morte': 'Transformações profundas trarão renovação à sua vida.',
      'A Temperança': 'Paciência e moderação são as chaves para o sucesso.',
      'O Diabo': 'Cuidado com tentações que podem te desviar do caminho.',
      'A Torre': 'Mudanças súbitas irão liberar você de situações limitantes.',
      'A Estrela': 'Esperança e inspiração estão iluminando seu futuro.',
      'A Lua': 'Confie em sua intuição para navegar por tempos incertos.',
      'O Sol': 'Alegria, sucesso e vitalidade estão florescendo em sua vida.',
      'O Julgamento': 'É hora de fazer uma avaliação profunda e renascer.',
      'O Mundo': 'Sucesso completo e realização estão ao seu alcance.'
    };
    
    return baseInterpretations[card.name] || 'Esta carta traz uma mensagem especial para sua situação atual.';
  };

  const drawCards = async () => {
    const numCards = Math.floor(Math.random() * 3) + 1;
    const selectedCards = [];
    
    for (let i = 0; i < numCards; i++) {
      const randomCard = tarotCards[Math.floor(Math.random() * tarotCards.length)];
      selectedCards.push(randomCard);
    }
    
    setDrawnCards(selectedCards);
    
    setTimeout(async () => {
      const reader = tarotReaders.find(r => r.id === selectedReader);
      const interpretations = selectedCards.map(card => 
        interpretTarotCard(card, reader, userInput)
      );

      const soulmateImage = await generateSoulmateImage();
      
      const combinedReading = interpretations.join(' ');
      const synthesis = reader?.id === 'luna-celeste' 
        ? `✨ REVELAÇÃO CÓSMICA: ${combinedReading} As energias revelam que sua alma gêmea possui características especiais que as cartas acabaram de mostrar.`
        : `🔮 SÍNTESE ENERGÉTICA: ${combinedReading}`;
      
      const response = {
        type: 'reader',
        content: synthesis,
        cards: selectedCards,
        soulmateImage: soulmateImage,
        timestamp: new Date().toISOString()
      };
      
      setChatMessages(prev => [...prev, response]);
      setIsReading(false);
      
      // Decrement user consultations
      if (userData) {
        const newCount = userData.consultasRestantes - 1;
        setUserData(prev => ({ ...prev, consultasRestantes: newCount }));
        setUserDatabase(prev => prev.map(user => 
          user.id === userData.id ? { ...user, consultasRestantes: newCount } : user
        ));
      }
    }, 3000);
  };

  const handleUserMessage = (message) => {
    if (!checkUserAccess()) return;
    
    setChatMessages(prev => [...prev, { type: 'user', content: message }]);
    setUserInput('');
    setIsReading(true);
    drawCards();
  };

  const getReaderVoice = (readerId) => {
    const voices = {
      'luna-celeste': { pitch: 1.2, rate: 0.9 },
      'claridade': { pitch: 0.9, rate: 0.8 },
      'solano': { pitch: 0.8, rate: 0.85 },
      'lua-azul': { pitch: 1.1, rate: 0.9 }
    };
    return voices[readerId] || { pitch: 1, rate: 0.9 };
  };

  const playAudio = (text, voiceSettings = {}) => {
    if (!audioSynthesis || isPlayingAudio) return;
    
    setIsPlayingAudio(true);
    audioSynthesis.cancel();
    
    const cleanText = text.replace(/🔮|✨|🌙|👑|⚔️|🗝️|💕|🏆|🦁|🏮|🎡|⚖️|🙃|💀|🏺|😈|🏰|⭐|☀️|📯|🌍|🃏/g, '');
    
    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.lang = 'pt-BR';
    utterance.pitch = voiceSettings.pitch || 1;
    utterance.rate = voiceSettings.rate || 0.9;
    
    utterance.onend = () => setIsPlayingAudio(false);
    utterance.onerror = () => setIsPlayingAudio(false);
    
    audioSynthesis.speak(utterance);
  };

  const handleRegistration = (e) => {
    e.preventDefault();
    const newUser = {
      id: Date.now(),
      ...registrationData,
      plano: 'gratuito',
      consultasRestantes: 1,
      dataRegistro: new Date().toISOString()
    };
    
    setUserDatabase(prev => [...prev, newUser]);
    setUserData(newUser);
    setShowRegistration(false);
    setRegistrationData({ nome: '', idade: '', sexo: '', contato: '' });
    alert('Cadastro realizado com sucesso! Você tem 1 consulta gratuita.');
  };

  if (showRegistration) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50">
        <div className="bg-gradient-to-br from-purple-900 via-indigo-900 to-black p-8 rounded-2xl max-w-md w-full mx-4 border border-purple-500">
          <div className="text-center mb-6">
            <h2 className="text-2xl font-bold text-purple-100 mb-2">✨ Bem-vinda ao TarotIA! ✨</h2>
            <p className="text-purple-300 text-sm">Complete seu cadastro para começar sua jornada espiritual</p>
          </div>
          
          <form onSubmit={handleRegistration} className="space-y-4">
            <div>
              <label className="block text-purple-200 text-sm font-medium mb-1">Nome Completo</label>
              <input
                type="text"
                value={registrationData.nome}
                onChange={(e) => setRegistrationData(prev => ({ ...prev, nome: e.target.value }))}
                className="w-full px-3 py-2 bg-black bg-opacity-50 border border-purple-400 rounded-lg text-white placeholder-purple-300 focus:border-purple-300 focus:outline-none"
                placeholder="Digite seu nome"
                required
              />
            </div>
            
            <div>
              <label className="block text-purple-200 text-sm font-medium mb-1">Idade</label>
              <input
                type="number"
                min="18"
                max="100"
                value={registrationData.idade}
                onChange={(e) => setRegistrationData(prev => ({ ...prev, idade: e.target.value }))}
                className="w-full px-3 py-2 bg-black bg-opacity-50 border border-purple-400 rounded-lg text-white placeholder-purple-300 focus:border-purple-300 focus:outline-none"
                placeholder="Sua idade"
                required
              />
            </div>
            
            <div>
              <label className="block text-purple-200 text-sm font-medium mb-1">Sexo</label>
              <select
                value={registrationData.sexo}
                onChange={(e) => setRegistrationData(prev => ({ ...prev, sexo: e.target.value }))}
                className="w-full px-3 py-2 bg-black bg-opacity-50 border border-purple-400 rounded-lg text-white focus:border-purple-300 focus:outline-none"
                required
              >
                <option value="">Selecione...</option>
                <option value="feminino">Feminino</option>
                <option value="masculino">Masculino</option>
                <option value="outro">Outro</option>
              </select>
            </div>
            
            <div>
              <label className="block text-purple-200 text-sm font-medium mb-1">WhatsApp</label>
              <input
                type="tel"
                value={registrationData.contato}
                onChange={(e) => setRegistrationData(prev => ({ ...prev, contato: e.target.value }))}
                className="w-full px-3 py-2 bg-black bg-opacity-50 border border-purple-400 rounded-lg text-white placeholder-purple-300 focus:border-purple-300 focus:outline-none"
                placeholder="(11) 99999-9999"
                required
              />
            </div>
            
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white font-bold py-3 px-4 rounded-lg transition duration-300"
            >
              🔮 Iniciar Jornada Espiritual
            </button>
          </form>
        </div>
      </div>
    );
  }

  if (showPlans) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50">
        <div className="bg-gradient-to-br from-purple-900 via-indigo-900 to-black p-8 rounded-2xl max-w-4xl w-full mx-4 border border-purple-500">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-purple-100 mb-2">✨ Escolha seu Plano Espiritual ✨</h2>
            <p className="text-purple-300">Desbloqueia o poder completo do TarotIA</p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-gradient-to-br from-blue-800 to-indigo-800 p-6 rounded-xl border border-blue-400">
              <div className="text-center mb-4">
                <h3 className="text-xl font-bold text-blue-100">🌟 Plano Básico</h3>
                <p className="text-3xl font-bold text-blue-200 mt-2">R$ 29,90</p>
                <p className="text-blue-300 text-sm">por mês</p>
              </div>
              <ul className="space-y-2 mb-6 text-blue-200 text-sm">
                <li>• 10 consultas mensais</li>
                <li>• Todos os tarólogos disponíveis</li>
                <li>• Áudio das leituras</li>
                <li>• Suporte via WhatsApp</li>
              </ul>
              <button
                onClick={() => processPayment('basico')}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-lg transition duration-300"
              >
                Escolher Básico
              </button>
            </div>
            
            <div className="bg-gradient-to-br from-purple-800 to-pink-800 p-6 rounded-xl border border-purple-400 relative">
              <div className="absolute top-0 right-4 bg-yellow-400 text-black px-3 py-1 rounded-b-lg text-xs font-bold">
                MAIS POPULAR
              </div>
              <div className="text-center mb-4">
                <h3 className="text-xl font-bold text-purple-100">👑 Plano Premium</h3>
                <p className="text-3xl font-bold text-purple-200 mt-2">R$ 49,90</p>
                <p className="text-purple-300 text-sm">por mês</p>
              </div>
              <ul className="space-y-2 mb-6 text-purple-200 text-sm">
                <li>• 50 consultas mensais</li>
                <li>• Todos os tarólogos VIP</li>
                <li>• Geração de imagem da alma gêmea</li>
                <li>• Áudio das leituras</li>
                <li>• Suporte prioritário 24h</li>
                <li>• Relatórios personalizados</li>
              </ul>
              <button
                onClick={() => processPayment('premium')}
                className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 px-4 rounded-lg transition duration-300"
              >
                Escolher Premium
              </button>
            </div>
          </div>
          
          <div className="text-center mt-6">
            <button
              onClick={() => setShowPlans(false)}
              className="text-purple-300 hover:text-purple-200 text-sm underline"
            >
              Fechar
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (currentView === 'home') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-900 via-indigo-900 to-black relative overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
          <div className="absolute top-3/4 right-1/4 w-32 h-32 bg-indigo-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse" style={{animationDelay: '2s'}}></div>
          <div className="absolute bottom-1/4 left-1/2 w-32 h-32 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse" style={{animationDelay: '4s'}}></div>
        </div>

        <div className="relative z-10 container mx-auto px-6 py-12">
          {/* Header - Professional Logo Design */}
          <div className="text-center mb-12">
            {/* Logo Container with Holographic Effects */}
            <div className="relative inline-block mb-8">
              {/* Quantum Energy Rings */}
              <div className="absolute inset-0 -m-4">
                <div className="absolute inset-0 border-2 border-cyan-400/30 rounded-full animate-spin" style={{animationDuration: '20s'}}></div>
                <div className="absolute inset-2 border border-purple-400/40 rounded-full animate-spin" style={{animationDuration: '15s', animationDirection: 'reverse'}}></div>
                <div className="absolute inset-4 border border-pink-400/30 rounded-full animate-spin" style={{animationDuration: '10s'}}></div>
              </div>
              
              {/* Main Logo Text */}
              <div className="relative z-10 bg-black/20 backdrop-blur-sm rounded-3xl p-8 border border-gradient-to-r from-cyan-400/50 via-purple-400/50 to-pink-400/50">
                <div className="mb-4">
                  <h1 className="text-7xl font-black tracking-wider relative">
                    <span className="absolute inset-0 text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-purple-300 to-pink-300 blur-sm animate-pulse">TAROT</span>
                    <span className="relative text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400">TAROT</span>
                  </h1>
                </div>
                <div className="relative">
                  <h2 className="text-4xl font-bold tracking-widest relative">
                    <span className="absolute inset-0 text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-orange-300 to-red-300 blur-sm animate-pulse" style={{animationDelay: '0.5s'}}>QUÂNTICO</span>
                    <span className="relative text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-orange-400 to-red-400">QUÂNTICO</span>
                  </h2>
                </div>
                
                {/* Quantum Particles */}
                <div className="absolute top-2 right-2 w-2 h-2 bg-cyan-400 rounded-full animate-ping"></div>
                <div className="absolute bottom-2 left-2 w-1.5 h-1.5 bg-purple-400 rounded-full animate-ping" style={{animationDelay: '1s'}}></div>
                <div className="absolute top-1/2 left-2 w-1 h-1 bg-pink-400 rounded-full animate-ping" style={{animationDelay: '2s'}}></div>
                <div className="absolute top-2 left-1/2 w-1.5 h-1.5 bg-yellow-400 rounded-full animate-ping" style={{animationDelay: '1.5s'}}></div>
              </div>
            </div>
            
            {/* Tagline com design profissional */}
            <div className="max-w-3xl mx-auto">
              <div className="bg-gradient-to-r from-black/40 via-purple-900/30 to-black/40 backdrop-blur-md rounded-2xl p-6 border border-purple-400/30">
                <p className="text-2xl font-medium text-transparent bg-clip-text bg-gradient-to-r from-purple-200 via-cyan-200 to-pink-200 leading-relaxed tracking-wide">
                  ✨ <span className="font-bold">Descubra os mistérios do seu destino</span> ✨
                </p>
                <p className="text-lg text-purple-300/90 mt-2 font-light tracking-wider">
                  com <span className="font-semibold text-cyan-300">inteligência quântica</span> e <span className="font-semibold text-pink-300">sabedoria ancestral</span>
                </p>
                
                {/* Decorative Elements */}
                <div className="flex justify-center items-center mt-4 space-x-4">
                  <div className="h-px bg-gradient-to-r from-transparent via-purple-400 to-transparent flex-1"></div>
                  <div className="text-yellow-400 text-2xl animate-pulse">🔮</div>
                  <div className="h-px bg-gradient-to-r from-transparent via-cyan-400 to-transparent flex-1"></div>
                </div>
              </div>
            </div>
            {/* User Info com design melhorado */}
            {userData && (
              <div className="mt-8 inline-block bg-gradient-to-r from-purple-900/50 via-indigo-900/50 to-purple-900/50 backdrop-blur-md rounded-xl px-6 py-3 border border-purple-400/40">
                <p className="text-purple-200 font-medium">
                  ✨ <span className="text-cyan-300 font-semibold">Bem-vinda, {userData.nome}!</span> ✨ 
                  <span className="mx-2 text-purple-400">•</span>
                  <span className="text-yellow-300 font-bold">{userData.consultasRestantes}</span> 
                  <span className="text-purple-300">consultas restantes</span>
                  {userData.plano && (
                    <span className="ml-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white px-3 py-1 rounded-full text-xs font-bold tracking-wide shadow-lg">
                      ⭐ {userData.plano.toUpperCase()}
                    </span>
                  )}
                </p>
              </div>
            )}
          </div>

          {/* Seção de Depoimentos */}
          <TestimonialsSection />

          {/* Rank de Usuários */}
          <div className="text-center mb-16">
            <div className="mb-8">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-purple-400 to-cyan-400 mb-4 text-center">
                🏆 Rank de Usuários Ativos 🏆
              </h2>
              <p className="text-lg sm:text-xl text-slate-300 text-center">
                ✨ Veja as experiências dos nossos usuários em tempo real ✨
              </p>
            </div>
            
            <div className="max-w-6xl mx-auto">
              <UserRankMarqueeHome />
            </div>
          </div>

          {/* Tarot Readers */}
          <div className="grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {tarotReaders.map(reader => (
              <HolographicCard key={reader.id} className="mx-auto">
                <div className="relative h-full w-full text-white p-8 flex flex-col justify-between">
                  {/* Status Online/Offline */}
                  <div className="absolute top-4 right-4 z-10">
                    <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full backdrop-blur-sm border transition-all duration-300 ${
                      reader.isOnline 
                        ? 'bg-green-500/20 border-green-400/50 text-green-100' 
                        : 'bg-red-500/20 border-red-400/50 text-red-100'
                    }`}>
                      <div className={`w-2 h-2 rounded-full ${
                        reader.isOnline 
                          ? 'bg-green-400 animate-pulse' 
                          : 'bg-red-400'
                      }`}></div>
                      <span className="text-xs font-semibold">
                        {reader.isOnline ? 'ONLINE' : 'OFFLINE'}
                      </span>
                    </div>
                  </div>

                  {/* Reader Avatar */}
                  <div className="text-center mb-6">
                    <div className={`w-24 h-24 mx-auto mb-4 rounded-full overflow-hidden border-4 shadow-2xl transition-all duration-300 ${
                      reader.isOnline 
                        ? 'border-green-400/50 shadow-green-500/30' 
                        : 'border-red-400/30 shadow-red-500/20 grayscale-[30%]'
                    }`}>
                      <img 
                        src={reader.avatar} 
                        alt={reader.name}
                        className={`w-full h-full object-cover transition-all duration-300 ${
                          reader.isOnline ? '' : 'opacity-70'
                        }`}
                      />
                    </div>
                    <h3 className="text-2xl font-bold mb-2">{reader.name}</h3>
                    <p className="text-white/80 text-sm mb-3">{reader.personality}</p>
                    <div className="inline-block bg-white/20 rounded-full px-3 py-1 text-xs font-semibold mb-3">
                      {reader.specialty}
                    </div>
                    
                    {/* Status Info */}
                    <div className={`text-xs font-medium transition-colors duration-300 ${
                      reader.isOnline 
                        ? 'text-green-200' 
                        : 'text-red-200'
                    }`}>
                      {reader.isOnline ? (
                        <>
                          <div className="flex items-center justify-center gap-1 mb-1">
                            <Eye className="w-3 h-3" />
                            <span>{reader.consultasAtivas} consultas ativas</span>
                            {reader.consultasAtivas > 30 && (
                              <span className="text-yellow-400 text-[10px] animate-pulse">🔥</span>
                            )}
                          </div>
                          <div className="flex items-center justify-center gap-1">
                            <Zap className={`w-3 h-3 ${
                              reader.tempoResposta.includes('15 seg') || reader.tempoResposta.includes('30 seg') 
                                ? 'text-green-400 animate-pulse' 
                                : 'text-yellow-400'
                            }`} />
                            <span>Resposta {reader.tempoResposta}</span>
                            {reader.tempoResposta.includes('15 seg') && (
                              <span className="text-green-400 text-[10px]">⚡</span>
                            )}
                          </div>
                        </>
                      ) : (
                        <div className="flex flex-col items-center gap-1">
                          <div className="flex items-center gap-1">
                            <Moon className="w-3 h-3" />
                            <span>{reader.tempoResposta}</span>
                          </div>
                          {Math.random() > 0.6 && (
                            <div className="flex items-center gap-1 text-[10px] text-orange-300">
                              <span>🕰️ {Math.floor(Math.random() * 8) + 2} na fila</span>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Reader Description */}
                  <div className="flex-grow">
                    <p className="text-white/90 text-sm leading-relaxed mb-6 text-center">
                      {reader.description}
                    </p>
                  </div>

                  {/* Action Button */}
                  <button
                    onClick={() => {
                      setSelectedReader(reader.id);
                      setCurrentView('chat');
                    }}
                    disabled={!reader.isOnline}
                    className={`w-full backdrop-blur-sm border rounded-xl py-3 px-6 font-semibold transition-all duration-300 ${
                      reader.isOnline
                        ? 'bg-gradient-to-r from-green-500/30 to-emerald-500/30 hover:from-green-500/40 hover:to-emerald-500/40 border-green-400/50 text-white hover:scale-105 hover:shadow-xl cursor-pointer'
                        : 'bg-red-500/20 border-red-400/30 text-red-200 cursor-not-allowed opacity-60'
                    }`}
                  >
                    <MessageCircle className="inline-block w-5 h-5 mr-2" />
                    {reader.isOnline 
                      ? `Consultar ${reader.name}` 
                      : 'Indisponível'
                    }
                  </button>
                </div>
              </HolographicCard>
            ))}
          </div>

          {/* Features */}
          <div className="mt-16 text-center">
            <h2 className="text-3xl font-bold text-purple-100 mb-8">✨ Recursos Especiais ✨</h2>
            <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
              <div className="bg-black bg-opacity-30 rounded-xl p-6 border border-purple-500/30">
                <Star className="w-12 h-12 text-yellow-400 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-purple-100 mb-2">Leitura Personalizada</h3>
                <p className="text-purple-300 text-sm">Cada consulta é única, baseada em sua energia e pergunta</p>
              </div>
              <div className="bg-black bg-opacity-30 rounded-xl p-6 border border-purple-500/30">
                <Eye className="w-12 h-12 text-purple-400 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-purple-100 mb-2">Visão da Alma Gêmea</h3>
                <p className="text-purple-300 text-sm">Luna Celeste revela a aparência de sua alma gêmea</p>
              </div>
              <div className="bg-black bg-opacity-30 rounded-xl p-6 border border-purple-500/30">
                <Sparkles className="w-12 h-12 text-pink-400 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-purple-100 mb-2">IA Espiritual</h3>
                <p className="text-purple-300 text-sm">Tecnologia avançada combinada com sabedoria ancestral</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (currentView === 'chat') {
    const selectedReaderInfo = tarotReaders.find(r => r.id === selectedReader);

    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-900 via-indigo-900 to-black">
        {/* Header */}
        <div className="bg-black bg-opacity-50 p-4 border-b border-purple-500">
          <div className="flex items-center justify-between">
            <button
              onClick={() => setCurrentView('home')}
              className="flex items-center space-x-2 text-purple-300 hover:text-purple-100 transition-colors"
            >
              <X className="w-5 h-5" />
              <span>Voltar</span>
            </button>
            
            <div className="flex items-center space-x-3">
              <img 
                src={selectedReaderInfo?.avatar} 
                alt={selectedReaderInfo?.name}
                className="w-10 h-10 rounded-full border-2 border-purple-400"
              />
              <div>
                <h2 className="text-lg font-bold text-purple-100">{selectedReaderInfo?.name}</h2>
                <p className="text-sm text-purple-300">{selectedReaderInfo?.specialty}</p>
              </div>
            </div>

            <div className="text-right text-sm text-purple-300">
              {userData && (
                <p>{userData.consultasRestantes} consultas restantes</p>
              )}
            </div>
          </div>
        </div>

        <div className="max-w-4xl mx-auto bg-black bg-opacity-60 rounded-t-xl mt-6 mx-6 shadow-2xl border border-purple-500">
          <div className="p-6">
            <div className="text-center mb-6">
              <h3 className="text-2xl font-bold text-purple-100 mb-2">
                🔮 Consulta com {selectedReaderInfo?.name}
              </h3>
              <p className="text-purple-300 text-sm max-w-2xl mx-auto">
                {selectedReaderInfo?.description}
              </p>
            </div>

            {/* Chat Messages */}
            <div className="bg-black bg-opacity-40 min-h-96 max-h-96 overflow-y-auto p-6 space-y-4">
              {chatMessages.map((message, index) => (
                <div key={index} className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-3xl p-4 rounded-xl ${
                    message.type === 'user' 
                      ? 'bg-purple-600 text-white' 
                      : 'bg-gradient-to-r from-indigo-800 to-purple-800 text-purple-100'
                  }`}>
                    <p className="mb-2">{message.content}</p>
                    
                    {/* Display Cards */}
                    {message.cards && (
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
                        {message.cards.map((card, cardIndex) => (
                          <div key={cardIndex} className="bg-black bg-opacity-50 rounded-lg p-4 text-center border border-purple-400">
                            <img 
                              src={card.image} 
                              alt={card.name}
                              className="w-20 h-32 mx-auto mb-3 rounded-lg object-cover border border-purple-300"
                            />
                            <h4 className="font-bold text-purple-200 mb-2">{card.name} {card.symbol}</h4>
                            <p className="text-xs text-purple-300">{card.meaning}</p>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Soulmate Image Generation for Luna Celeste */}
                    {message.soulmateImage && selectedReader === 'luna-celeste' && (
                      <div className="mt-4 p-5 bg-gradient-to-br from-gray-900 via-gray-800 to-black border-2 border-gray-600 rounded-lg">
                        <div className="text-center">
                          <h4 className="text-gray-300 font-bold mb-4 text-sm tracking-wider">🔮 ESBOÇO DA SUA ALMA GÊMEA 🔮</h4>
                          <div className="relative inline-block bg-white p-2 rounded-lg shadow-lg">
                            <img 
                              src={message.soulmateImage} 
                              alt="Esboço da Alma Gêmea"
                              className="w-64 h-64 object-cover border border-gray-300 rounded"
                              style={{
                                filter: 'grayscale(100%) contrast(130%) brightness(95%)',
                                backgroundColor: '#ffffff'
                              }}
                            />
                            <div className="absolute inset-2 pointer-events-none rounded" style={{
                              backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(0,0,0,.15) 1px, transparent 0)',
                              backgroundSize: '20px 20px',
                              opacity: 0.1
                            }}></div>
                          </div>
                          <p className="text-gray-400 text-xs mt-4 font-mono italic max-w-sm mx-auto leading-relaxed">
                            "Esboço a lápis revelado pelas energias cósmicas - assim é a aura visual de quem o destino escolheu para você"
                          </p>
                        </div>
                      </div>
                    )}

                    {/* Audio Button */}
                    {message.type === 'reader' && (
                      <button
                        onClick={() => playAudio(message.content, getReaderVoice(selectedReader))}
                        disabled={isPlayingAudio}
                        className="mt-3 flex items-center gap-2 px-3 py-1 bg-purple-600 hover:bg-purple-700 disabled:bg-purple-800 rounded-lg transition-colors text-sm"
                      >
                        <Volume2 className="w-4 h-4" />
                        {isPlayingAudio ? 'Reproduzindo...' : 'Ouvir leitura'}
                      </button>
                    )}
                  </div>
                </div>
              ))}

              {/* Loading State */}
              {isReading && (
                <div className="flex justify-start">
                  <div className="bg-gradient-to-r from-indigo-800 to-purple-800 p-4 rounded-xl text-purple-100 flex items-center space-x-2">
                    <Shuffle className="w-5 h-5 animate-spin" />
                    <span>Embaralhando as cartas e consultando as energias...</span>
                  </div>
                </div>
              )}

              {/* Quantum Complete Reading Button */}
              {drawnCards.length > 0 && chatMessages.length > 0 && (
                <div className="flex justify-center mt-6">
                  <button
                    onClick={handleQuantumReading}
                    className="relative px-8 py-4 rounded-xl font-bold text-lg font-mono tracking-wider transition-all duration-300 group overflow-hidden bg-gradient-to-r from-purple-800 via-indigo-800 to-cyan-800 hover:from-purple-700 hover:via-indigo-700 hover:to-cyan-700 text-cyan-200 border border-cyan-400/50 hover:border-cyan-400 shadow-[0_0_30px_rgba(0,255,255,0.3)] hover:shadow-[0_0_50px_rgba(0,255,255,0.5)] transform hover:scale-105"
                  >
                    {/* Tech corners */}
                    <div className="absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 border-cyan-400 rounded-tl-lg opacity-70 group-hover:opacity-100 transition-opacity"></div>
                    <div className="absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 border-cyan-400 rounded-tr-lg opacity-70 group-hover:opacity-100 transition-opacity"></div>
                    <div className="absolute bottom-2 left-2 w-4 h-4 border-b-2 border-l-2 border-cyan-400 rounded-bl-lg opacity-70 group-hover:opacity-100 transition-opacity"></div>
                    <div className="absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 border-cyan-400 rounded-br-lg opacity-70 group-hover:opacity-100 transition-opacity"></div>
                    
                    {/* Holographic scanning line */}
                    <div className="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-cyan-400 to-transparent opacity-60 holographic-scanner"></div>
                    
                    <span className="flex items-center gap-3 relative z-10">
                      <div className="relative">
                        <div className="absolute inset-0 bg-cyan-400/30 rounded-full blur-md animate-pulse"></div>
                        <span className="relative text-cyan-400">🧬</span>
                      </div>
                      <span className="tracking-widest">LEITURA QUÂNTICA COMPLETA</span>
                      <div className="relative">
                        <div className="absolute inset-0 bg-purple-400/30 rounded-full blur-md animate-pulse" style={{animationDelay: '0.5s'}}></div>
                        <span className="relative text-purple-400">🌌</span>
                      </div>
                    </span>
                  </button>
                </div>
              )}

              {/* Expanded Quantum Reading */}
              {showQuantumReading && (
                <div className="fixed inset-0 bg-black/90 backdrop-blur-md flex items-center justify-center z-50 p-4">
                  <div className="relative max-w-4xl w-full max-h-[90vh] overflow-y-auto">
                    {/* Holographic overlay */}
                    <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-purple-500/10 to-blue-500/10 rounded-2xl blur-sm"></div>
                    
                    {/* Main content */}
                    <div className="relative bg-slate-900/80 backdrop-blur-xl rounded-2xl border border-cyan-400/50 shadow-[0_0_50px_rgba(0,255,255,0.3)]">
                      {/* Header */}
                      <div className="p-6 border-b border-cyan-400/30">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-4">
                            <div className="relative w-12 h-12">
                              <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-purple-400 rounded-full animate-pulse"></div>
                              <div className="absolute inset-1 bg-slate-900 rounded-full flex items-center justify-center">
                                <span className="text-cyan-400 text-xl">🌌</span>
                              </div>
                            </div>
                            <div>
                              <h3 className="text-xl font-bold text-cyan-300 font-mono tracking-wider">ANÁLISE DIMENSIONAL QUÂNTICA</h3>
                              <div className="flex items-center gap-2 mt-1">
                                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                                <span className="text-sm font-mono text-cyan-500">TRANSMISSÃO INTERDIMENSIONAL ATIVA</span>
                              </div>
                            </div>
                          </div>
                          
                          <div className="flex flex-col items-center gap-3">
                            {/* Audio controls */}
                            {isNarrating ? (
                              <button
                                onClick={stopNarration}
                                className="px-4 py-2 bg-red-600/80 hover:bg-red-600 rounded-lg border border-red-400/50 text-red-200 font-mono text-sm flex items-center gap-2 transition-all duration-300"
                              >
                                <VolumeX className="w-4 h-4" />
                                <div className="flex gap-1">
                                  <div className="w-1 h-4 bg-red-400 audio-wave"></div>
                                  <div className="w-1 h-4 bg-red-400 audio-wave" style={{animationDelay: '0.2s'}}></div>
                                  <div className="w-1 h-4 bg-red-400 audio-wave" style={{animationDelay: '0.4s'}}></div>
                                </div>
                                PARAR
                              </button>
                            ) : (
                              <button
                                onClick={restartNarration}
                                className="px-4 py-2 bg-green-600/80 hover:bg-green-600 rounded-lg border border-green-400/50 text-green-200 font-mono text-sm flex items-center gap-2 transition-all duration-300"
                              >
                                <Volume2 className="w-4 h-4" />
                                NARRAR NOVAMENTE
                              </button>
                            )}
                            
                            <button
                              onClick={() => setShowQuantumReading(false)}
                              className="px-4 py-2 bg-slate-700 hover:bg-slate-600 rounded-lg border border-cyan-400/50 text-cyan-300 font-mono text-sm transition-all duration-300"
                            >
                              ✕ FECHAR
                            </button>
                          </div>
                        </div>
                        
                        {/* Scanning lines effect */}
                        <div className="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-cyan-400 to-transparent opacity-60 holographic-scanner"></div>
                      </div>
                      
                      {/* Reading content */}
                      <div className="relative z-10">
                        <div className="bg-slate-800/60 rounded-xl p-6 border border-cyan-400/30 shadow-[inset_0_0_30px_rgba(0,255,255,0.1)]">
                          <pre className="whitespace-pre-wrap text-cyan-100 leading-relaxed font-mono text-sm overflow-hidden">
                            {quantumReading}
                          </pre>
                        </div>
                        
                        {/* Audio status indicator */}
                        {isNarrating && (
                          <div className="mt-4 flex items-center justify-center gap-3 p-3 bg-slate-800/80 rounded-lg border border-cyan-400/30">
                            <div className="flex gap-1">
                              <div className="w-2 h-6 bg-cyan-400 rounded-full audio-wave"></div>
                              <div className="w-2 h-8 bg-cyan-400 rounded-full audio-wave" style={{animationDelay: '0.1s'}}></div>
                              <div className="w-2 h-4 bg-cyan-400 rounded-full audio-wave" style={{animationDelay: '0.2s'}}></div>
                              <div className="w-2 h-7 bg-cyan-400 rounded-full audio-wave" style={{animationDelay: '0.3s'}}></div>
                              <div className="w-2 h-5 bg-cyan-400 rounded-full audio-wave" style={{animationDelay: '0.4s'}}></div>
                            </div>
                            <span className="font-mono text-cyan-300 text-sm tracking-wider">🎵 NARRANDO ANÁLISE QUÂNTICA...</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Chat Input */}
            <div className="bg-black bg-opacity-60 rounded-b-xl p-3 md:p-4 border-t border-purple-500">
              <div className="flex gap-2 md:gap-3">
                <input
                  type="text"
                  value={userInput}
                  onChange={(e) => setUserInput(e.target.value)}
                  placeholder="Faça sua pergunta para as cartas..."
                  className="flex-1 min-w-0 bg-black bg-opacity-50 border border-purple-400 rounded-lg px-3 py-2 text-white placeholder-purple-300 focus:border-purple-300 focus:outline-none text-sm md:text-base"
                  onKeyPress={(e) => e.key === 'Enter' && userInput.trim() && handleUserMessage(userInput)}
                  disabled={isReading}
                />
                <button
                  onClick={() => userInput.trim() && handleUserMessage(userInput)}
                  disabled={isReading || !userInput.trim()}
                  className="bg-purple-600 hover:bg-purple-700 disabled:bg-purple-800 text-white px-4 md:px-6 py-2 rounded-lg transition-colors flex items-center gap-1 md:gap-2 flex-shrink-0"
                >
                  <Send className="w-4 h-4" />
                  <span className="hidden sm:inline">Enviar</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }
}