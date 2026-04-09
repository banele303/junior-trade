import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
    ArrowRight,
    Menu,
    X,
    ShieldCheck,
    ChevronRight,
    Monitor,
    Activity,
    Sparkles,
    Wind,
    Scan,
    Database,
    Leaf,
    Mail,
    Building2,
    Users,
    CheckCircle2,
    Clock,
    Award,
    ExternalLink,
    Phone,
    MapPin,
    Instagram,
    Linkedin,
    Twitter,
    Droplets,
    Zap,
    Hammer,
    Home
} from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

// --- Utilities ---
function cn(...inputs) {
    return twMerge(clsx(inputs));
}

if (typeof window !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
}

// --- Components ---

const Button = ({ children, className, variant = 'primary', ...props }) => {
    const variants = {
        primary: 'bg-accent text-white hover:bg-accent/90 shadow-lg shadow-accent/20',
        secondary: 'bg-white text-accent border border-accent hover:bg-accent hover:text-white',
        outline: 'bg-transparent text-foreground border border-foreground/20 hover:border-accent hover:text-accent',
        gold: 'bg-accent-gold text-white hover:opacity-90 shadow-lg shadow-accent-gold/20'
    };

    return (
        <button
            className={cn(
                'px-8 py-4 rounded-full font-heading font-bold text-sm tracking-wide transition-all duration-300 flex items-center justify-center gap-2 group',
                variants[variant],
                className
            )}
            {...props}
        >
            {children}
        </button>
    );
};

const Navbar = ({ activePage, setPage }) => {
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { label: 'Solutions', id: 'services' },
        { label: 'About', id: 'about' },
        { label: 'Portfolio', id: 'portfolio' },
        { label: 'Materials', id: 'materials' },
        { label: 'FAQ', id: 'faq' }
    ];

    const handleNav = (id) => {
        setPage(id);
        setMobileOpen(false);
        window.scrollTo(0, 0);
    };

    return (
        <nav className={cn(
            'fixed top-0 left-0 w-full z-[100] transition-all duration-500 px-6 md:px-20 lg:px-32 py-4',
            scrolled || activePage !== 'home' ? 'bg-white/90 backdrop-blur-md border-b border-foreground/5 py-2' : 'bg-transparent py-8'
        )}>
            <div className="flex items-center justify-between w-full">
                {/* Logo */}
                <div className="flex items-center gap-6 cursor-pointer group" onClick={() => handleNav('home')}>
                    <div className="w-24 h-24 flex items-center justify-center transition-transform duration-500 group-hover:scale-105">
                        <img src="/logo.png" alt="Junior's Trade Logo" className="w-full h-full object-contain mix-blend-multiply" />
                    </div>
                    <div className="font-heading font-black text-3xl tracking-tighter uppercase text-primary leading-none">
                        Junior's <span className="text-accent-gold block text-sm tracking-[0.4em] font-bold mt-2">Trade</span>
                    </div>
                </div>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center gap-10">
                    {navLinks.map((link) => (
                        <button 
                            key={link.label} 
                            onClick={() => handleNav(link.id)} 
                            className={cn(
                                "font-heading font-bold text-xs uppercase tracking-widest transition-colors",
                                activePage === link.id ? "text-accent" : "text-foreground/70 hover:text-accent"
                            )}
                        >
                            {link.label}
                        </button>
                    ))}
                        <button onClick={() => handleNav('contact')} className="bg-accent text-white px-6 py-2.5 rounded-full font-heading font-bold text-xs uppercase tracking-widest hover:bg-accent/90 transition-all">
                        Inquiry
                    </button>
                    <a href="tel:0848448474" className="hidden lg:flex items-center gap-2 font-data text-[10px] text-accent font-black tracking-widest bg-accent-gold/10 px-4 py-2 rounded-full border border-accent-gold/20">
                        <Phone size={12} /> 084 844 8474
                    </a>
                </div>

                {/* Mobile Toggle */}
                <button className="md:hidden text-foreground" onClick={() => setMobileOpen(!mobileOpen)}>
                    {mobileOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* Mobile Menu */}
            <div className={cn(
                'fixed inset-0 bg-white z-[200] flex flex-col items-center justify-center gap-8 transition-all duration-700 md:hidden',
                mobileOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
            )}>
                <button className="absolute top-10 right-10" onClick={() => setMobileOpen(false)}>
                    <X size={40} className="text-foreground" />
                </button>
                {navLinks.map((link) => (
                    <button key={link.label} onClick={() => handleNav(link.id)} className="font-heading font-black text-4xl uppercase tracking-tighter text-foreground hover:text-accent transition-colors">
                        {link.label}
                    </button>
                ))}
            </div>
        </nav>
    );
};

