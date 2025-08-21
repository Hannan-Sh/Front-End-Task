import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Phone, Mail, MapPin, Facebook, Instagram, Linkedin, Check } from "lucide-react"
import Image from "next/image"
import { Quote } from 'lucide-react';

export default function Main() {

  const testimonials = [
    {
      text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
      avatar: "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=2",
      isHighlighted: false
    },
    {
      text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
      avatar: "https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=2",
      isHighlighted: true
    },
    {
      text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
      avatar: "https://images.pexels.com/photos/1040880/pexels-photo-1040880.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=2",
      isHighlighted: false
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Top Info Bar */}
      <div className="bg-cyan-500 text-white px-4 py-2 text-sm">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4" />
              <span>info@abc.com</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4" />
              <span>PO Box 284 Crawford Bay, BC V0B 1E0</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center hover:bg-gray-100 cursor-pointer">
              <Facebook className="w-4 h-4 text-cyan-500" />
            </div>
            <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center hover:bg-gray-100 cursor-pointer">
              <Instagram className="w-4 h-4 text-cyan-500" />
            </div>
            <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center hover:bg-gray-100 cursor-pointer">
              <Linkedin className="w-4 h-4 text-cyan-500" />
            </div>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header className="bg-white shadow-sm px-4 py-4">
  <div className="max-w-6xl mx-auto flex items-center justify-between">
    <div className="flex items-center">
      <Image
        src="/images/logo.png"
        alt="Care Services Logo"
        width={40}
        height={40}
        className="object-contain"
      />
    </div>

    <nav className="hidden md:flex items-center gap-8">
      <a href="#" className="text-gray-700 hover:text-cyan-500 font-medium transition-colors">
        HOME
      </a>
      <a href="#" className="text-gray-700 hover:text-cyan-500 font-medium transition-colors">
        ABOUT
      </a>
      <a href="#" className="text-gray-700 hover:text-cyan-500 font-medium transition-colors">
        CONTACT US
      </a>
    </nav>

    <div className="flex items-center gap-2 bg-red-500 text-white px-4 py-2 rounded-full">
      <Phone className="w-4 h-4" />
      <span className="font-semibold">250-265-3842</span>
    </div>
  </div>
</header>


      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="relative min-h-[600px] flex items-center">
          <Image src="/images/main-banner.jpg" alt="Caregiver with baby" fill className="object-cover" priority />

          <div className="relative z-10 max-w-6xl mx-auto px-8 py-12 flex justify-start">
            <div className="max-w-2xl">
              <h1 className="text-4xl md:text-5xl font-bold text-white leading-tight mb-8">
                Align your focus with the solution and not{" "}
                <span className="bg-pink-500 text-white px-2 py-1 rounded">the problem.</span>
              </h1>
              <Button className="bg-cyan-500 hover:bg-cyan-600 text-white px-8 py-3 text-lg font-semibold rounded-md">
                Contact Us
              </Button>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1200 120" className="w-full h-20 fill-white">
            <path d="M0,60 C300,120 900,0 1200,60 L1200,120 L0,120 Z"></path>
          </svg>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="max-w-6xl mx-auto px-8">
          <div className="grid md:grid-cols-3 gap-8">
            {/* Parent's Care */}
            <Card className="text-center p-8 shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="space-y-4">
                <div className="w-16 h-16 mx-auto">
                  <Image
                    src="/images/parents-care.png"
                    alt="Parent's Care"
                    width={64}
                    height={64}
                    className="w-full h-full object-contain"
                  />
                </div>
                <h3 className="text-xl font-bold text-gray-800">Parent's Care</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Provides a careful, responsible and extremely effective way
                </p>
              </CardContent>
            </Card>

            {/* Nanny Care */}
            <Card className="text-center p-8 shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="space-y-4">
                <div className="w-16 h-16 mx-auto">
                  <Image
                    src="/images/nanny-care.png"
                    alt="Nanny Care"
                    width={64}
                    height={64}
                    className="w-full h-full object-contain"
                  />
                </div>
                <h3 className="text-xl font-bold text-gray-800">Nanny Care</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Provides a careful, responsible and extremely effective way
                </p>
              </CardContent>
            </Card>

            {/* Aged Persons Care */}
            <Card className="text-center p-8 shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="space-y-4">
                <div className="w-16 h-16 mx-auto">
                  <Image
                    src="/images/aged-person-care.png"
                    alt="Aged Persons Care"
                    width={64}
                    height={64}
                    className="w-full h-full object-contain"
                  />
                </div>
                <h3 className="text-xl font-bold text-gray-800">Aged Persons Care</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Provides a careful, responsible and extremely effective way
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
      {/* Welcome Section */}
      <section className="bg-blue-50 py-16">
        <div className="max-w-6xl mx-auto px-8">
          {/* Welcome Header */}
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-4">Welcome to Spectrum</h2>
            <p className="text-gray-600 max-w-2xl mx-auto leading-relaxed">
              5 star services and accommodations for mothers of new babies, women in need of recovery, or busy mothers
              in need of a getaway.
            </p>
          </div>

          {/* Content Section */}
          <div className="bg-white rounded-lg p-8">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              {/* Image with green border */}
              <div className="relative">
  <div className="bg-green-500 rounded-3xl p-4">
    <div className="bg-white rounded-2xl overflow-hidden">
      <div className="aspect-[4/3] bg-gray-200 rounded-2xl flex items-center justify-center">
        <Image
  src="/images/doctors.jpg"
  alt="Nanny Care"
  width={400}
  height={300}
  className="object-cover w-full h-full"
/>
      </div>
    </div>
  </div>
</div>


              {/* Content */}
              <div className="space-y-6">
                <h3 className="text-2xl md:text-3xl font-bold text-blue-900">
                  The Importance of Proper Postpartum Care
                </h3>

                <p className="text-gray-600 leading-relaxed">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et
                  dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut
                  aliquip ex ea commodo
                </p>

                {/* Feature List */}
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-6 h-6 bg-cyan-500 rounded-full flex items-center justify-center">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                    <span className="text-gray-700 font-medium">Best Quality Services</span>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="w-6 h-6 bg-cyan-500 rounded-full flex items-center justify-center">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                    <span className="text-gray-700 font-medium">Highly Professional Team</span>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="w-6 h-6 bg-cyan-500 rounded-full flex items-center justify-center">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                    <span className="text-gray-700 font-medium">Commitment to Customers</span>
                  </div>
                </div>

                {/* Learn More Button */}
                <Button className="bg-cyan-500 hover:bg-cyan-600 text-white px-8 py-3 text-lg font-semibold rounded-full mt-6">
                  Learn More
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="bg-white py-16">
        <div className="max-w-6xl mx-auto px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Content */}
            <div className="space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold text-blue-900">What We Do</h2>

              <p className="text-gray-600 leading-relaxed">Our goal is to pamper you while you rest.</p>

              <p className="text-gray-600 leading-relaxed">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et
                dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip
                ex ea commodo
              </p>

              {/* Feature List */}
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 bg-cyan-500 rounded-full flex items-center justify-center">
                    
                  </div>
                  <span className="text-gray-700 font-medium">Five Star Service</span>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 bg-cyan-500 rounded-full flex items-center justify-center">
                    <Check className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-gray-700 font-medium">Personalized Care</span>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 bg-cyan-500 rounded-full flex items-center justify-center">
                    <Check className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-gray-700 font-medium">State of the art facility</span>
                </div>
              </div>

              {/* Learn More Button */}
              <Button className="bg-cyan-500 hover:bg-cyan-600 text-white px-8 py-3 text-lg font-semibold rounded-full mt-6">
                Learn More
              </Button>
            </div>

            {/* Images Grid */}
            <div className="grid grid-cols-2 gap-4">
              {/* Top image with cyan border */}
              <div className="col-span-2">
                <div className="bg-cyan-500 rounded-3xl p-4">
                  <div className="bg-white rounded-2xl overflow-hidden">
                    <div className="aspect-[16/9] bg-gray-200 rounded-2xl flex items-center justify-center">
                      <Image
  src="/images/sub1.jpg"
  alt="Nanny Care"
  width={400}
  height={300}
  className="object-cover w-full h-full"
/>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom left image with green border */}
              <div>
                <div className="bg-green-500 rounded-3xl p-4">
                  <div className="bg-white rounded-2xl overflow-hidden">
                    <div className="aspect-square bg-gray-200 rounded-2xl flex items-center justify-center">
                      <Image
  src="/images/sub2.jpg"
  alt="Nanny Care"
  width={400}
  height={300}
  className="object-cover w-full h-full"
/>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom right image without border */}
              <div>
                <div className="rounded-3xl overflow-hidden">
                  <div className="aspect-square bg-gray-200 rounded-3xl flex items-center justify-center">
                    <Image
  src="/images/sub1.jpg"
  alt="Nanny Care"
  width={400}
  height={300}
  className="object-cover w-full h-full"
