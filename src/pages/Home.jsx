import { useEffect, useState, useRef, useCallback } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import front1 from '../assets/front1.png'
import cafeImg from '../assets/cafe.png'
import wqiImg from '../assets/wqi.png'
import dnsImg from '../assets/server.png'

gsap.registerPlugin(ScrollTrigger)

const navItems = ['INDEX', 'INFO', 'WORK', 'CONTRA', 'LINKEDIN', 'GITHUB']

const projects = [
  {
    title: 'Banarasiya Cafe',
    category: 'Cafe Website',
    tags: ['Modern responsive UI', 'Dark mode', 'Tailwind CSS'],
    image: cafeImg,
    link: 'https://banarasiya-cafe.netlify.app/'
  },
  {
    title: 'WQI-Calculator',
    category: 'Web App',
    tags: ['Real-time calculations', 'History log', 'Keyboard support'],
    image: wqiImg,
    link: 'https://wqi-calculator.onrender.com/'
  },
  {
    title: 'DNS Status Tracker',
    category: 'Monitoring Tool',
    tags: ['Live updates', 'WebSocket', 'Analytics dashboard'],
    image: dnsImg,
    link: 'https://github.com/flickshot-bit/dns-monitor'
  }
]

const skills = {
  Programming: ['Python', 'JavaScript', 'SQL'],
  'AI/ML': ['Supervised Learning', 'LangChain', 'LangGraph'],
  'Web/UI': ['HTML', 'CSS', 'SCSS', 'UI/UX'],
  Tools: ['AWS', 'Power BI', 'Git'],
  DB: ['MySQL', 'PostgreSQL'],
  Other: ['Debugging', 'Teamwork', 'Prompt Engineering'],
  Languages: ['English (Fluent)', 'French (basic)']
}

const processSteps = ['Discover', 'Design', 'Develop', 'Deliver']