const Hero = ({ setPage }) => {
    const containerRef = useRef(null);

    useEffect(() => {
        let ctx = gsap.context(() => {
            const tl = gsap.timeline({ defaults: { ease: 'power4.out', duration: 1.5 } });
            tl.from('.hero-line', { y: 150, skewY: 7, stagger: 0.1, opacity: 0 })
              .from('.hero-sub', { opacity: 0, y: 30 }, '-=1')
              .from('.hero-cta', { scale: 0.8, opacity: 0 }, '-=1.2')
              .from('.hero-shapes', { opacity: 0, x: 100 }, '-=1.5');
        }, containerRef);
        return () => ctx.revert();
    }, []);

    return (
        <section ref={containerRef} className="relative min-h-[90vh] flex flex-col justify-center px-6 md:px-20 lg:px-32 bg-white overflow-hidden pt-20">
            {/* Background Decorations */}
            <div className="absolute top-0 right-0 w-1/2 h-full bg-accent/5 -skew-x-12 translate-x-1/4 z-0" />
            <div className="absolute bottom-20 left-20 w-64 h-64 bg-accent-gold/5 rounded-full blur-3xl z-0" />

            <div className="relative z-10 w-full">
                <div className="hero-sub font-data text-accent text-xs uppercase tracking-[0.5em] font-bold mb-6 mt-12 md:mt-0">
                    Premium Craftsmanship
                </div>
                <h1 className="hero-title">
                    <div className="overflow-hidden">
                        <span className="hero-line block font-heading font-black text-5xl md:text-7xl lg:text-[7rem] leading-[0.8] text-primary uppercase italic">Log Homes</span>
                    </div>
                    <div className="overflow-hidden">
                        <span className="hero-line block font-heading font-black text-5xl md:text-7xl lg:text-[7rem] leading-[0.8] text-accent uppercase">&amp; Wendys</span>
                    </div>
                </h1>
                
                <p className="hero-sub font-heading text-lg md:text-2xl text-foreground/40 max-w-2xl mt-8 mb-12 leading-relaxed font-bold italic">
                    Junior's Trade specializes in building beautiful log cabins, durable wendy houses, and high-quality woodwork tailored to your lifestyle.
                </p>

                <div className="hero-cta flex flex-wrap gap-4">
                    <Button className="h-20 px-12 group" onClick={() => { setPage('portfolio'); window.scrollTo(0, 0); }}>
                        View Projects <ArrowRight className="group-hover:translate-x-1 transition-transform" />
                    </Button>
                    <div className="flex items-center gap-4 px-8 border border-foreground/10 rounded-full text-foreground/40 font-data text-xs uppercase tracking-widest bg-white/50 backdrop-blur-sm">
                        <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                        Available for Build
                    </div>
                </div>
            </div>

            <div className="hero-shapes absolute right-20 top-1/2 -translate-y-1/2 hidden xl:block w-[500px] h-[600px]">
                <div className="relative w-full h-full">
                    <div className="absolute inset-0 rounded-[4rem] overflow-hidden rotate-6 shadow-2xl">
                        <img src="/img1.jpeg" className="w-full h-full object-cover" alt="Log Home" />
                    </div>
                    <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-white rounded-[3rem] p-8 shadow-2xl border border-foreground/5 z-20">
                        <Hammer size={40} className="text-accent mb-4" />
                        <div className="font-heading font-black text-3xl text-primary leading-none uppercase">Long</div>
                        <div className="font-heading font-black text-3xl text-primary leading-none uppercase">Lasting</div>
                        <div className="font-data text-[10px] text-foreground/30 uppercase mt-2 tracking-widest font-bold">Built to Endure</div>
                    </div>
                </div>
            </div>
        </section>
    );
};

