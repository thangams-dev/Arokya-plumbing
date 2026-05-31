import React from 'react';
import { CheckCircle, Wrench, Droplet, Building, Home as HomeIcon, Zap, Shield, Clock } from 'lucide-react';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';

const Services = () => {
  const mainServices = [
    {
      icon: Building,
      title: 'New Building Plumbing Services',
      description: 'Complete plumbing installation for new constructions including schools, colleges, hospitals, IT parks, and residential buildings.',
      features: [
        'Water supply system installation',
        'Drainage system setup',
        'Fixture installation',
        '1 year maintenance included'
      ]
    },
    {
      icon: Droplet,
      title: 'Pipe Leak Detection & Repair',
      description: 'Expert leak detection and repair services to prevent water damage and reduce water wastage.',
      features: [
        'Advanced leak detection',
        'Quick repair services',
        'Underground pipe repairs',
        'Emergency 24/7 service'
      ]
    },
    {
      icon: HomeIcon,
      title: 'Bathroom Plumbing',
      description: 'Professional bathroom plumbing services including fixture installation, repairs, and renovations.',
      features: [
        'Toilet installation & repair',
        'Shower and bathtub setup',
        'Basin and sink installation',
        'Bathroom renovation'
      ]
    },
    {
      icon: Wrench,
      title: 'Plumbing Installation',
      description: 'Complete plumbing installation services for residential and commercial properties.',
      features: [
        'Kitchen plumbing',
        'Water heater installation',
        'Washing machine connections',
        'RO system installation'
      ]
    },
    {
      icon: Zap,
      title: 'Emergency Plumbing',
      description: 'Round-the-clock emergency plumbing services for urgent repairs and breakdowns.',
      features: [
        '24/7 availability',
        'Rapid response time',
        'Burst pipe repairs',
        'Clogged drain clearing'
      ]
    },
    {
      icon: Shield,
      title: 'Maintenance Services',
      description: 'Regular maintenance and inspection services to prevent plumbing issues.',
      features: [
        'Preventive maintenance',
        'Annual inspections',
        'Tank cleaning',
        'System upgrades'
      ]
    }
  ];

  const additionalServices = [
    'Water tank installation and repair',
    'Sump pump installation',
    'Sewage system repairs',
    'Corporation water connection',
    'Rainwater harvesting setup',
    'Overhead tank maintenance',
    'Pipeline replacement',
    'Water pressure management'
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-sky-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 to-blue-800 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Our Plumbing Services
            </h1>
            <p className="text-xl text-blue-100 mb-8">
              Comprehensive plumbing solutions for residential, commercial, and industrial needs. Available 24/7 across Coimbatore.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="tel:8678910130">
                <Button size="lg" className="bg-white text-blue-600 hover:bg-blue-50 w-full sm:w-auto">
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

      {/* Main Services */}
      <section className="py-20 bg-gradient-to-b from-blue-50 to-sky-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-4">
              Professional Plumbing Services
            </h2>
            <p className="text-gray-700 max-w-2xl mx-auto">
              Expert solutions backed by 23 years of experience and 3000+ successful projects
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {mainServices.map((service, index) => {
              const Icon = service.icon;
              return (
                <Card key={index} className="hover:shadow-xl transition-shadow border-blue-100">
                  <CardContent className="p-6">
                    <div className="bg-blue-100 w-16 h-16 rounded-lg flex items-center justify-center mb-4">
                      <Icon className="h-8 w-8 text-blue-600" />
                    </div>
                    <h3 className="font-bold text-xl text-blue-900 mb-3">{service.title}</h3>
                    <p className="text-gray-600 mb-4">{service.description}</p>
                    <ul className="space-y-2">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start space-x-2 text-sm">
                          <CheckCircle className="h-4 w-4 text-blue-600 mt-0.5 flex-shrink-0" />
                          <span className="text-gray-700">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Additional Services */}
      <section className="py-20 bg-gradient-to-b from-sky-50 to-blue-100">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-blue-900 mb-8 text-center">
              Additional Services
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              {additionalServices.map((service, index) => (
                <div key={index} className="flex items-center space-x-3 bg-white p-4 rounded-lg shadow-sm">
                  <CheckCircle className="h-5 w-5 text-blue-600 flex-shrink-0" />
                  <span className="text-gray-700">{service}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Our Services */}
      <section className="py-20 bg-gradient-to-b from-blue-100 to-sky-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-blue-900 mb-12 text-center">
            Why Choose Our Services?
          </h2>
          <div className="grid md:grid-cols-4 gap-8 max-w-5xl mx-auto">
            <div className="text-center">
              <div className="bg-blue-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="h-10 w-10 text-blue-600" />
              </div>
              <h3 className="font-bold text-lg text-blue-900 mb-2">Quick Response</h3>
              <p className="text-gray-600 text-sm">Immediate response to all service calls</p>
            </div>
            <div className="text-center">
              <div className="bg-blue-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="h-10 w-10 text-blue-600" />
              </div>
              <h3 className="font-bold text-lg text-blue-900 mb-2">Quality Work</h3>
              <p className="text-gray-600 text-sm">Neat, clean and professional finishing</p>
            </div>
            <div className="text-center">
              <div className="bg-blue-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Wrench className="h-10 w-10 text-blue-600" />
              </div>
              <h3 className="font-bold text-lg text-blue-900 mb-2">Expert Team</h3>
              <p className="text-gray-600 text-sm">Skilled and trained professionals</p>
            </div>
            <div className="text-center">
              <div className="bg-blue-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="h-10 w-10 text-blue-600" />
              </div>
              <h3 className="font-bold text-lg text-blue-900 mb-2">Fair Pricing</h3>
              <p className="text-gray-600 text-sm">Transparent and affordable rates</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-blue-600">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center text-white">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Need Plumbing Service Right Now?
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              Our team is ready to help you 24/7. Call us now for immediate assistance.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="tel:8678910130">
                <Button size="lg" className="bg-white text-blue-600 hover:bg-blue-50 w-full sm:w-auto">
                  Call: 86789 10130
                </Button>
              </a>
              <a href="tel:9003689400">
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-blue-700 w-full sm:w-auto">
                  Alt: 90036 89400
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;