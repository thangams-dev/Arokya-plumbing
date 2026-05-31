import React, { useState } from 'react';
import { Phone, Star, CheckCircle, Award, Users, Wrench, Clock } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '../components/ui/carousel';
import { Link } from 'react-router-dom';

const Home = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: '',
    message: ''
  });

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const mailtoLink = `mailto:sathiss353@gmail.com?subject=Service Inquiry from ${formData.name}&body=Name: ${formData.name}%0D%0APhone: ${formData.phone}%0D%0AService: ${formData.service}%0D%0AMessage: ${formData.message}`;
    window.location.href = mailtoLink;
  };

  const services = [
    {
      icon: Wrench,
      title: 'Plumbing Installation',
      description: 'Complete plumbing installation for new buildings, residential and commercial properties.'
    },
    {
      icon: CheckCircle,
      title: 'Pipe Leak Repair',
      description: 'Quick and efficient pipe leak detection and repair services available 24/7.'
    },
    {
      icon: Award,
      title: 'Bathroom Plumbing',
      description: 'Expert bathroom fixture installation, repair, and renovation services.'
    },
    {
      icon: Users,
      title: 'Building Plumbing',
      description: 'School, college, hospital, IT parks and all building plumbing works.'
    }
  ];

  const testimonials = [
    {
      name: 'Soundararajan Perumal',
      rating: 5,
      text: 'Well done service! The services was solved on the same day. Good responses for the customers. Satisfied and Happy with the work.'
    },
    {
      name: 'SATHYADEV UNNIKRISHNAN',
      rating: 5,
      text: 'Our water leakage issue was fixed perfectly today. Satish was skilled and patient. Overall, a smooth and stress-free experience.'
    },
    {
      name: 'Sj Deepak',
      rating: 5,
      text: 'Just called through google and the response is immediate. Person had clearly explained about the cost and service. Team has done really good job.'
    },
    {
      name: 'Preethi Magdelene',
      rating: 5,
      text: 'Contacted Arokya plumbing by seeing google reviews and they did excellent work. No delay, no additional cost, no unwanted talk.'
    },
    {
      name: 'Chris Calvin',
      rating: 5,
      text: 'I highly commend this plumbing service for their excellence in customer support. Their team was consistently on time, and the budget-friendly approach was truly appreciated.'
    }
  ];

  const stats = [
    { number: '23+', label: 'Years Experience' },
    { number: '3000+', label: 'Projects Completed' },
    { number: '4.9', label: 'Google Rating' },
    { number: '24/7', label: 'Service Available' }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-50 via-sky-50 to-blue-100 py-20 overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-block bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-semibold mb-4">
                ⭐ 4.9 Rating on Google (150+ Reviews)
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-blue-900 mb-6">
                Professional Plumbing Services in Coimbatore
              </h1>
              <p className="text-lg text-gray-700 mb-8">
                23 years of trusted expertise. Available 24/7 for all your plumbing needs - from new installations to emergency repairs.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a href="tel:8678910130">
                  <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white w-full sm:w-auto">
                    <Phone className="mr-2 h-5 w-5" />
                    Call: 86789 10130
                  </Button>
                </a>
                <a href="tel:9003689400">
                  <Button size="lg" variant="outline" className="border-blue-600 text-blue-600 hover:bg-blue-50 w-full sm:w-auto">
                    <Phone className="mr-2 h-5 w-5" />
                    Alt: 90036 89400
                  </Button>
                </a>
              </div>
            </div>
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1676210134188-4c05dd172f89?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1NzZ8MHwxfHNlYXJjaHwxfHxwbHVtYmluZyUyMHByb2Zlc3Npb25hbHxlbnwwfHx8fDE3ODAxOTg3NzV8MA&ixlib=rb-4.1.0&q=85" 
                alt="Professional Plumbing" 
                className="rounded-lg shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Banner Section */}
      <section className="w-full bg-gradient-to-r from-blue-100 via-sky-50 to-blue-100 py-12 md:py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div className="order-2 md:order-1">
                <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-4">
                  Residential & Commercial Plumbing Experts
                </h2>
                <p className="text-lg text-gray-700 mb-6">
                  From small home repairs to large-scale commercial installations, Arokya Plumbing Contractors delivers professional, reliable service across Coimbatore.
                </p>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="h-5 w-5 text-blue-600 flex-shrink-0" />
                    <span className="text-gray-700">Licensed & Insured Professionals</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="h-5 w-5 text-blue-600 flex-shrink-0" />
                    <span className="text-gray-700">Transparent Pricing, No Hidden Costs</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="h-5 w-5 text-blue-600 flex-shrink-0" />
                    <span className="text-gray-700">24/7 Emergency Service Available</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="h-5 w-5 text-blue-600 flex-shrink-0" />
                    <span className="text-gray-700">1-Year Maintenance for New Buildings</span>
                  </div>
                </div>
              </div>
              <div className="flex justify-center order-1 md:order-2">
                <img 
                  src="https://customer-assets.emergentagent.com/job_sathish-plumbing/artifacts/i8havjpy_ChatGPT%20Image%20May%2031%2C%202026%2C%2012_40_08%20PM.png" 
                  alt="Arokya Plumbing Contractors - Residential and Commercial Plumbing" 
                  className="w-full max-w-md rounded-2xl shadow-2xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-blue-600 py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl font-bold text-white mb-2">{stat.number}</div>
                <div className="text-blue-100">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-gradient-to-b from-sky-50 to-blue-50">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-6">
              About Arokya Plumbing Contractor
            </h2>
            <p className="text-lg text-gray-700 mb-6">
              With over 23 years of experience in the plumbing industry, Arokya Plumbing Contractor has become Coimbatore's most trusted name for quality plumbing services. Led by SATHISH AMALRAJ, our team specializes in school, college, hospital, IT parks, and all building plumbing works.
            </p>
            <p className="text-lg text-gray-700">
              We've successfully completed 3000+ projects and provide 1-year maintenance for new buildings. Our commitment to excellence and customer satisfaction has earned us a 4.9-star rating on Google with over 150 satisfied customers.
            </p>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-gradient-to-b from-blue-50 to-sky-100">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-4">
              Our Services
            </h2>
            <p className="text-gray-700 max-w-2xl mx-auto">
              Comprehensive plumbing solutions for all your needs
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <Card key={index} className="hover:shadow-lg transition-shadow bg-white border-blue-100">
                  <CardContent className="p-6">
                    <div className="bg-blue-100 w-14 h-14 rounded-lg flex items-center justify-center mb-4">
                      <Icon className="h-7 w-7 text-blue-600" />
                    </div>
                    <h3 className="font-bold text-lg text-blue-900 mb-2">{service.title}</h3>
                    <p className="text-gray-600 text-sm">{service.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
          <div className="text-center mt-8">
            <Link to="/services">
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white">
                View All Services
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-gradient-to-b from-sky-100 to-blue-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-12 text-center">
            Why Choose Us?
          </h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="font-bold text-lg text-blue-900 mb-2">24/7 Availability</h3>
              <p className="text-gray-600">Emergency plumbing services available round the clock</p>
            </div>
            <div className="text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="font-bold text-lg text-blue-900 mb-2">Experienced Team</h3>
              <p className="text-gray-600">23 years of expertise in all types of plumbing work</p>
            </div>
            <div className="text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="font-bold text-lg text-blue-900 mb-2">Customer Satisfaction</h3>
              <p className="text-gray-600">4.9 star rating with 150+ happy customers</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-gradient-to-b from-blue-50 to-sky-100">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-4">
              What Our Customers Say
            </h2>
            <div className="flex items-center justify-center space-x-2 mb-4">
              <div className="flex">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} className="h-6 w-6 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <span className="text-2xl font-bold text-blue-900">4.9</span>
              <span className="text-gray-600">(150+ Reviews)</span>
            </div>
            <a 
              href="https://www.google.com/maps/place/AROKYA+PLUMBING+CONTRACTOR" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline"
            >
              View all Google Reviews →
            </a>
          </div>
          <div className="max-w-4xl mx-auto">
            <Carousel className="w-full">
              <CarouselContent>
                {testimonials.map((testimonial, index) => (
                  <CarouselItem key={index}>
                    <Card className="bg-white border-blue-100">
                      <CardContent className="p-8">
                        <div className="flex mb-4">
                          {[...Array(testimonial.rating)].map((_, i) => (
                            <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                          ))}
                        </div>
                        <p className="text-gray-700 mb-4 text-lg italic">"{testimonial.text}"</p>
                        <p className="font-bold text-blue-900">- {testimonial.name}</p>
                      </CardContent>
                    </Card>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious />
              <CarouselNext />
            </Carousel>
          </div>
        </div>
      </section>

      {/* Service Area Map */}
      <section className="py-20 bg-gradient-to-b from-sky-100 to-blue-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-4">
              Service Area
            </h2>
            <p className="text-gray-700">Proudly serving all over Coimbatore</p>
          </div>
          <div className="max-w-4xl mx-auto">
            <div className="rounded-lg overflow-hidden shadow-lg">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d125514.89283212698!2d76.89976684335936!3d11.016844700000001!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba8f6c72a2c9e67%3A0x8c27d38a64c5e1e2!2sCoimbatore%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1234567890" 
                width="100%" 
                height="450" 
                style={{ border: 0 }} 
                allowFullScreen="" 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Service Area - Coimbatore"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-blue-600">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Get In Touch
              </h2>
              <p className="text-blue-100">
                Need plumbing service? Contact us today for a free consultation
              </p>
            </div>
            <div className="grid md:grid-cols-2 gap-8">
              {/* Contact Form */}
              <Card className="bg-white">
                <CardContent className="p-6">
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
                      <Input 
                        type="text" 
                        name="name" 
                        value={formData.name}
                        onChange={handleInputChange}
                        required 
                        placeholder="Your name" 
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Phone</label>
                      <Input 
                        type="tel" 
                        name="phone" 
                        value={formData.phone}
                        onChange={handleInputChange}
                        required 
                        placeholder="Your phone number" 
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Service Required</label>
                      <Input 
                        type="text" 
                        name="service" 
                        value={formData.service}
                        onChange={handleInputChange}
                        placeholder="e.g., Pipe repair, Installation" 
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                      <Textarea 
                        name="message" 
                        value={formData.message}
                        onChange={handleInputChange}
                        rows="4" 
                        placeholder="Describe your plumbing issue..." 
                      />
                    </div>
                    <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                      Send Message
                    </Button>
                  </form>
                </CardContent>
              </Card>

              {/* Contact Info */}
              <div className="text-white space-y-6">
                <div>
                  <h3 className="font-bold text-xl mb-4">Contact Information</h3>
                  <div className="space-y-4">
                    <div className="flex items-start space-x-3">
                      <Phone className="h-6 w-6 mt-1 flex-shrink-0" />
                      <div>
                        <p className="font-semibold">Phone Numbers</p>
                        <a href="tel:8678910130" className="hover:underline">8678910130</a>
                        <br />
                        <a href="tel:9003689400" className="hover:underline">9003689400</a>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <Clock className="h-6 w-6 mt-1 flex-shrink-0" />
                      <div>
                        <p className="font-semibold">Service Hours</p>
                        <p className="text-blue-100">24/7 Available</p>
                        <p className="text-blue-200 text-sm">Emergency services anytime</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="bg-blue-700 p-6 rounded-lg">
                  <h4 className="font-bold text-lg mb-2">Owner</h4>
                  <p className="text-xl">SATHISH AMALRAJ</p>
                  <p className="text-blue-200 text-sm mt-2">23 Years of Professional Experience</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;