const Metrics = () => {
    return (
        <section className="py-20 bg-primary text-white">
            <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
                {[
                    { label: 'Structures Built', value: '450+' },
                    { label: 'Custom Designs', value: '1000+' },
                    { label: 'Years Experience', value: '15+' },
                    { label: 'Happy Clients', value: '100%' }
                ].map((stat, i) => (
                    <div key={i} className="space-y-2">
                        <div className="text-4xl md:text-5xl font-heading font-black text-accent-gold">{stat.value}</div>
                        <div className="text-[10px] font-data uppercase tracking-[0.3em] font-bold text-white/40">{stat.label}</div>
                    </div>
                ))}
            </div>
        </section>
    );
};

const Services = () => {
    const services = [
        {
            title: 'Log Cabins',
            desc: 'Tailor-made log homes built for durability and comfort.',
            image: '/img2.jpeg'
        },
        {
            title: 'Wendy Houses',
            desc: 'High-quality wendy houses for living spaces or storage.',
            image: '/img3.jpeg'
        },
        {
            title: 'Nutec Houses',
            desc: 'Modern, fire-resistant and highly durable Nutec construction.',
            image: '/img4.jpeg'
        },
        {
            title: 'Custom Kitchens',
            desc: 'Beautiful custom kitchen units and wooden cabinets built to fit.',
            image: '/img5.jpeg'
        },
        {
            title: 'Carports & Covers',
            desc: 'Sturdy wooden and steel carports to protect your vehicles.',
            image: '/img6.jpeg'
        },
        {
            title: 'Decking & Woodwork',
            desc: 'Premium wooden decks, patios, and outdoor timber craft.',
            image: '/img7.jpeg'
        }
    ];

    return (
        <section id="services" className="py-40 bg-white px-6">
            <div className="max-w-7xl mx-auto">
                <div className="mb-24">
                    <span className="font-data text-accent text-xs uppercase tracking-[0.5em] font-bold block mb-6">Our Work</span>
                    <h2 className="font-heading font-black text-5xl md:text-7xl text-primary uppercase tracking-tighter italic">Bespoke Structures</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((service, i) => (
                        <div key={i} className="group relative bg-white border border-foreground/5 rounded-[2.5rem] overflow-hidden p-8 hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
                            <div className="absolute top-0 left-0 w-full h-1 bg-accent scale-x-0 group-hover:scale-x-100 transition-transform duration-700 origin-left" />
                            <h3 className="font-heading font-black text-2xl text-primary uppercase mb-4 tracking-tighter">{service.title}</h3>
                            <p className="text-foreground/40 font-heading text-sm leading-relaxed mb-8">{service.desc}</p>
                            <div className="aspect-[4/5] rounded-2xl overflow-hidden transition-all duration-700">
                                <img src={service.image} alt={service.title} className="w-full h-full object-cover" />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

const PrecisionSection = () => {
    return (
        <section id="precision" className="py-40 bg-surface px-6 overflow-hidden">
            <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-24">
                <div className="lg:w-1/2 relative">
                    <div className="relative z-10 rounded-[3rem] overflow-hidden shadow-2xl border-4 border-white">
                        <img src="/img8.jpeg" className="w-full h-full object-cover" alt="Precision Craft" />
                        <div className="absolute inset-0 bg-accent/10 mix-blend-overlay" />
                    </div>
                </div>
                
                <div className="lg:w-1/2">
                    <span className="font-data text-accent text-xs uppercase tracking-[0.5em] font-bold block mb-6">The Art of Building</span>
                    <h2 className="font-heading font-black text-6xl text-primary uppercase tracking-tighter leading-[0.9] mb-8">Structural <br /> <span className="text-accent-gold italic">Integrity</span></h2>
                    <div className="space-y-10">
                        {[
                            { title: 'Treated Timber', desc: 'Sourced from the best suppliers, ensuring insect resistance and long life.', icon: <Leaf /> },
                            { title: 'Weather Sealed', desc: 'Precision joints and premium sealants protect against rain and harsh sun.', icon: <ShieldCheck /> },
                            { title: 'Master Carpenters', desc: 'Our builders bring years of structural and creative woodwork experience.', icon: <Hammer /> }
                        ].map((item, i) => (
                            <div key={i} className="flex gap-6">
                                <div className="shrink-0 w-12 h-12 rounded-xl bg-white flex items-center justify-center text-accent shadow-sm border border-foreground/5">
                                    {item.icon}
                                </div>
                                <div>
                                    <h4 className="font-heading font-black text-lg text-primary uppercase tracking-tighter md:mb-1">{item.title}</h4>
                                    <p className="text-foreground/40 text-sm font-heading leading-relaxed font-bold italic">{item.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

const NewMaterialsSection = () => {
    return (
        <section id="materials" className="py-40 bg-white px-6">
             <div className="max-w-7xl mx-auto">
                 <div className="text-center mb-24 max-w-3xl mx-auto">
                     <span className="font-data text-accent text-xs uppercase tracking-[0.5em] font-bold block mb-6">Raw Components</span>
                     <h2 className="font-heading font-black text-5xl md:text-7xl text-primary uppercase tracking-tighter">Premium <span className="text-accent italic">Materials</span></h2>
                     <p className="text-foreground/50 mt-8 font-heading text-lg">We never compromise on the core elements of the build. Every log, sheet, and fitting is selected for maximum durability.</p>
                 </div>
                 
                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                      {[
                          { title: 'Treated Pine Logs', tag: 'Structure', img: '/img9.jpeg' },
                          { title: 'Nutec Fibre Boards', tag: 'Cladding', img: '/img10.jpeg' },
                          { title: 'Galvanized Roofing', tag: 'Shelter', img: '/img11.jpeg' },
                          { title: 'Hardwood Finishes', tag: 'Interior', img: '/img12.jpeg' }
                      ].map((mat, i) => (
                          <div key={i} className="group overflow-hidden rounded-[2rem] bg-surface relative aspect-[3/4]">
                              <img src={mat.img} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" alt={mat.title} />
                              <div className="absolute inset-0 bg-gradient-to-t from-primary/90 to-transparent p-8 flex flex-col justify-end transform translate-y-4 group-hover:translate-y-0 transition-all">
                                  <div className="font-data text-[10px] text-accent-gold uppercase tracking-widest font-bold mb-2">{mat.tag}</div>
                                  <h3 className="text-white font-heading font-black text-2xl uppercase">{mat.title}</h3>
                              </div>
                          </div>
                      ))}
                 </div>
             </div>
        </section>
    );
};


const Portfolio = () => {
    return (
        <section id="portfolio" className="py-40 bg-surface">
            <div className="max-w-7xl mx-auto px-6 mb-24 flex flex-col md:flex-row justify-between items-end gap-8">
                <div>
                  <span className="font-data text-accent text-xs uppercase tracking-[0.5em] font-bold block mb-6">Our Builds</span>
                  <h2 className="font-heading font-black text-5xl md:text-7xl text-primary uppercase tracking-tighter">Project <span className="text-accent underline decoration-accent-gold decoration-4 underline-offset-8">Gallery</span></h2>
                </div>
                <div className="max-w-md text-right">
                    <p className="text-foreground/40 font-heading italic font-bold">Explore some of our recently completed structural projects.</p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 px-4 h-[600px] max-w-screen-2xl mx-auto">
                {[
                    { img: '/img1.jpeg', span: 'col-span-2 row-span-2' },
                    { img: '/img3.jpeg', span: 'col-span-1 row-span-1' },
                    { img: '/img5.jpeg', span: 'col-span-1 row-span-1' },
                    { img: '/img4.jpeg', span: 'col-span-2 row-span-1' }
                ].map((item, i) => (
                    <div key={i} className={cn("relative overflow-hidden group cursor-pointer rounded-3xl", item.span)}>
                        <img src={item.img} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" alt="Portfolio" />
                        <div className="absolute inset-0 bg-primary/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                            <ExternalLink className="text-white" size={40} />
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

const ArticleSection = () => {
    const articles = [
        {
            title: 'Why Nutec is becoming the standard for Wendy houses',
            category: 'Innovation',
            date: 'Oct 12, 2026',
            image: '/img12.jpeg'
        },
        {
            title: 'Maintaining your wooden log cabin over the years',
            category: 'Maintenance',
            date: 'Oct 08, 2026',
            image: '/img13.jpeg'
        },
        {
            title: 'Maximizing space in custom modular structures',
            category: 'Design',
            date: 'Sep 29, 2026',
            image: '/img14.jpeg'
        }
    ];

    return (
        <section className="py-40 bg-white px-6 md:px-20 lg:px-32">
            <div className="max-w-7xl mx-auto">
                <div className="flex justify-between items-end mb-24">
                    <div>
                        <span className="font-data text-accent text-xs uppercase tracking-[0.5em] font-bold block mb-6">Journal</span>
                        <h2 className="font-heading font-black text-5xl md:text-7xl text-primary uppercase tracking-tighter italic">Insights</h2>
                    </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                    {articles.map((post, i) => (
                        <div key={i} className="group cursor-pointer">
                            <div className="aspect-[16/10] overflow-hidden rounded-3xl mb-8">
                                <img src={post.image} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" alt={post.title} />
                            </div>
                            <div className="flex gap-4 mb-4 font-data text-[10px] uppercase font-bold tracking-widest text-accent">
                                <span>{post.category}</span>
                                <span className="opacity-20">//</span>
                                <span className="text-foreground/30">{post.date}</span>
                            </div>
                            <h3 className="font-heading font-black text-2xl text-primary uppercase tracking-tighter leading-tight group-hover:text-accent transition-colors">{post.title}</h3>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

const TestimonialSection = () => {
    const reviews = [
        {
            name: 'Michael V.',
            status: 'Homeowner',
            date: '2 weeks ago',
            text: 'Junior\'s Trade built an incredible log cabin in my backyard. The quality of the wood and the perfect finishing are exactly what we asked for. Highly recommend them!',
            avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&h=200&q=80'
        },
        {
            name: 'Sarah D.',
            status: 'Business Owner',
            date: 'a month ago',
            text: 'We needed a reliable structure for an outdoor office, and they delivered a fantastic Nutec house. It arrived on time and the insulation is excellent.',
            avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&h=200&q=80'
        },
        {
            name: 'David L.',
            status: 'Verified Client',
            date: '3 months ago',
            text: 'I ordered custom kitchen units and they perfectly matched the rustic vibe of my home. Excellent carpenter skills and very professional service.',
            avatar: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=200&h=200&q=80'
        }
    ];

    return (
        <section className="py-40 bg-surface px-6 md:px-20 lg:px-32 overflow-hidden">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row justify-between items-center mb-24 gap-8 text-center md:text-left">
                    <div>
                        <div className="flex items-center justify-center md:justify-start gap-4 mb-4">
                            <span className="font-heading font-black text-4xl text-primary uppercase">Excellent</span>
                            <div className="flex gap-1">
                                {[...Array(5)].map((_, i) => <Zap key={i} size={20} className="fill-accent-gold text-accent-gold" />)}
                            </div>
                        </div>
                        <p className="font-data text-xs font-bold text-foreground/40 uppercase tracking-widest">Client Satisfaction</p>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {reviews.map((rev, i) => (
                        <div key={i} className="bg-white p-8 rounded-2xl shadow-lg border border-foreground/5 flex flex-col">
                            <div className="flex items-center gap-4 mb-6">
                                <img src={rev.avatar} className="w-12 h-12 rounded-full object-cover" alt={rev.name} />
                                <div>
                                    <h4 className="font-heading font-bold text-primary text-sm leading-tight">{rev.name}</h4>
                                    <p className="text-[10px] text-foreground/40">{rev.status}</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-2 mb-4">
                                <div className="flex gap-0.5">
                                    {[...Array(5)].map((_, i) => <Zap key={i} size={14} className="fill-accent-gold text-accent-gold" />)}
                                </div>
                                <span className="text-[10px] text-foreground/30 font-medium">{rev.date}</span>
                            </div>
                            <p className="text-foreground/70 text-sm leading-relaxed font-medium">"{rev.text}"</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

const Contact = () => {
    return (
        <section id="contact" className="py-40 bg-white px-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-accent/5 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2" />
            
            <div className="max-w-7xl mx-auto relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-32">
                    <div>
                        <h2 className="font-heading font-black text-6xl md:text-8xl text-primary uppercase tracking-tighter leading-[0.8] mb-12">Request <br /><span className="text-accent italic">Quote</span></h2>
                        <div className="space-y-12">
                            <div className="flex gap-8 group">
                                <div className="w-14 h-14 rounded-2xl bg-white shadow-md flex items-center justify-center text-accent border border-foreground/5 group-hover:bg-accent group-hover:text-white transition-all">
                                    <Phone size={24} />
                                </div>
                                <div>
                                    <div className="font-data text-[10px] text-accent font-bold tracking-[0.3em] uppercase mb-1">Call Us</div>
                                    <div className="font-heading font-black text-xl text-primary">084 844 8474</div>
                                </div>
                            </div>
                            <div className="flex gap-8 group">
                                <div className="w-14 h-14 rounded-2xl bg-white shadow-md flex items-center justify-center text-accent border border-foreground/5 group-hover:bg-accent group-hover:text-white transition-all">
                                    <Mail size={24} />
                                </div>
                                <div>
                                    <div className="font-data text-[10px] text-accent font-bold tracking-[0.3em] uppercase mb-1">Email Us</div>
                                    <div className="font-heading font-black text-xl text-primary">info@juniorstrade.co.za</div>
                                </div>
                            </div>
                            <div className="flex gap-8 group">
                                <div className="w-14 h-14 rounded-2xl bg-white shadow-md flex items-center justify-center text-accent border border-foreground/5 group-hover:bg-accent group-hover:text-white transition-all">
                                    <MapPin size={24} />
                                </div>
                                <div>
                                    <div className="font-data text-[10px] text-accent font-bold tracking-[0.3em] uppercase mb-1">Location</div>
                                    <div className="font-heading font-black text-xl text-primary">Serving Nation Wide</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-surface p-10 md:p-16 rounded-[4rem] shadow-2xl border border-foreground/5">
                        <form className="space-y-8">
                            <div className="grid grid-cols-2 gap-8">
                                <div className="space-y-2">
                                    <label className="font-data text-[10px] text-accent uppercase tracking-widest font-bold">Full Name</label>
                                    <input type="text" className="w-full bg-transparent border-b border-foreground/10 py-2 focus:outline-none focus:border-accent font-heading" placeholder="John Doe" />
                                </div>
                                <div className="space-y-2">
                                    <label className="font-data text-[10px] text-accent uppercase tracking-widest font-bold">Phone</label>
                                    <input type="tel" className="w-full bg-transparent border-b border-foreground/10 py-2 focus:outline-none focus:border-accent font-heading" placeholder="082 123 4567" />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="font-data text-[10px] text-accent uppercase tracking-widest font-bold">Structure Needed</label>
                                <select className="w-full border-b border-foreground/10 py-2 focus:outline-none focus:border-accent font-heading bg-transparent">
                                    <option>Log Cabin</option>
                                    <option>Wendy House</option>
                                    <option>Nutec Structure</option>
                                    <option>Kitchen Units / Cabinets</option>
                                    <option>Other / Custom Build</option>
                                </select>
                            </div>
                            <div className="space-y-2">
                                <label className="font-data text-[10px] text-accent uppercase tracking-widest font-bold">Size & Specifications</label>
                                <textarea className="w-full bg-transparent border-b border-foreground/10 py-2 focus:outline-none focus:border-accent font-heading min-h-[100px]" placeholder="Tell us the dimensions and details..."></textarea>
                            </div>
                            <Button className="w-full h-20" variant="primary">Get Build Estimate</Button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
};

const Footer = ({ setPage }) => {
    const handleNav = (id) => {
        setPage(id);
        window.scrollTo(0, 0);
    };

    return (
        <footer className="bg-primary pt-40 pb-20 px-6">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col lg:flex-row justify-between mb-40 gap-24">
                    <div className="max-w-md">
                        <div className="flex items-center gap-4 mb-8 cursor-pointer" onClick={() => handleNav('home')}>
                           <div className="w-20 h-20 flex items-center justify-center transition-transform duration-500 hover:scale-105">
                               <img src="/logo.png" alt="Junior's Trade Logo" className="w-full h-full object-contain rounded-xl" />
                           </div>
                           <div className="font-heading font-black text-3xl uppercase tracking-tighter text-white leading-none">
                               Junior's <span className="text-accent-gold block text-xs tracking-[0.4em]">Trade</span>
                           </div>
                        </div>
                        <p className="text-white/40 font-heading leading-relaxed font-bold italic text-sm uppercase tracking-widest mb-10">
                            Setting the standard in Log Cabins & Wendy Houses. From foundational design to internal custom woodwork, we build spaces that last.
                        </p>
                        <div className="flex gap-6">
                            {[Instagram, Linkedin, Twitter].map((Icon, i) => (
                                <a key={i} className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-white hover:bg-accent hover:border-accent transition-all cursor-pointer">
                                    <Icon size={18} />
                                </a>
                            ))}
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-20">
                        <div>
                            <h5 className="font-data text-accent-gold text-xs uppercase tracking-widest mb-10 font-black">SOLUTIONS</h5>
                            <ul className="space-y-4 text-white/40 font-heading text-xs font-bold uppercase tracking-widest">
                                <li><button onClick={() => handleNav('services')} className="hover:text-accent transition-colors">Log Cabins</button></li>
                                <li><button onClick={() => handleNav('services')} className="hover:text-accent transition-colors">Wendy Houses</button></li>
                                <li><button onClick={() => handleNav('services')} className="hover:text-accent transition-colors">Nutec Builds</button></li>
                                <li><button onClick={() => handleNav('services')} className="hover:text-accent transition-colors">Kitchen Units</button></li>
                            </ul>
                        </div>
                        <div>
                            <h5 className="font-data text-accent-gold text-xs uppercase tracking-widest mb-10 font-black">COMPANY</h5>
                            <ul className="space-y-4 text-white/40 font-heading text-xs font-bold uppercase tracking-widest">
                                <li><button onClick={() => handleNav('about')} className="hover:text-accent transition-colors">About Us</button></li>
                                <li><button onClick={() => handleNav('portfolio')} className="hover:text-accent transition-colors">Projects</button></li>
                                <li><button onClick={() => handleNav('materials')} className="hover:text-accent transition-colors">Materials</button></li>
                                <li><button onClick={() => handleNav('faq')} className="hover:text-accent transition-colors">FAQ</button></li>
                            </ul>
                        </div>
                    </div>
                </div>

                <div className="pt-16 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8 font-data text-[9px] text-white/20 uppercase tracking-[0.5em]">
                    <div>© 2026 JUNIOR'S TRADE. LOG HOMES & WENDYS.</div>
                    <div className="flex gap-10">
                        <button className="hover:text-white transition-colors">Privacy Policy</button>
                        <button className="hover:text-white transition-colors">Terms of Build</button>
                    </div>
                </div>
            </div>
        </footer>
    );
};

const AboutPage = () => (
    <div className="pt-40 pb-20 px-6 md:px-20 lg:px-32 bg-white min-h-screen">
        <div className="max-w-6xl mx-auto">
            <span className="font-data text-accent text-xs uppercase tracking-[0.5em] font-bold block mb-6">Our Legacy</span>
            <h1 className="font-heading font-black text-7xl text-primary uppercase tracking-tighter leading-none mb-12">Master <br /> <span className="text-accent italic">Craftsmen</span></h1>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-start">
                <p className="font-heading text-xl text-foreground/60 leading-relaxed font-bold italic">
                    With years of experience in structural woodworking, Junior's Trade brings robust and beautiful timber structures to life.
                </p>
                <div className="space-y-8 text-foreground/40 font-heading">
                    <p>We pride ourselves on attention to detail, sourcing the very best treated timber and Nutec plates to ensure your investment stands against the elements.</p>
                    <p>Whether it's a cozy log cabin, a reliable wendy house for the backyard, or intricate custom kitchen cabinets, our team of carpenters works tirelessly to realize your vision.</p>
                </div>
            </div>
            <div className="mt-32 rounded-[4rem] overflow-hidden aspect-video shadow-2xl">
                <img src="/img8.jpeg" className="w-full h-full object-cover" alt="Building team" />
            </div>
        </div>
    </div>
);

const ServicesPage = () => (
    <div className="pt-40 pb-20 px-6 md:px-20 lg:px-32 bg-white min-h-screen">
        <div className="max-w-6xl mx-auto">
            <span className="font-data text-accent text-xs uppercase tracking-[0.5em] font-bold block mb-6">Builds & Craft</span>
            <h1 className="font-heading font-black text-7xl text-primary uppercase tracking-tighter leading-none mb-24">Precision <br /> <span className="text-accent italic">Woodwork</span></h1>
            <Services />
        </div>
    </div>
);

const FAQPage = () => (
    <div className="pt-40 pb-20 px-6 md:px-20 lg:px-32 bg-surface min-h-screen">
        <div className="max-w-4xl mx-auto">
            <span className="font-data text-accent text-xs uppercase tracking-[0.5em] font-bold block mb-6">Knowledge Base</span>
            <h1 className="font-heading font-black text-7xl text-primary uppercase tracking-tighter leading-none mb-24">Structure <br /> <span className="text-accent italic">FAQ</span></h1>
            <div className="space-y-12">
                {[
                    { q: 'How long does a Wendy House last?', a: 'With our premium treated wood and regular care, our structures can easily last 15-20+ years.' },
                    { q: 'Do you offer custom kitchen units with the cabins?', a: 'Yes! We have master carpenters who can fit out your cabin or home with beautiful custom cabinetry.' },
                    { q: 'Is Nutec better than Wood?', a: 'Nutec is highly durable and fire-resistant, great for longevity and low maintenance. Wood offers a classic aesthetic and natural insulation. Both are great depending on your needs.' },
                    { q: 'Do you prepare the ground before building?', a: 'Yes, we assess the site and ensure the foundation blocks or slabs are perfectly leveled for structural integrity.' }
                ].map((item, i) => (
                    <div key={i} className="border-b border-foreground/5 pb-10">
                        <h4 className="font-heading font-black text-2xl text-primary uppercase mb-4 tracking-tighter">{item.q}</h4>
                        <p className="text-foreground/40 font-heading leading-relaxed font-bold italic">{item.a}</p>
                    </div>
                ))}
            </div>
        </div>
    </div>
);



const WhatsAppButton = () => (
    <a 
        href="https://wa.me/27848448474" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-10 right-10 z-[1000] w-16 h-16 bg-[#25D366] text-white rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transition-transform duration-300 group"
        title="Chat on WhatsApp"
    >
        <div className="absolute inset-0 bg-[#25D366] rounded-full animate-ping opacity-20 group-hover:animate-none" />
        <svg 
            viewBox="0 0 24 24" 
            className="w-8 h-8 fill-current"
            xmlns="http://www.w3.org/2000/svg"
        >
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
    </a>
);

export default function App() {
    const [page, setPage] = useState('home');

    return (
        <div className="bg-background min-h-screen text-foreground scroll-smooth selection:bg-accent selection:text-white pb-0">
            <Navbar activePage={page} setPage={setPage} />
            <main>
                {page === 'home' && (
                    <>
                        <Hero setPage={setPage} />
                        <Metrics />
                        <Services />
                        <PrecisionSection />
                        <NewMaterialsSection />
                        <Portfolio />
                        <ArticleSection />
                        <TestimonialSection />
                        <Contact />
                    </>
                )}
                {page === 'services' && <ServicesPage />}
                {page === 'about' && <AboutPage />}
                {page === 'portfolio' && (
                    <div className="pt-40 bg-surface">
                       <Portfolio />
                    </div>
                )}
                {page === 'materials' && (
                     <div className="pt-40 bg-white">
                         <NewMaterialsSection />
                     </div>
                )}
                {page === 'faq' && <FAQPage />}
                {page === 'contact' && <Contact />}
            </main>
            <WhatsAppButton />
            <Footer setPage={setPage} />
        </div>
    );
}
