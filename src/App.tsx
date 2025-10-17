import { useState, useEffect } from 'react'
import { PenTool, BookOpen, Coffee, Sparkles } from 'lucide-react'
import './App.css'

function App() {
  const [scrollY, setScrollY] = useState(0)
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })
  const [currentThought, setCurrentThought] = useState(0)

  const thoughts = [
    "Where thoughts become words",
    "Capturing fleeting moments",
    "Stories waiting to be told",
    "The art of thinking aloud"
  ]

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY)
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY })
    }

    window.addEventListener('scroll', handleScroll)
    window.addEventListener('mousemove', handleMouseMove)

    const interval = setInterval(() => {
      setCurrentThought((prev) => (prev + 1) % thoughts.length)
    }, 4000)

    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('mousemove', handleMouseMove)
      clearInterval(interval)
    }
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-rose-50 overflow-hidden">
      <div 
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `radial-gradient(circle at ${mousePos.x}px ${mousePos.y}px, rgba(245, 158, 11, 0.3) 0%, transparent 50%)`,
          transition: 'background-image 0.3s ease-out'
        }}
      />
      
      <div className="relative min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8">
        <div 
          className="absolute top-20 left-10 opacity-20 animate-bounce"
          style={{ animationDelay: '0s', animationDuration: '6s' }}
        >
          <PenTool size={80} className="text-amber-600" />
        </div>
        
        <div 
          className="absolute bottom-32 right-16 opacity-20 animate-bounce"
          style={{ animationDelay: '2s', animationDuration: '8s' }}
        >
          <BookOpen size={100} className="text-rose-500" />
        </div>

        <div 
          className="absolute top-1/3 right-1/4 opacity-15 animate-bounce"
          style={{ animationDelay: '1s', animationDuration: '7s' }}
        >
          <Coffee size={70} className="text-orange-600" />
        </div>

        <div className="max-w-6xl w-full">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-8 z-10">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/60 backdrop-blur-sm rounded-full border border-amber-200/50 shadow-sm animate-pulse">
                <Sparkles size={20} className="text-amber-500" />
                <span className="text-sm font-medium text-amber-900">Welcome to Ramblings</span>
              </div>

              <h1 className="text-6xl sm:text-7xl lg:text-8xl font-bold leading-tight">
                <span 
                  className="inline-block bg-gradient-to-r from-amber-600 via-orange-500 to-rose-600 bg-clip-text text-transparent animate-gradient"
                  style={{
                    backgroundSize: '200% auto',
                    animation: 'gradient 8s linear infinite'
                  }}
                >
                  Ramblings
                </span>
              </h1>

              <div className="h-24 flex items-center">
                <p 
                  key={currentThought}
                  className="text-2xl sm:text-3xl text-gray-700 font-light animate-fade-in"
                  style={{ animation: 'fadeIn 1s ease-in-out' }}
                >
                  {thoughts[currentThought]}
                </p>
              </div>

              <p className="text-lg text-gray-600 leading-relaxed max-w-lg">
                A space where wandering minds find their voice. Dive into musings, reflections, 
                and the beautiful chaos of unfiltered thoughts.
              </p>

              <div className="flex flex-wrap gap-4">
                <button className="group relative px-8 py-4 bg-gradient-to-r from-amber-500 to-orange-600 text-white rounded-full font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 overflow-hidden">
                  <span className="relative z-10">Start Reading</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-orange-600 to-rose-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </button>
                
                <button className="px-8 py-4 bg-white/80 backdrop-blur-sm text-gray-800 rounded-full font-semibold border-2 border-amber-200 hover:border-amber-400 hover:bg-white shadow-md hover:shadow-lg transform hover:-translate-y-1 transition-all duration-300">
                  Explore Stories
                </button>
              </div>

              <div className="flex items-center gap-8 pt-8">
                <div className="text-center">
                  <div className="text-3xl font-bold text-amber-600">1.2K+</div>
                  <div className="text-sm text-gray-600">Stories</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-orange-600">5K+</div>
                  <div className="text-sm text-gray-600">Readers</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-rose-600">500+</div>
                  <div className="text-sm text-gray-600">Writers</div>
                </div>
              </div>
            </div>

            <div className="relative hidden md:block">
              <div 
                className="absolute inset-0 bg-gradient-to-br from-amber-400/20 to-rose-400/20 blur-3xl rounded-full"
                style={{
                  transform: `translate(${scrollY * 0.1}px, ${scrollY * 0.05}px)`
                }}
              />
              
              <div className="relative">
                <div 
                  className="relative overflow-hidden rounded-3xl shadow-2xl transform hover:scale-105 transition-transform duration-500"
                  style={{
                    transform: `perspective(1000px) rotateY(${(mousePos.x - window.innerWidth / 2) * 0.01}deg) rotateX(${-(mousePos.y - window.innerHeight / 2) * 0.01}deg)`
                  }}
                >
                  <img 
                    src="/images/typewriter.jpg"
                    alt="Vintage typewriter with paper"
                    className="w-full h-auto object-cover"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement
                      target.src = 'https://placehold.co/600x800/f59e0b/ffffff?text=Typewriter'
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                </div>

                <div 
                  className="absolute -bottom-8 -right-8 w-64 h-64 rounded-2xl shadow-xl overflow-hidden border-4 border-white animate-float"
                  style={{ animation: 'float 6s ease-in-out infinite' }}
                >
                  <img 
                    src="/images/journal-bed.jpg"
                    alt="Open journal on bed"
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement
                      target.src = 'https://placehold.co/256x256/ea580c/ffffff?text=Journal'
                    }}
                  />
                </div>

                <div className="absolute -top-6 -left-6 w-32 h-32 bg-gradient-to-br from-amber-400 to-orange-500 rounded-full opacity-60 blur-2xl animate-pulse" />
                <div className="absolute -bottom-6 -right-6 w-40 h-40 bg-gradient-to-br from-rose-400 to-pink-500 rounded-full opacity-60 blur-2xl animate-pulse" style={{ animationDelay: '1s' }} />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-gray-400 rounded-full flex justify-center pt-2">
          <div className="w-1.5 h-3 bg-gray-400 rounded-full animate-scroll" />
        </div>
      </div>

      <style>{`
        @keyframes gradient {
          0%, 100% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes float {
          0%, 100% {
            transform: translateY(0px) rotate(-5deg);
          }
          50% {
            transform: translateY(-20px) rotate(-5deg);
          }
        }

        @keyframes scroll {
          0% {
            transform: translateY(0);
            opacity: 1;
          }
          100% {
            transform: translateY(12px);
            opacity: 0;
          }
        }
      `}</style>
    </div>
  )
}

export default App
