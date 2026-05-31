import React from 'react';
import { Award, CheckCircle, Users, Target, Heart, Shield, Clock, Star, Phone } from 'lucide-react';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';

const About = () => {
  const values = [
    {
      icon: Shield,
      title: 'Quality Assurance',
      description: 'We use only the best materials and follow industry best practices to ensure long-lasting results.'
    },
    {
      icon: Clock,
      title: 'Timely Service',
      description: 'Quick response times and efficient work completion. We value your time as much as you do.'
    },
    {
      icon: Heart,
      title: 'Customer First',
      description: 'Your satisfaction is our priority. We listen to your needs and deliver personalized solutions.'
    },
    {
      icon: Award,
      title: 'Professional Excellence',
      description: '23 years of experience backed by continuous learning and skill development.'
    }
  ];

  const milestones = [
    { year: '2001', event: 'Founded Arokya Plumbing Contractor' },
    { year: '2010', event: 'Completed 1000+ residential projects' },
    { year: '2015', event: 'Expanded to commercial & institutional projects' },
    { year: '2020', event: 'Achieved 4.9 Google rating milestone' },
    { year: '2024', event: '3000+ successful projects completed' }
  ];

  const services = [
    'Residential plumbing installations',
    'Commercial building plumbing',
    'School & college plumbing systems',
    'Hospital plumbing infrastructure',
    'IT park plumbing solutions',
    'Emergency repair services',
    'Maintenance contracts',
    'Renovation & upgrades'
  ];

  const achievements = [
    { icon: Users, number: '3000+', label: 'Satisfied Customers' },
    { icon: Award, number: '23', label: 'Years of Experience' },
    { icon: Star, number: '4.9', label: 'Google Rating' },
    { icon: CheckCircle, number: '100%', label: 'Quality Guarantee' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-sky-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 to-blue-800 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              About Arokya Plumbing Contractor
            </h1>
            <p className="text-xl text-blue-100">
              Building trust through quality service since 2001. Your partner for all plumbing needs in Coimbatore.
            </p>
          </div>
        </div>
      </section>

      {/* Owner Introduction */}
      <section className="py-20 bg-gradient-to-b from-blue-50 to-sky-50">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <img 
                  src="https://customer-assets.emergentagent.com/job_sathish-plumbing/artifacts/xjgy9d2v_ChatGPT%20Image%20May%2031%2C%202026%2C%2012_37_03%20PM.png"
                  alt="Arokya Plumbing" 
                  className="rounded-lg shadow-xl w-full max-w-md mx-auto"
                />
              </div>
              <div>
                <h2 className="text-3xl font-bold text-blue-900 mb-4">Meet Our Founder</h2>
                <h3 className="text-2xl text-blue-600 font-semibold mb-4">SATHISH AMALRAJ</h3>
                <p className="text-gray-700 mb-4">
                  With over 23 years of hands-on experience in the plumbing industry, Sathish Amalraj has built 
                  Arokya Plumbing Contractor from the ground up. His commitment to quality workmanship and customer 
                  satisfaction has made the company Coimbatore's most trusted plumbing service provider.
                </p>
                <p className="text-gray-700 mb-4">
                  Starting as a skilled plumber in 2001, Sathish has worked on thousands of projects ranging from 
                  small residential repairs to large-scale institutional installations. His expertise spans across 
                  schools, colleges, hospitals, IT parks, and all types of building plumbing works.
                </p>
                <p className="text-gray-700 mb-6">
                  "Our success is measured by our customers' satisfaction. Every project, big or small, receives 
                  the same level of dedication and professionalism." - Sathish Amalraj
                </p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <a href="tel:8678910130">
                    <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                      <Phone className="mr-2 h-4 w-4" />
                      Contact: 86789 10130
                    </Button>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="py-20 bg-blue-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-12 text-center">
            Our Achievements
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto">
            {achievements.map((achievement, index) => {
              const Icon = achievement.icon;
              return (
                <div key={index} className="text-center">
                  <div className="bg-blue-600 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon className="h-10 w-10 text-white" />
                  </div>
                  <div className="text-3xl font-bold text-blue-900 mb-2">{achievement.number}</div>
                  <div className="text-gray-700">{achievement.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 bg-gradient-to-b from-sky-100 to-blue-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-8 text-center">
              Our Story
            </h2>
            <div className="space-y-6 text-gray-700">
              <p className="text-lg">
                Arokya Plumbing Contractor was established in 2001 with a simple mission: to provide reliable, 
                high-quality plumbing services to the people of Coimbatore. What started as a one-person operation 
                has grown into a trusted team serving thousands of satisfied customers.
              </p>
              <p className="text-lg">
                Over the past 23 years, we have specialized in comprehensive plumbing solutions for schools, 
                colleges, hospitals, IT parks, and all types of building plumbing works. Our reputation is built 
                on delivering exceptional service, maintaining transparency in pricing, and standing behind our work.
              </p>
              <p className="text-lg">
                Today, we're proud to be rated 4.9 stars on Google with over 150 reviews, having completed more 
                than 3000 projects. We continue to serve our community with the same dedication and work ethic 
                that started it all.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-blue-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-12 text-center">
            Our Journey
          </h2>
          <div className="max-w-3xl mx-auto">
            <div className="space-y-8">
              {milestones.map((milestone, index) => (
                <div key={index} className="flex items-start space-x-4">
                  <div className="bg-blue-600 text-white font-bold px-4 py-2 rounded-lg flex-shrink-0">
                    {milestone.year}
                  </div>
                  <div className="flex-1">
                    <Card className="bg-white border-blue-100">
                      <CardContent className="p-4">
                        <p className="text-gray-700">{milestone.event}</p>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-20 bg-gradient-to-b from-sky-100 to-blue-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-12 text-center">
            Our Core Values
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <Card key={index} className="hover:shadow-xl transition-shadow border-blue-100">
                  <CardContent className="p-6 text-center">
                    <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Icon className="h-8 w-8 text-blue-600" />
                    </div>
                    <h3 className="font-bold text-lg text-blue-900 mb-3">{value.title}</h3>
                    <p className="text-gray-600 text-sm">{value.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-20 bg-blue-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-8 text-center">
              What We Do
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              {services.map((service, index) => (
                <div key={index} className="flex items-center space-x-3 bg-white p-4 rounded-lg shadow-sm">
                  <CheckCircle className="h-6 w-6 text-blue-600 flex-shrink-0" />
                  <span className="text-gray-700">{service}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-gradient-to-b from-sky-100 to-blue-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-8 text-center">
              Why Coimbatore Trusts Us
            </h2>
            <div className="space-y-6">
              <Card className="border-blue-100">
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <div className="bg-blue-100 p-3 rounded-lg flex-shrink-0">
                      <Target className="h-6 w-6 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="font-bold text-lg text-blue-900 mb-2">24/7 Availability</h3>
                      <p className="text-gray-700">
                        Plumbing emergencies don't wait for business hours. We're available round the clock to 
                        handle your urgent plumbing needs, ensuring you're never left stranded.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-blue-100">
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <div className="bg-blue-100 p-3 rounded-lg flex-shrink-0">
                      <Shield className="h-6 w-6 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="font-bold text-lg text-blue-900 mb-2">1 Year Maintenance Guarantee</h3>
                      <p className="text-gray-700">
                        For all new building plumbing installations, we provide 1 year of maintenance, giving you 
                        complete peace of mind and ensuring everything works perfectly.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-blue-100">
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <div className="bg-blue-100 p-3 rounded-lg flex-shrink-0">
                      <Users className="h-6 w-6 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="font-bold text-lg text-blue-900 mb-2">Transparent Pricing</h3>
                      <p className="text-gray-700">
                        No hidden costs, no surprises. We provide clear cost explanations upfront so you know 
                        exactly what you're paying for. Our competitive rates offer great value for quality work.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Service Area */}
      <section className="py-20 bg-blue-50">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-6">
              Serving All of Coimbatore
            </h2>
            <p className="text-lg text-gray-700 mb-8">
              From Podanur to every corner of Coimbatore, we bring professional plumbing services to your doorstep. 
              No project is too big or too small for our experienced team.
            </p>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <p className="text-gray-700 mb-4">
                <strong className="text-blue-900">Service Location:</strong> All over Coimbatore
              </p>
              <p className="text-gray-700">
                <strong className="text-blue-900">Office Location:</strong> Podanur, Coimbatore, Tamil Nadu
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-blue-600">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center text-white">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Experience Professional Service?
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              Join thousands of satisfied customers who trust Arokya Plumbing Contractor for their plumbing needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="tel:8678910130">
                <Button size="lg" className="bg-white text-blue-600 hover:bg-blue-50 w-full sm:w-auto">
                  <Phone className="mr-2 h-5 w-5" />
                  Call: 86789 10130
                </Button>
              </a>
              <a href="tel:9003689400">
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-blue-700 w-full sm:w-auto">
                  <Phone className="mr-2 h-5 w-5" />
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

export default About;