/>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section>

         <div className="h-auto bg-gradient-to-b from-blue-50 to-blue-100 relative overflow-hidden">
      {/* Wave decorations */}
      <div className="absolute inset-0 opacity-10">
        <svg className="absolute top-0 left-0 w-full h-full" viewBox="0 0 1200 800" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0,300 Q300,200 600,300 T1200,300 L1200,0 L0,0 Z" fill="currentColor" className="text-blue-200" />
          <path d="M0,600 Q300,500 600,600 T1200,600 L1200,800 L0,800 Z" fill="currentColor" className="text-blue-200" />
        </svg>
      </div>
      
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 py-16">
        {/* Header */}
        <div className="text-center mb-16 max-w-2xl">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-6">
            What they are saying
          </h2>
          <p className="text-lg text-slate-600 leading-relaxed">
            The Our mission is to provide affordable, high-quality early education and 
            childcare services for working families to ensure every child.
          </p>
        </div>

        {/* Testimonials */}
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl w-full mb-12">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className={`relative p-8 rounded-3xl shadow-lg transition-all duration-300 hover:shadow-xl ${
                testimonial.isHighlighted 
                  ? 'bg-blue-500 text-white transform scale-105' 
                  : 'bg-white text-slate-700'
              }`}
            >
              {/* Quote icon */}
              <div className={`mb-6 ${testimonial.isHighlighted ? 'text-blue-200' : 'text-blue-500'}`}>
                <Quote size={32} />
              </div>
              
              {/* Testimonial text */}
              <p className={`text-base leading-relaxed mb-8 ${
                testimonial.isHighlighted ? 'text-blue-50' : 'text-slate-600'
              }`}>
                {testimonial.text}
              </p>
              
              {/* Avatar */}
              <div className="flex items-center justify-center">
                <img
                  src={testimonial.avatar}
                  alt="Customer testimonial"
                  className="w-16 h-16 rounded-full object-cover border-4 border-white shadow-md"
                />
              </div>
            </div>
          ))}
        </div>

        {/* Navigation dots */}
        <div className="flex space-x-3">
          <div className="w-3 h-3 rounded-full bg-blue-500"></div>
          <div className="w-3 h-3 rounded-full bg-blue-200"></div>
          <div className="w-3 h-3 rounded-full bg-blue-200"></div>
        </div>
      </div>
    </div>
      </section>
      
    </div>
  )
}