const Home = () => {
  const [time, setTime] = useState('')
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 })
  const [isLoading, setIsLoading] = useState(true)

  const heroImageRef = useRef(null)
  const heroParallaxRef = useRef(null)
  const bgGradientRef = useRef(null)
  const bottomInfoRef = useRef(null)
  const heroContentRef = useRef(null)

  const workRef = useRef(null)
  const aboutRef = useRef(null)
  const contactRef = useRef(null)

  const projectCardsRef = useRef([])
  const aboutTextRef = useRef(null)
  const processRefs = useRef([])
  const contactElementsRef = useRef([])

  const loaderRef = useRef(null)
  const loaderTextRef = useRef(null)
  const progressBarRef = useRef(null)

  useEffect(() => {
    if (isLoading) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'auto'
    }
    return () => {
      document.body.style.overflow = 'auto'
    }
  }, [isLoading])

  useEffect(() => {
    if (!isLoading) return

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          setIsLoading(false)
        },
      })

      tl.fromTo(progressBarRef.current,
        { width: '0%' },
        { width: '100%', duration: 1.4, ease: 'expo.out' }
      )

      tl.to({}, { duration: 0.3 })

      tl.to(loaderTextRef.current, {
        opacity: 0,
        duration: 0.4,
        ease: 'power2.in',
      }, '-=0.6')

      tl.to(loaderRef.current, {
        y: '-100%',
        duration: 1,
        ease: 'expo.inOut',
      })

      tl.from(heroContentRef.current, {
        opacity: 0,
        y: 60,
        duration: 1,
        ease: 'expo.out',
      }, '-=0.5')
    })

    return () => ctx.revert()
  }, [isLoading])

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('body', {
        opacity: 0,
        duration: 0.6,
      })
    })
    return () => ctx.revert()
  }, [])

  useEffect(() => {
    const tick = () => {
      const t = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true,
      }).format(new Date()).toUpperCase()
      setTime('IN ' + t)
    }
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [])

  useEffect(() => {
    const mm = gsap.matchMedia()
    mm.add('(pointer: fine)', () => {
      const handleMouseMove = (e) => {
        if (!heroImageRef.current) return
        const rect = heroImageRef.current.getBoundingClientRect()
        const centerX = rect.left + rect.width / 2
        const centerY = rect.top + rect.height / 2
        const deltaX = (e.clientX - centerX) / (rect.width / 2)
        const deltaY = (e.clientY - centerY) / (rect.height / 2)
        setTilt({ rotateY: deltaX * 3, rotateX: -deltaY * 3 })
      }
      const handleMouseLeave = () => setTilt({ rotateX: 0, rotateY: 0 })
      window.addEventListener('mousemove', handleMouseMove)
      window.addEventListener('mouseleave', handleMouseLeave)
      return () => {
        window.removeEventListener('mousemove', handleMouseMove)
        window.removeEventListener('mouseleave', handleMouseLeave)
      }
    })
    mm.add('(pointer: coarse)', () => setTilt({ rotateX: 0, rotateY: 0 }))
    return () => mm.revert()
  }, [])

  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia()

      mm.add('(min-width: 768px)', () => {
        if (heroParallaxRef.current) {
          gsap.to(heroParallaxRef.current, {
            y: 180,
            ease: 'none',
            scrollTrigger: { trigger: 'body', start: 'top top', end: 'bottom bottom', scrub: 0.7 }
          })
        }
        if (bgGradientRef.current) {
          gsap.to(bgGradientRef.current, {
            backgroundPosition: '50% 20%',
            ease: 'none',
            scrollTrigger: { trigger: 'body', start: 'top top', end: 'bottom bottom', scrub: 1 }
          })
        }
        if (bottomInfoRef.current) {
          gsap.to(bottomInfoRef.current, {
            x: 40,
            ease: 'none',
            scrollTrigger: { trigger: 'body', start: 'top top', end: 'bottom bottom', scrub: 0.5 }
          })
        }
      })

      mm.add('(max-width: 767px)', () => {
        if (heroParallaxRef.current) {
          gsap.to(heroParallaxRef.current, {
            y: 60,
            ease: 'none',
            scrollTrigger: { trigger: 'body', start: 'top top', end: 'bottom bottom', scrub: 0.3 }
          })
        }
        if (bgGradientRef.current) {
          gsap.to(bgGradientRef.current, {
            backgroundPosition: '50% 10%',
            ease: 'none',
            scrollTrigger: { trigger: 'body', start: 'top top', end: 'bottom bottom', scrub: 0.5 }
          })
        }
      })

      mm.add('(min-width: 768px)', () => {
        projectCardsRef.current.forEach((card, idx) => {
          if (card) {
            gsap.fromTo(card,
              { opacity: 0, y: 60, scale: 0.95 },
              {
                opacity: 1, y: 0, scale: 1,
                duration: 0.8,
                delay: idx * 0.1,
                scrollTrigger: { trigger: card, start: 'top 85%', toggleActions: 'play none none reverse' }
              }
            )
          }
        })
        if (aboutTextRef.current) {
          gsap.fromTo(aboutTextRef.current,
            { opacity: 0, x: -50 },
            {
              opacity: 1, x: 0,
              duration: 1,
              scrollTrigger: { trigger: aboutTextRef.current, start: 'top 80%', toggleActions: 'play none none reverse' }
            }
          )
        }
        processRefs.current.forEach((step, idx) => {
          if (step) {
            gsap.fromTo(step,
              { opacity: 0, scale: 0.8, y: 40 },
              {
                opacity: 1, scale: 1, y: 0,
                duration: 0.6,
                delay: idx * 0.15,
                scrollTrigger: { trigger: step, start: 'top 85%', toggleActions: 'play none none reverse' }
              }
            )
          }
        })
        contactElementsRef.current.forEach((el, idx) => {
          if (el) {
            gsap.fromTo(el,
              { opacity: 0, y: 40 },
              {
                opacity: 1, y: 0,
                duration: 0.7,
                delay: idx * 0.1,
                scrollTrigger: { trigger: el, start: 'top 85%', toggleActions: 'play none none reverse' }
              }
            )
          }
        })
      })

      mm.add('(max-width: 767px)', () => {
        projectCardsRef.current.forEach((card, idx) => {
          if (card) {
            gsap.fromTo(card,
              { opacity: 0, y: 30 },
              {
                opacity: 1, y: 0,
                duration: 0.5,
                delay: idx * 0.05,
                scrollTrigger: { trigger: card, start: 'top 85%', toggleActions: 'play none none reverse' }
              }
            )
          }
        })
        if (aboutTextRef.current) {
          gsap.fromTo(aboutTextRef.current,
            { opacity: 0, y: 30 },
            {
              opacity: 1, y: 0,
              duration: 0.6,
              scrollTrigger: { trigger: aboutTextRef.current, start: 'top 80%', toggleActions: 'play none none reverse' }
            }
          )
        }
        processRefs.current.forEach((step, idx) => {
          if (step) {
            gsap.fromTo(step,
              { opacity: 0, y: 20 },
              {
                opacity: 1, y: 0,
                duration: 0.4,
                delay: idx * 0.05,
                scrollTrigger: { trigger: step, start: 'top 85%', toggleActions: 'play none none reverse' }
              }
            )
          }
        })
        contactElementsRef.current.forEach((el, idx) => {
          if (el) {
            gsap.fromTo(el,
              { opacity: 0, y: 20 },
              {
                opacity: 1, y: 0,
                duration: 0.5,
                delay: idx * 0.05,
                scrollTrigger: { trigger: el, start: 'top 85%', toggleActions: 'play none none reverse' }
              }
            )
          }
        })
      })

      const skillTags = document.querySelectorAll('.skill-tag')
      mm.add('(min-width: 768px)', () => {
        skillTags.forEach((tag, idx) => {
          gsap.fromTo(tag,
            { opacity: 0, y: 30 },
            {
              opacity: 1, y: 0,
              duration: 0.5,
              delay: idx * 0.03,
              scrollTrigger: { trigger: tag, start: 'top 90%', toggleActions: 'play none none reverse' }
            }
          )
        })
      })
      mm.add('(max-width: 767px)', () => {
        skillTags.forEach((tag, idx) => {
          gsap.fromTo(tag,
            { opacity: 0, y: 15 },
            {
              opacity: 1, y: 0,
              duration: 0.3,
              delay: idx * 0.02,
              scrollTrigger: { trigger: tag, start: 'top 90%', toggleActions: 'play none none reverse' }
            }
          )
        })
      })

      if (heroImageRef.current) {
        gsap.fromTo(heroImageRef.current.querySelector('img'),
          { scale: 1.1, opacity: 0 },
          { scale: 1, opacity: 1, duration: 1.2, ease: 'power3.out', delay: 0.5 }
        )
      }

      mm.add('(pointer: fine)', () => {
        document.querySelectorAll('[data-magnetic]').forEach(el => {
          const hover = (e) => {
            const rect = el.getBoundingClientRect()
            const x = e.clientX - rect.left - rect.width / 2
            const y = e.clientY - rect.top - rect.height / 2
            gsap.to(el, { x: x * 0.3, y: y * 0.3, duration: 0.3, ease: 'power2.out' })
          }
          const leave = () => gsap.to(el, { x: 0, y: 0, duration: 0.4, ease: 'back.out' })
          el.addEventListener('mousemove', hover)
          el.addEventListener('mouseleave', leave)
          return () => {
            el.removeEventListener('mousemove', hover)
            el.removeEventListener('mouseleave', leave)
          }
        })
      })
    })
    return () => {
      ctx.revert()
      ScrollTrigger.getAll().forEach(trigger => trigger.kill())
    }
  }, [])

  const scrollToSection = useCallback((section) => {
    if (section === 'INDEX') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } else if (section === 'WORK' && workRef.current) {
      workRef.current.scrollIntoView({ behavior: 'smooth' })
    } else if (section === 'INFO' && aboutRef.current) {
      aboutRef.current.scrollIntoView({ behavior: 'smooth' })
    } else if (section === 'CONTRA' && contactRef.current) {
      contactRef.current.scrollIntoView({ behavior: 'smooth' })
    }
  }, [])

  return (
    <div className="relative w-full text-white overflow-x-hidden" style={{ fontFamily: 'Inter, sans-serif' }}>
      
      {isLoading && (
        <div
          ref={loaderRef}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black/95 backdrop-blur-sm"
          style={{ willChange: 'transform' }}
        >
          <div className="text-center px-4">
            <div
              ref={loaderTextRef}
              className="glitch-text mb-6 sm:mb-8"
              style={{ fontSize: 'clamp(1.8rem, 8vw, 4rem)' }}
            >
              {'ADITYA KUMAR'.split('').map((char, i) => (
                <span key={i} className="loader-letter inline-block">
                  {char === ' ' ? '\u00A0' : char}
                </span>
              ))}
            </div>
            <div className="w-48 sm:w-64 md:w-96 h-[2px] bg-white/20 rounded-full overflow-hidden mx-auto">
              <div
                ref={progressBarRef}
                className="h-full bg-red-500 rounded-full"
                style={{ width: '0%' }}
              />
            </div>
          </div>
        </div>
      )}

      <div className="fixed inset-0 z-0" style={{ background: '#cc0012' }} />
      <div ref={bgGradientRef} className="fixed inset-0 z-0" style={{ background: 'radial-gradient(ellipse 75% 90% at 50% 55%, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.2) 55%, transparent 75%)', backgroundPosition: '50% 50%' }} />
      <div className="fixed bottom-0 left-0 w-full z-20" style={{ height: '35%', background: 'linear-gradient(to top, rgba(0,0,0,0.55) 0%, transparent 100%)' }} />
      <div className="fixed inset-0 z-40 pointer-events-none" style={{ background: 'repeating-linear-gradient(0deg, rgba(0,0,0,0.1) 0px, rgba(255,255,255,0.03) 2px, transparent 3px, transparent 6px)', mixBlendMode: 'overlay' }} />
      <div className="fixed inset-0 z-40 pointer-events-none" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='0.08'/%3E%3C/svg%3E")`, opacity: 0.4, mixBlendMode: 'overlay' }} />

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=Playfair+Display:wght@700;900&family=JetBrains+Mono:wght@400;700&family=Bebas+Neue&family=Rubik+Glitch&display=swap');
        .glitch-text { position: relative; animation: glitch-skew 4s infinite steps(1); font-family: 'Bebas Neue', sans-serif; letter-spacing: 8px; }
        .glitch-text span { display: inline-block; animation: glitch-letter 3s infinite; }
        @keyframes glitch-skew { 0%,100%{transform:skew(0deg)}95%{transform:skew(2deg)}96%{transform:skew(-2deg)}97%{transform:skew(0deg)} }
        @keyframes glitch-letter { 0%,100%{transform:translate(0);text-shadow:2px 0 #0ff,-2px 0 #f0f}5%{transform:translate(-2px,1px);text-shadow:3px 0 #0ff,-3px 0 #f0f}10%{transform:translate(2px,-1px);text-shadow:-2px 0 #0ff,2px 0 #f0f}15%{transform:translate(0);text-shadow:none} }
        .cyber-flicker { animation: flicker 3s infinite; font-family: 'JetBrains Mono', monospace; }
        @keyframes flicker { 0%,100%{opacity:1;text-shadow:0 0 5px #0ff}50%{opacity:0.9;text-shadow:0 0 15px #f0f}51%{opacity:1;text-shadow:0 0 5px #0ff} }
        .nav-item { font-family: 'JetBrains Mono', monospace; font-weight: 700; letter-spacing: 0.2em; }
        .doctor-glitch { font-family: 'Rubik Glitch', cursive; font-weight: 400; text-transform: uppercase; animation: doctor-shake 0.3s infinite steps(2); text-shadow: 3px 0 #ff00c1, -3px 0 #00fff9; letter-spacing: 0.05em; }
        @keyframes doctor-shake { 0%{transform:translate(0)}20%{transform:translate(-2px,1px)}40%{transform:translate(2px,-1px)}60%{transform:translate(-1px,2px)}80%{transform:translate(1px,-2px)}100%{transform:translate(0)} }
        .body-text { font-family: 'Inter', sans-serif; font-weight: 400; line-height: 1.6; }
        .bottom-left-text { font-family: 'JetBrains Mono', monospace; font-size: 8px; font-weight: 500; letter-spacing: 0.15em; }
        @media (min-width: 768px) { .bottom-left-text { font-size: 10px; } }
        .section-title { font-family: 'Bebas Neue', sans-serif; font-size: clamp(2rem, 6vw, 5rem); letter-spacing: 4px; }
        .will-change-transform { will-change: transform; }
        .loader-letter { display: inline-block; will-change: transform, opacity, filter; }
      `}</style>

      <nav className="absolute top-0 left-0 w-full z-50 flex justify-between items-center px-3 sm:px-6 md:px-16 pt-4 sm:pt-6 md:pt-8 pb-3 flex-wrap gap-1 sm:gap-2 md:gap-4">
        {navItems.map((item, i) => (
          <motion.a
            key={item}
            href="#"
            onClick={(e) => {
              e.preventDefault()
              if (item === 'LINKEDIN') window.open('https://www.linkedin.com/in/aditya-kumar-2369ab387/', '_blank')
              else if (item === 'GITHUB') window.open('https://github.com/flickshot-bit', '_blank')
              else scrollToSection(item)
            }}
            className="nav-item text-[7px] xs:text-[8px] sm:text-[10px] md:text-xs hover:opacity-40 transition-opacity duration-300 whitespace-nowrap"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.06 * i }}
          >
            {item}
          </motion.a>
        ))}
      </nav>

      <section className="relative h-screen w-full overflow-hidden">
        <div ref={heroParallaxRef} className="absolute inset-0 z-20 flex items-end justify-center pointer-events-none will-change-transform" style={{ transform: `perspective(1000px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`, transformStyle: 'preserve-3d' }}>
          <div ref={heroImageRef} className="will-change-transform">
            <motion.img
              src={front1}
              alt="Aditya"
              initial={{ opacity: 0, y: 60, scale: 1.05 }}
              animate={{ opacity: 1, y: [0, -15, 0], scale: 1 }}
              transition={{ opacity: { duration: 1.2 }, scale: { duration: 1.2 }, y: { duration: 3, repeat: Infinity, ease: "easeInOut" } }}
              className="max-h-[65vh] xs:max-h-[70vh] sm:max-h-[80vh] md:max-h-[90vh] w-auto object-contain object-bottom mx-auto"
            />
          </div>
        </div>

        <div ref={heroContentRef} className="absolute z-30 w-full px-4 sm:px-6 md:px-16 top-1/4 sm:top-1/3 md:top-1/2 transform -translate-y-1/2">
          <div className="flex flex-col md:flex-row justify-between items-start gap-4 md:gap-0">
            <motion.div className="max-w-[220px] xs:max-w-[250px] sm:max-w-[280px]" initial={{ opacity: 0, filter: "blur(2px)" }} animate={{ opacity: 1, filter: "blur(0px)" }} transition={{ duration: 0.6 }}>
              <p className="text-[10px] xs:text-xs font-bold tracking-[0.2em] font-mono mb-1 sm:mb-2">HI, I'M</p>
              <p className="doctor-glitch text-2xl xs:text-3xl sm:text-4xl md:text-5xl leading-tight mb-2 sm:mb-4">ADITYA<br />KUMAR</p>
              <p className="body-text text-[11px] xs:text-xs sm:text-sm opacity-90 mb-4 sm:mb-6">I build fast, scalable, and visually striking digital experiences.</p>
              <div className="flex flex-col xs:flex-row gap-2 xs:gap-3 sm:gap-4">
                <button onClick={() => workRef.current?.scrollIntoView({ behavior: 'smooth' })} className="px-4 xs:px-5 sm:px-6 py-1.5 xs:py-2 border border-white/30 hover:bg-white/10 transition-all text-[11px] xs:text-xs sm:text-sm font-mono">VIEW WORK</button>
                <button onClick={() => contactRef.current?.scrollIntoView({ behavior: 'smooth' })} className="px-4 xs:px-5 sm:px-6 py-1.5 xs:py-2 bg-white text-black hover:bg-white/90 transition-all text-[11px] xs:text-xs sm:text-sm font-mono">HIRE ME</button>
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.2, delay: 1 }} className="cyber-flicker mt-3 md:mt-0">
              <p className="text-[10px] xs:text-xs font-bold mb-1">INDIA</p>
              <p className="text-[10px] xs:text-xs font-bold">{time}</p>
            </motion.div>
          </div>
        </div>

        <div className="absolute z-30 w-full px-3 sm:px-6 md:px-16 bottom-3 sm:bottom-4 md:bottom-10">
          <motion.div className="glitch-text w-full flex justify-start" style={{ fontSize: 'clamp(18px, 6vw, 140px)' }}>
            {'ADITYA KUMAR'.split('').map((char, i) => (
              <motion.span key={i} initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.5 + i * 0.04 }} style={{ display: 'inline-block' }}>{char === ' ' ? '\u00A0' : char}</motion.span>
            ))}
          </motion.div>
        </div>

        <div ref={bottomInfoRef} className="absolute z-30 bottom-2 sm:bottom-3 md:bottom-8 left-3 sm:left-4 md:left-16">
          <motion.div className="bottom-left-text" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.2, delay: 1.2 }}>
            <p>FULL-STACK DEVELOPER</p>
            <p>UI/UX DESIGNER</p>
            <p>FRAMER EXPERT</p>
          </motion.div>
        </div>
      </section>

      <div className="relative z-30 bg-black/80 backdrop-blur-sm mt-[-2px]">
        
        <section ref={workRef} className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 md:px-16">
          <motion.h2 className="section-title text-center mb-10 sm:mb-12 md:mb-16" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>FEATURED PROJECTS</motion.h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 md:gap-8 max-w-7xl mx-auto">
            {projects.map((project, idx) => (
              <div key={idx} ref={el => projectCardsRef.current[idx] = el} className="bg-[#111] rounded-lg overflow-hidden border border-white/10 hover:border-red-500/50 transition-all group cursor-pointer shadow-lg hover:shadow-2xl hover:shadow-red-500/20" onClick={() => window.open(project.link, '_blank')}>
                <div className="h-40 sm:h-44 md:h-48 bg-gradient-to-br from-gray-800 to-gray-900 relative overflow-hidden">
                  <img src={project.image} alt={project.title} className="w-full h-full object-cover opacity-70 group-hover:opacity-100 transition-opacity duration-400" />
                  <div className="absolute inset-0 bg-red-500/0 group-hover:bg-red-500/10 transition-all duration-400" />
                </div>
                <div className="p-4 sm:p-5 md:p-6">
                  <h3 className="text-base sm:text-lg md:text-xl font-bold mb-1 group-hover:text-red-400 transition-colors">{project.title}</h3>
                  <p className="text-red-400 text-xs sm:text-sm font-mono mb-2 md:mb-3">{project.category}</p>
                  <div className="flex flex-wrap gap-1.5 sm:gap-2">
                    {project.tags.map((tag, i) => (
                      <span key={i} className="text-[8px] sm:text-[9px] md:text-[10px] font-mono bg-white/5 px-1.5 sm:px-2 py-0.5 sm:py-1 rounded group-hover:bg-red-500/20 transition-all">{tag}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section ref={aboutRef} className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 md:px-16 border-t border-white/10">
          <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-8 sm:gap-12 md:gap-16">
            <div ref={aboutTextRef}>
              <h2 className="section-title text-3xl sm:text-4xl md:text-5xl mb-4 sm:mb-6 md:mb-8">ABOUT ME</h2>
              <p className="body-text text-gray-300 text-xs sm:text-sm md:text-base mb-3 sm:mb-4 md:mb-6">I create fast, clean, and user-first digital solutions. I develop interactive interfaces with a focus on performance, clean UI, and user-focused experiences.</p>
              <p className="body-text text-gray-300 text-xs sm:text-sm md:text-base">With expertise in modern frameworks and design tools, I bridge the gap between beautiful aesthetics and robust functionality. Every project is an opportunity to push boundaries and create meaningful digital experiences.</p>
              <a href="/Aditya_kumar_Resume.pdf" target="_blank" rel="noopener noreferrer" className="mt-5 sm:mt-6 md:mt-8 inline-block px-4 sm:px-5 md:px-6 py-1.5 sm:py-2 border border-red-500 text-red-400 hover:bg-red-500/10 transition-all font-mono text-xs sm:text-sm">VIEW RESUME</a>
            </div>
            <div>
              <h2 className="section-title text-3xl sm:text-4xl md:text-5xl mb-4 sm:mb-6 md:mb-8">SKILLS</h2>
              <div className="space-y-5 sm:space-y-6 md:space-y-8">
                {Object.entries(skills).map(([category, items]) => (
                  <div key={category}>
                    <h3 className="text-red-400 font-mono text-[11px] sm:text-xs md:text-sm mb-1.5 sm:mb-2 md:mb-3 tracking-wider">{category}</h3>
                    <div className="flex flex-wrap gap-1.5 sm:gap-2">
                      {items.map((skill) => (
                        <span key={skill} className="skill-tag bg-white/5 px-2 sm:px-2.5 md:px-3 py-0.5 sm:py-1 md:py-1.5 rounded text-[10px] sm:text-xs md:text-sm font-mono">{skill}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-5 sm:mt-6 md:mt-8 pt-4 sm:pt-6 md:pt-8 border-t border-white/10">
                <h3 className="text-red-400 font-mono text-[11px] sm:text-xs md:text-sm mb-1.5 sm:mb-2 md:mb-3 tracking-wider">Tools & Technologies</h3>
                <div className="flex flex-wrap gap-1.5 sm:gap-2">
                  {['Vercel', 'Figma', 'Framer Motion', 'Git', 'Webpack', 'Jest'].map((tool) => (
                    <span key={tool} className="skill-tag bg-white/5 px-2 sm:px-2.5 md:px-3 py-0.5 sm:py-1 md:py-1.5 rounded text-[10px] sm:text-xs md:text-sm font-mono">{tool}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 md:px-16 border-t border-white/10">
          <motion.h2 className="section-title text-center mb-10 sm:mb-12 md:mb-16" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>PROCESS</motion.h2>
          <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-5 sm:gap-6 text-center">
            {processSteps.map((step, idx) => (
              <div key={step} ref={el => processRefs.current[idx] = el} className="relative">
                <div className="text-4xl sm:text-5xl font-bold text-red-500/30 mb-2 sm:mb-3">{String(idx + 1).padStart(2, '0')}</div>
                <h3 className="text-base sm:text-lg md:text-xl font-bold mb-1 sm:mb-2">{step}</h3>
                <p className="text-[10px] sm:text-xs text-gray-400 font-mono">
                  {step === 'Discover' && 'Research & ideation'}
                  {step === 'Design' && 'Prototyping & UI'}
                  {step === 'Develop' && 'Build & test'}
                  {step === 'Deliver' && 'Launch & iterate'}
                </p>
                {idx < processSteps.length - 1 && <div className="hidden md:block absolute top-8 -right-3 w-6 h-px bg-red-500/30" />}
              </div>
            ))}
          </div>
        </section>

        <section ref={contactRef} className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 md:px-16 border-t border-white/10 relative overflow-hidden">
          <div className="absolute inset-0 opacity-10 pointer-events-none">
            <div className="absolute top-10 left-10 w-36 sm:w-48 md:w-64 h-36 sm:h-48 md:h-64 bg-red-500 rounded-full blur-3xl animate-pulse" />
            <div className="absolute bottom-10 right-10 w-40 sm:w-56 md:w-80 h-40 sm:h-56 md:h-80 bg-red-600 rounded-full blur-3xl animate-pulse delay-1000" />
          </div>
          <div className="max-w-6xl mx-auto relative z-10">
            <motion.h2 className="section-title text-center mb-5 sm:mb-6 md:mb-8" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>LET'S CONNECT</motion.h2>
            <motion.p className="text-center text-gray-400 mb-6 sm:mb-8 md:mb-12 max-w-2xl mx-auto italic text-xs sm:text-sm md:text-base" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
              “Have a question, a project idea, or just want to connect? Send a short note and I’ll reply as soon as I can.”
            </motion.p>
            <div className="max-w-4xl mx-auto">
              <div className="grid md:grid-cols-2 gap-5 sm:gap-6 md:gap-8">
                <motion.div ref={el => contactElementsRef.current[0] = el} initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="space-y-5 sm:space-y-6">
                  <div className="group bg-white/5 backdrop-blur-sm rounded-xl sm:rounded-2xl p-4 sm:p-5 md:p-6 border border-white/10 hover:border-red-500/40 transition-all">
                    <h3 className="text-base sm:text-lg md:text-xl font-mono text-red-400 mb-2 sm:mb-3">📧 Email me</h3>
                    <div className="flex flex-col xs:flex-row items-start xs:items-center justify-between bg-black/30 rounded-lg p-2 sm:p-3 gap-2">
                      <code className="text-[11px] xs:text-xs sm:text-sm break-all">adityak58551@gmail.com</code>
                      <button onClick={() => { navigator.clipboard.writeText('adityak58551@gmail.com'); const btn = document.getElementById('copyBtn'); if(btn) { btn.innerHTML = '✅ Copied!'; setTimeout(() => btn.innerHTML = '📋 Copy', 2000) } }} id="copyBtn" className="px-2 sm:px-3 py-0.5 sm:py-1 bg-white/10 hover:bg-red-500/50 rounded text-[10px] xs:text-xs font-mono transition-all">📋 Copy</button>
                    </div>
                    <p className="text-[10px] xs:text-xs text-gray-400 mt-2 sm:mt-3">I usually reply within a business day.</p>
                  </div>
                </motion.div>
                <motion.div ref={el => contactElementsRef.current[1] = el} initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.2 }} className="space-y-5 sm:space-y-6">
                  <div className="bg-white/5 backdrop-blur-sm rounded-xl sm:rounded-2xl p-4 sm:p-5 md:p-6 border border-white/10">
                    <h3 className="text-base sm:text-lg md:text-xl font-mono text-red-400 mb-3 sm:mb-4">🌐 Find me online</h3>
                    <div className="flex gap-4 sm:gap-6">
                      <a href="https://www.linkedin.com/in/aditya-kumar-2369ab387/" target="_blank" rel="noopener noreferrer" className="social-icon text-gray-300 hover:text-red-400 transition-all duration-300 transform hover:scale-110" data-magnetic>
                        <svg className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
                      </a>
                      <a href="https://github.com/flickshot-bit" target="_blank" rel="noopener noreferrer" className="social-icon text-gray-300 hover:text-red-400 transition-all duration-300 transform hover:scale-110" data-magnetic>
                        <svg className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.205 11.387.6.113.82-.26.82-.58 0-.287-.01-1.05-.015-2.06-3.338.726-4.042-1.416-4.042-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.834 2.807 1.304 3.492.997.108-.775.418-1.305.762-1.604-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57 4.765-1.587 8.2-6.085 8.2-11.386 0-6.627-5.373-12-12-12z"/></svg>
                      </a>
                    </div>
                  </div>
                  <div className="bg-white/5 backdrop-blur-sm rounded-xl sm:rounded-2xl p-4 sm:p-5 md:p-6 border border-white/10">
                    <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-3">
                      <div><h3 className="text-[10px] sm:text-xs md:text-sm font-mono text-red-400">📍 Location</h3><p className="text-sm sm:text-base md:text-lg font-bold">India / Remote</p></div>
                      <div className="text-right"><h3 className="text-[10px] sm:text-xs md:text-sm font-mono text-red-400">⏱️ Response time</h3><p className="text-sm sm:text-base md:text-lg font-bold">Usually within a day</p></div>
                    </div>
                    <div className="mt-3 sm:mt-4 pt-3 sm:pt-4 border-t border-white/10">
                      <motion.div animate={{ scale: [1, 1.05, 1] }} transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }} className="bg-red-500/20 border border-red-500/40 rounded-full px-2 sm:px-3 md:px-4 py-1.5 sm:py-2 text-center text-[10px] sm:text-xs md:text-sm font-mono">Open to new projects and honest conversations</motion.div>
                    </div>
                  </div>
                </motion.div>
              </div>
              <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.4 }} className="text-center mt-8 sm:mt-10 md:mt-12">
                <a href="mailto:adityak58551@gmail.com?subject=Hello%20Aditya%20–%20Project%20Inquiry" className="inline-flex items-center gap-1.5 sm:gap-2 px-5 sm:px-6 md:px-8 py-2.5 sm:py-3 md:py-4 bg-red-600 hover:bg-red-700 rounded-full text-sm sm:text-base md:text-lg font-mono font-bold transition-all transform hover:scale-105 shadow-lg">Send a message<span className="text-base sm:text-lg md:text-xl">→</span></a>
              </motion.div>
            </div>
          </div>
        </section>

        <footer className="py-5 sm:py-6 md:py-8 px-4 sm:px-6 md:px-16 border-t border-white/10 text-center text-[9px] sm:text-[10px] md:text-xs text-gray-500 font-mono">
          <p>© 2026 Aditya Kumar — Built with React, Framer Motion & GSAP</p>
        </footer>
      </div>
    </div>
  )
}

export default Home