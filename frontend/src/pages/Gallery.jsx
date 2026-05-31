import React from 'react';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Phone } from 'lucide-react';

const Gallery = () => {
  const projects = [
    {
      image: 'https://images.unsplash.com/photo-1646009445351-b8192e095f3a?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzZ8MHwxfHNlYXJjaHwzfHxwbHVtYmluZyUyMHdvcmt8ZW58MHx8fHwxNzgwMTk4NzUwfDA&ixlib=rb-4.1.0&q=85',
      title: 'Residential Plumbing Installation',
      description: 'Complete plumbing system for new residential building'
    },
    {
      image: 'https://images.pexels.com/photos/29274530/pexels-photo-29274530.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
      title: 'Commercial Building Project',
      description: 'Large-scale commercial plumbing installation'
    },
    {
      image: 'https://images.pexels.com/photos/14598653/pexels-photo-14598653.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
      title: 'Bathroom Renovation',
      description: 'Modern bathroom fixture installation and renovation'
    },
    {
      image: 'https://images.unsplash.com/photo-1676210133055-eab6ef033ce3?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2OTF8MHwxfHNlYXJjaHwzfHxwbHVtYmVyJTIwaW5zdGFsbGF0aW9ufGVufDB8fHx8MTc4MDE5ODc1NXww&ixlib=rb-4.1.0&q=85',
      title: 'Pipe Installation Work',
      description: 'Professional pipe fitting and installation service'
    },
    {
      image: 'https://images.unsplash.com/photo-1676210134188-4c05dd172f89?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2OTF8MHwxfHNlYXJjaHwxfHxwbHVtYmVyJTIwaW5zdGFsbGF0aW9ufGVufDB8fHx8MTc4MDE5ODc1NXww&ixlib=rb-4.1.0&q=85',
      title: 'Water Supply System',
      description: 'Water supply line installation and maintenance'
    },
    {
      image: 'https://images.pexels.com/photos/6419128/pexels-photo-6419128.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
      title: 'Building Plumbing Work',
      description: 'Complete plumbing work for educational institution'
    }
  ];

  const projectStats = [
    { number: '3000+', label: 'Projects Completed' },
    { number: '500+', label: 'Residential Projects' },
    { number: '200+', label: 'Commercial Projects' },
    { number: '100+', label: 'Institutional Projects' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-sky-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 to-blue-800 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Our Work Gallery
            </h1>
            <p className="text-xl text-blue-100">
              Explore our portfolio of successfully completed plumbing projects across Coimbatore
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-blue-50 py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {projectStats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-blue-600 mb-2">{stat.number}</div>
                <div className="text-gray-700 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-20 bg-gradient-to-b from-blue-50 to-sky-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-4">
              Recent Projects
            </h2>
            <p className="text-gray-700 max-w-2xl mx-auto">
              A showcase of our professional plumbing work for residential, commercial, and institutional clients
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <Card key={index} className="overflow-hidden hover:shadow-xl transition-shadow border-blue-100">
                <div className="aspect-video overflow-hidden">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <CardContent className="p-6">
                  <h3 className="font-bold text-lg text-blue-900 mb-2">{project.title}</h3>
                  <p className="text-gray-600 text-sm">{project.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Client Types */}
      <section className="py-20 bg-gradient-to-b from-sky-50 to-blue-100">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-blue-900 mb-8 text-center">
              Project Types We Handle
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              <Card className="bg-white border-blue-100">
                <CardContent className="p-6">
                  <h3 className="font-bold text-xl text-blue-900 mb-4">Residential</h3>
                  <ul className="space-y-2 text-gray-700">
                    <li>• Independent houses</li>
                    <li>• Apartments and flats</li>
                    <li>• Villas and bungalows</li>
                    <li>• Residential complexes</li>
                  </ul>
                </CardContent>
              </Card>
              <Card className="bg-white border-blue-100">
                <CardContent className="p-6">
                  <h3 className="font-bold text-xl text-blue-900 mb-4">Commercial</h3>
                  <ul className="space-y-2 text-gray-700">
                    <li>• Office buildings</li>
                    <li>• IT parks and tech centers</li>
                    <li>• Shopping complexes</li>
                    <li>• Restaurants and hotels</li>
                  </ul>
                </CardContent>
              </Card>
              <Card className="bg-white border-blue-100">
                <CardContent className="p-6">
                  <h3 className="font-bold text-xl text-blue-900 mb-4">Institutional</h3>
                  <ul className="space-y-2 text-gray-700">
                    <li>• Schools and colleges</li>
                    <li>• Hospitals and clinics</li>
                    <li>• Government buildings</li>
                    <li>• Educational institutions</li>
                  </ul>
                </CardContent>
              </Card>
              <Card className="bg-white border-blue-100">
                <CardContent className="p-6">
                  <h3 className="font-bold text-xl text-blue-900 mb-4">Industrial</h3>
                  <ul className="space-y-2 text-gray-700">
                    <li>• Manufacturing units</li>
                    <li>• Warehouses</li>
                    <li>• Factories</li>
                    <li>• Industrial estates</li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-blue-600">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center text-white">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Start Your Project?
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              Let us bring the same quality and professionalism to your plumbing project. Contact us today!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="tel:8678910130">
                <Button size="lg" className="bg-white text-blue-600 hover:bg-blue-50 w-full sm:w-auto">
                  <Phone className="mr-2 h-5 w-5" />
                  Call: 86789 10130
                </Button>
              </a>
              <a href="https://wa.me/918678910130" target="_blank" rel="noopener noreferrer">
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-blue-700 w-full sm:w-auto">
                  WhatsApp Us
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Gallery;