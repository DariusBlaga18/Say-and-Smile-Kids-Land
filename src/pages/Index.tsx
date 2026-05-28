import Navigation from "@/components/Navigation";
import logo from "@/assets/logo.png";
import background from "@/assets/background.jpg";
import elephant from "@/assets/elephant.png";
import welcomeBanner from "@/assets/welcome-banner.jpeg";
import { MessageCircle, Heart, Sparkles, MapPin, Phone, Mail, Navigation as NavigationIcon, ChevronLeft, ChevronRight, X } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious, type CarouselApi } from "@/components/ui/carousel";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { useEffect, useState, useCallback, useRef } from "react";

const Index = () => {
  const [carouselApi, setCarouselApi] = useState<CarouselApi>();
  const [isPaused, setIsPaused] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [imageOrientations, setImageOrientations] = useState<{ [key: number]: 'landscape' | 'portrait' }>({});
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [selectedImageIndex, setSelectedImageIndex] = useState<number>(0);
  const pauseTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const galleryImages = useState(() => {
    const imgs = [
      "/gallery/1.jpg","/gallery/2.jpg","/gallery/3.jpg","/gallery/4.jpg",
      "/gallery/5.jpg","/gallery/6.jpg","/gallery/7.jpg","/gallery/8.jpg",
      "/gallery/9.jpg","/gallery/10.jpg","/gallery/11.jpg","/gallery/12.jpg",
      "/gallery/13.jpg","/gallery/14.jpg","/gallery/15.jpg","/gallery/16.jpg",
      "/gallery/17.jpg"
    ];
    for (let i = imgs.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [imgs[i], imgs[j]] = [imgs[j], imgs[i]];
    }
    return imgs;
  })[0];

  // Detect image orientation
  useEffect(() => {
    galleryImages.forEach((src, index) => {
      const img = new Image();
      img.onload = () => {
        setImageOrientations(prev => ({
          ...prev,
          [index]: img.width > img.height ? 'landscape' : 'portrait'
        }));
      };
      img.src = src;
    });
  }, []);

  // Auto-scroll logic
  useEffect(() => {
    if (!carouselApi) return;

    const autoScroll = setInterval(() => {
      if (!isPaused) {
        carouselApi.scrollNext();
      }
    }, 2000);

    return () => clearInterval(autoScroll);
  }, [carouselApi, isPaused]);

  // Pause on user interaction
  const handleInteraction = useCallback(() => {
    // Clear previous timeout if exists
    if (pauseTimeoutRef.current) {
      clearTimeout(pauseTimeoutRef.current);
    }
    
    setIsPaused(true);
    pauseTimeoutRef.current = setTimeout(() => {
      setIsPaused(false);
      pauseTimeoutRef.current = null;
    }, 2000);
  }, []);

  // Lightbox navigation
  const goToNextImage = useCallback(() => {
    setSelectedImageIndex((prev) => (prev + 1) % galleryImages.length);
  }, []);

  const goToPrevImage = useCallback(() => {
    setSelectedImageIndex((prev) => (prev - 1 + galleryImages.length) % galleryImages.length);
  }, []);

  // Track current slide
  useEffect(() => {
    if (!carouselApi) return;

    const onSelect = () => {
      setCurrentIndex(carouselApi.selectedScrollSnap());
    };

    carouselApi.on("select", onSelect);
    carouselApi.on("pointerDown", handleInteraction);
    
    return () => {
      carouselApi.off("select", onSelect);
      carouselApi.off("pointerDown", handleInteraction);
    };
  }, [carouselApi, handleInteraction]);

  // Scroll reveal observer
  useEffect(() => {
    const elements = document.querySelectorAll('.scroll-reveal, .scroll-reveal-scale');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const testimonials = [{
    text: "Locație perfectă pentru o petrecere cu copii!",
    author: "Norbert",
    rating: 5
  }, {
    text: "Totul a fost impecabil, de la organizare, decor și activități, până la atenția acordată celor mici. Copiii s-au distrat, iar noi, părinții, ne-am bucurat de o atmosferă relaxată. Mulțumim pentru o petrecere plină de zâmbete și energie pozitivă! ❤️",
    author: "Isabella",
    rating: 5
  }, {
    text: "Sincer să fiu, aceste 5 stele nici nu cuprind nivelul atins de acest local. I-am ținut ziua fetițelor noastre acolo, și suntem extrem de fericiți că i-am găsit.",
    author: "Alexandra",
    rating: 5
  }];
  return <div className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section id="acasa" className="relative min-h-screen pt-20 flex items-center justify-center" style={{
      backgroundImage: `linear-gradient(180deg, rgba(218, 236, 207, 0.7) 0%, rgba(216, 168, 175, 0.7) 100%), url(${background})`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundAttachment: 'fixed'
    }}>
        {/* Decorative Elephants */}
        
        <img src={elephant} alt="Elephant balloon" className="absolute right-8 top-1/3 w-32 h-auto animate-float-delayed hidden lg:block" />
        
        <div className="container mx-auto px-4 text-center">
          <div className="mb-6 md:mb-8 flex justify-center">
            <img alt="Say & Smile Kids Land" className="hero-logo w-48 h-48 md:w-80 md:h-80 lg:w-[512px] lg:h-[512px] rounded-full object-cover" src="/lovable-uploads/bcb54dd1-57f9-4a66-bdf8-b1cdd7c57848.png" />
          </div>
          
          <div style={{
          backgroundColor: 'rgba(216, 168, 175, 0.15)',
          border: '3px solid rgba(216, 168, 175, 0.5)',
          WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%), linear-gradient(to bottom, transparent 0%, black 10%, black 90%, transparent 100%)',
          WebkitMaskComposite: 'intersect',
          maskImage: 'linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%), linear-gradient(to bottom, transparent 0%, black 10%, black 90%, transparent 100%)',
          maskComposite: 'intersect'
        }} className="max-w-5xl mx-auto rounded-3xl p-4 md:p-8 backdrop-blur-sm relative pt-6 md:pt-[32px]">
            <h1 className="hero-title text-3xl md:text-5xl lg:text-6xl font-bold mb-4 md:mb-6 text-white drop-shadow-lg font-baloo">
              ☁️Say&Smile - Kids Land☁️
            </h1>
            
            <p className="hero-paragraph text-base md:text-xl lg:text-2xl leading-relaxed text-white drop-shadow-md">
              Un spațiu creat cu grijă și căldură, unde fiecare detaliu aduce zâmbete și liniște. Aici copiii se simt în siguranță, apreciați și feriți, iar atmosfera colorată îi întâmpină cu bucurie de la primul pas. Say&Smile – locul unde copilăria e protejată iar fericirea devine parte din decor!💖✨
            </p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16" style={{
      backgroundImage: `linear-gradient(180deg, rgba(218, 236, 207, 0.7) 0%, rgba(216, 168, 175, 0.7) 100%), url(${background})`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundAttachment: 'fixed'
    }}>
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <Card className="scroll-reveal scroll-delay-1 p-6 md:p-8 bg-card/95 backdrop-blur-sm rounded-3xl shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-mint flex items-center justify-center mb-4 md:mb-6">
                <MessageCircle className="w-6 h-6 md:w-8 md:h-8 text-foreground" />
              </div>
              <h3 className="text-xl md:text-2xl font-bold mb-3 md:mb-4 text-foreground">Copilărie ca odinioară</h3>
              <p className="text-sm md:text-base text-foreground/80 leading-relaxed">
                Un spațiu unde cei mici se joacă liber, râd și descoperă bucuria copilăriei, exact cum o făceam noi când eram mici. Fără telefoane. Fără stres, doar bucurie pură 🌈
              </p>
            </Card>

            <Card className="scroll-reveal scroll-delay-2 p-6 md:p-8 bg-card/95 backdrop-blur-sm rounded-3xl shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-rose-light flex items-center justify-center mb-4 md:mb-6">
                <Heart className="w-6 h-6 md:w-8 md:h-8 text-foreground" />
              </div>
              <h3 className="text-xl md:text-2xl font-bold mb-3 md:mb-4 text-foreground">Siguranță înainte de toate</h3>
              <p className="text-sm md:text-base text-foreground/80 leading-relaxed">
                Totul este gândit pentru liniștea ta: supraveghere constantă, spații protejate, materiale sigure și un mediu în care copilul tău poate fi... copil 👶
              </p>
            </Card>

            <Card className="scroll-reveal scroll-delay-3 p-6 md:p-8 bg-card/95 backdrop-blur-sm rounded-3xl shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-peach flex items-center justify-center mb-4 md:mb-6">
                <Sparkles className="w-6 h-6 md:w-8 md:h-8 text-foreground" />
              </div>
              <h3 className="text-xl md:text-2xl font-bold mb-3 md:mb-4 text-foreground">Timp doar pentru tine</h3>
              <p className="text-sm md:text-base text-foreground/80 leading-relaxed">
                Cât timp cei mici se destresează, tu ai în sfârșit câteva momente de respiro. Poți savura o cafea, poți lucra sau poți pur și simplu respira. 🧘 💆
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Galerie Section */}
      <section id="galerie" className="py-16" style={{
      backgroundImage: `linear-gradient(180deg, rgba(218, 236, 207, 0.7) 0%, rgba(216, 168, 175, 0.7) 100%), url(${background})`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundAttachment: 'fixed'
    }}>
        <div className="container mx-auto px-4">
          <div className="scroll-reveal-scale max-w-2xl mx-auto mb-12 md:mb-16 bg-white rounded-3xl p-4 md:p-6 shadow-xl">
            <img src={welcomeBanner} alt="Vă salutăm, dragi mămici, pitici și tătici!" className="w-full h-auto rounded-2xl" />
          </div>

          <h2 className="scroll-reveal text-3xl md:text-4xl lg:text-5xl font-bold text-center mb-8 md:mb-16 text-foreground drop-shadow-lg">
            ☁️ Galeria Noastră ☁️
          </h2>

          <div className="max-w-6xl mx-auto">
            <Carousel 
              className="w-full flex items-center"
              setApi={setCarouselApi}
              opts={{
                align: "center",
                loop: true,
              }}
            >
              <CarouselContent className="-ml-2 md:-ml-4 flex items-center">
                {galleryImages.map((image, index) => {
                  const isCenterSlide = index === currentIndex;
                  const isLandscape = imageOrientations[index] === 'landscape';
                  return (
                    <CarouselItem 
                      key={index} 
                      className={`pl-2 md:pl-4 flex items-center ${isLandscape ? 'basis-4/5 md:basis-1/2' : 'basis-3/5 md:basis-1/3'}`}
                    >
                      <Card className={`p-2 md:p-4 bg-card/95 backdrop-blur-sm rounded-3xl transition-all duration-300 ${
                        isCenterSlide ? 'scale-95 z-10' : 'scale-90 opacity-60'
                      }`}>
                        <div className="flex items-center justify-center rounded-2xl overflow-hidden cursor-pointer" onClick={() => {
                          setSelectedImageIndex(index);
                          setLightboxOpen(true);
                        }}>
                          <img 
                            src={image} 
                            alt={`Gallery image ${index + 1}`} 
                            className="rounded-2xl"
                          />
                        </div>
                      </Card>
                    </CarouselItem>
                  );
                })}
              </CarouselContent>
              <CarouselPrevious 
                className="hidden lg:flex -left-12 top-1/2 -translate-y-1/2"
                onPointerDown={handleInteraction}
              />
              <CarouselNext 
                className="hidden lg:flex -right-12 top-1/2 -translate-y-1/2"
                onPointerDown={handleInteraction}
              />
            </Carousel>
          </div>
        </div>
      </section>

      {/* Lightbox Dialog */}
      <Dialog open={lightboxOpen} onOpenChange={setLightboxOpen}>
        <DialogContent className="max-w-[95vw] max-h-[95vh] p-0 overflow-hidden border-0">
          <div className="relative w-full h-full flex items-center justify-center bg-background/95">
            <Button
              variant="ghost"
              size="icon"
              className="absolute left-4 top-1/2 -translate-y-1/2 z-10 h-12 w-12 rounded-full bg-background/80 hover:bg-background"
              onClick={goToPrevImage}
            >
              <ChevronLeft className="h-8 w-8" />
            </Button>
            
            <img 
              src={galleryImages[selectedImageIndex]} 
              alt="Gallery image fullscreen" 
              className="max-w-full max-h-[95vh] object-contain"
            />
            
            <Button
              variant="ghost"
              size="icon"
              className="absolute right-4 top-1/2 -translate-y-1/2 z-10 h-12 w-12 rounded-full bg-background/80 hover:bg-background"
              onClick={goToNextImage}
            >
              <ChevronRight className="h-8 w-8" />
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Locație Section */}
      <section id="locatie" className="relative py-16" style={{
      backgroundImage: `linear-gradient(180deg, rgba(218, 236, 207, 0.7) 0%, rgba(216, 168, 175, 0.7) 100%), url(${background})`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundAttachment: 'fixed'
    }}>
        {/* Decorative Elephant */}
        <img src={elephant} alt="Elephant balloon" className="absolute left-8 top-1/3 w-32 h-auto animate-float-delayed hidden lg:block" />
        
        <div className="container mx-auto px-4">
          {/* Videos Section */}
          <div className="max-w-3xl mx-auto mb-16">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <Card className="scroll-reveal-scale p-3 bg-card/95 backdrop-blur-sm rounded-3xl overflow-hidden mx-auto w-full max-w-[260px]">
                <video
                  src="/videos/video1.mp4"
                  controls
                  playsInline
                  onClick={(e) => {
                    const v = e.currentTarget as HTMLVideoElement & { webkitEnterFullscreen?: () => void };
                    if (v.requestFullscreen) v.requestFullscreen();
                    else if (v.webkitEnterFullscreen) v.webkitEnterFullscreen();
                  }}
                  className="w-full rounded-2xl object-contain cursor-pointer aspect-[9/16] bg-black"
                />
              </Card>
              <Card className="scroll-reveal-scale p-3 bg-card/95 backdrop-blur-sm rounded-3xl overflow-hidden mx-auto w-full max-w-[260px]">
                <video
                  src="/videos/video2.mp4"
                  controls
                  playsInline
                  onClick={(e) => {
                    const v = e.currentTarget as HTMLVideoElement & { webkitEnterFullscreen?: () => void };
                    if (v.requestFullscreen) v.requestFullscreen();
                    else if (v.webkitEnterFullscreen) v.webkitEnterFullscreen();
                  }}
                  className="w-full rounded-2xl object-contain cursor-pointer aspect-[9/16] bg-black"
                />
              </Card>
            </div>
          </div>



          <h2 className="scroll-reveal text-3xl md:text-4xl lg:text-5xl font-bold text-center mb-8 md:mb-12 text-foreground drop-shadow-lg">
            Unde ne puteți găsi?
          </h2>

          {/* Location Info */}
          <Card className="scroll-reveal max-w-4xl mx-auto p-6 md:p-8 bg-card/95 backdrop-blur-sm rounded-3xl mb-8 md:mb-16">
            <div className="flex flex-col md:flex-row items-start gap-4 md:gap-6">
              <div className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-rose-light flex items-center justify-center flex-shrink-0">
                <MapPin className="w-6 h-6 md:w-8 md:h-8 text-foreground" />
              </div>
              <div className="flex-1">
                <h3 className="text-xl md:text-2xl font-bold mb-2 text-foreground">Adresă</h3>
                <p className="text-base md:text-lg text-foreground/80 mb-4">
                  Strada Simion Bărnuțiu 83C<br />
                  Timișoara, România
                </p>
                <div className="flex flex-col sm:flex-row gap-3 md:gap-4">
                  <Button className="bg-rose hover:bg-rose/90 rounded-full w-full sm:w-auto">
                    <NavigationIcon className="w-4 h-4 mr-2" />
                    Accesează harta
                  </Button>
                  <Button variant="outline" className="rounded-full border-mint bg-mint-light/50 hover:bg-mint-light w-full sm:w-auto">
                    <Phone className="w-4 h-4 mr-2" />
                    Apelează
                  </Button>
                </div>
              </div>
            </div>
          </Card>

          {/* Map */}
          <Card className="max-w-4xl mx-auto p-4 bg-card/95 backdrop-blur-sm rounded-3xl mb-16">
            <iframe src="https://maps.google.com/maps?q=Say%26Smile+SRL,Timisoara&hl=ro&z=17&output=embed" width="100%" height="100%" style={{
            border: 0,
            borderRadius: '1rem',
            minHeight: '450px'
          }} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" title="Say&Smile Kids Land Location" />

          </Card>

          {/* Testimonials */}
          <div className="max-w-6xl mx-auto">
            <h3 className="scroll-reveal text-3xl md:text-4xl lg:text-5xl font-bold text-center mb-8 md:mb-12 text-foreground drop-shadow-lg">
              Ce spun clienții
            </h3>
            <div className="grid md:grid-cols-3 gap-6 md:gap-8">
              {testimonials.map((testimonial, index) => <Card key={index} className={`scroll-reveal scroll-delay-${index + 1} p-4 md:p-6 bg-card/95 backdrop-blur-sm rounded-3xl`}>
                  <div className="flex gap-1 mb-3 md:mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => <span key={i} className="text-xl md:text-2xl">⭐</span>)}
                  </div>
                  <p className="text-sm md:text-base text-foreground/80 mb-3 md:mb-4 italic leading-relaxed">
                    "{testimonial.text}"
                  </p>
                  <p className="text-sm md:text-base font-semibold text-foreground">{testimonial.author}</p>
                </Card>)}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16" style={{
      backgroundImage: `linear-gradient(180deg, rgba(218, 236, 207, 0.7) 0%, rgba(216, 168, 175, 0.7) 100%), url(${background})`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundAttachment: 'fixed'
    }}>
        <div className="container mx-auto px-4">
          <h2 className="scroll-reveal text-3xl md:text-4xl lg:text-5xl font-bold text-center mb-8 md:mb-16 text-foreground drop-shadow-lg">
            Cum ne puteți contacta?
          </h2>

          <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-6 md:gap-8 mb-8 md:mb-12">
            {/* Phone */}
            <Card className="scroll-reveal scroll-delay-1 p-6 md:p-8 bg-card/95 backdrop-blur-sm rounded-3xl hover:shadow-xl transition-shadow duration-300">
              <div className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-mint-light flex items-center justify-center mb-4 md:mb-6">
                <Phone className="w-6 h-6 md:w-8 md:h-8 text-foreground" />
              </div>
              <h3 className="text-xl md:text-2xl font-bold mb-3 md:mb-4 text-foreground">Număr de telefon</h3>
              <a href="tel:0742255404" className="text-lg md:text-xl text-rose hover:text-rose/80 transition-colors">
                0742255404
              </a>
            </Card>

            {/* Email */}
            <Card className="scroll-reveal scroll-delay-2 p-6 md:p-8 bg-card/95 backdrop-blur-sm rounded-3xl hover:shadow-xl transition-shadow duration-300">
              <div className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-rose-light flex items-center justify-center mb-4 md:mb-6">
                <Mail className="w-6 h-6 md:w-8 md:h-8 text-foreground" />
              </div>
              <h3 className="text-xl md:text-2xl font-bold mb-3 md:mb-4 text-foreground">Adresă de mail</h3>
              <a href="mailto:maieru.ovidiu@yahoo.com" className="text-lg md:text-xl text-rose hover:text-rose/80 transition-colors break-all">
                maieru.ovidiu@yahoo.com
              </a>
            </Card>
          </div>

          {/* Address */}
          <Card className="scroll-reveal scroll-delay-3 max-w-2xl mx-auto p-6 md:p-8 bg-card/95 backdrop-blur-sm rounded-3xl hover:shadow-xl transition-shadow duration-300">
            <div className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-mint flex items-center justify-center mb-4 md:mb-6 mx-auto">
              <MapPin className="w-6 h-6 md:w-8 md:h-8 text-foreground" />
            </div>
            <h3 className="text-xl md:text-2xl font-bold mb-3 md:mb-4 text-foreground text-center">Adresă</h3>
            <p className="text-base md:text-xl text-center text-foreground/80">
              Strada Simion Bărnuțiu 83C<br />
              Timișoara, România
            </p>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-rose-light/50 backdrop-blur-sm">
        {/* Sponsor Section */}
        <div className="border-b border-foreground/10 py-10 md:py-16 text-center">
          <div className="container mx-auto px-4">
            <h3 className="text-2xl md:text-3xl font-bold mb-3 md:mb-4 text-foreground">
              Sponsorii Noștri
            </h3>
            <p className="text-sm md:text-base text-foreground/70 mb-6">Mulțumim partenerilor care ne susțin</p>
            <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12">
              <a href="https://www.mcdonalds.ro/" target="_blank" rel="noopener noreferrer"><img src="/sponsors/mcdonalds.png" alt="McDonald's" className="h-16 md:h-20 object-contain" /></a>
              <a href="https://www.pizzaluky.eu/" target="_blank" rel="noopener noreferrer"><img src="/sponsors/pizza-luky.png" alt="Pizza Luky" className="h-16 md:h-20 object-contain" /></a>
              <a href="https://www.almadulce.ro/" target="_blank" rel="noopener noreferrer"><img src="/sponsors/alma-dulce.png" alt="Alma Dulce" className="h-16 md:h-20 object-contain" /></a>
            </div>
          </div>
        </div>

        {/* Main Footer Content */}
        <div className="container mx-auto px-4 py-10 md:py-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
            {/* Logo & Description */}
            <div className="flex flex-col items-center md:items-start">
              <img src="/lovable-uploads/bcb54dd1-57f9-4a66-bdf8-b1cdd7c57848.png" alt="Say & Smile Kids Land" className="w-20 h-20 rounded-full object-cover mb-4" />
              <p className="text-sm text-foreground/70 text-center md:text-left leading-relaxed">
                Say&Smile Kids Land – locul unde copilăria e protejată, iar fericirea devine parte din decor! 💖
              </p>
            </div>

            {/* Contact Info */}
            <div className="flex flex-col items-center md:items-start">
              <h4 className="text-lg font-bold mb-4 text-foreground">Contact</h4>
              <div className="space-y-3 text-sm text-foreground/70">
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 flex-shrink-0" />
                  <a href="tel:0742255404" className="hover:text-rose transition-colors">0742 255 404</a>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 flex-shrink-0" />
                  <a href="mailto:maieru.ovidiu@yahoo.com" className="hover:text-rose transition-colors">maieru.ovidiu@yahoo.com</a>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 flex-shrink-0" />
                  <span>Strada Simion Bărnuțiu 83C, Timișoara</span>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div className="flex flex-col items-center md:items-start">
              <h4 className="text-lg font-bold mb-4 text-foreground">Navigare</h4>
              <div className="space-y-2 text-sm text-foreground/70">
                <a href="#acasa" className="block hover:text-rose transition-colors">Acasă</a>
                <a href="#galerie" className="block hover:text-rose transition-colors">Galerie</a>
                <a href="#locatie" className="block hover:text-rose transition-colors">Locație</a>
                <a href="#contact" className="block hover:text-rose transition-colors">Contact</a>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright Bar */}
        <div className="border-t border-foreground/10 py-4 md:py-6">
          <div className="container mx-auto px-4 text-center">
            <p className="text-xs md:text-sm text-foreground/50">
              © {new Date().getFullYear()} Say&Smile Kids Land. Toate drepturile rezervate.
            </p>
          </div>
        </div>
      </footer>
    </div>;
};
export default Index;