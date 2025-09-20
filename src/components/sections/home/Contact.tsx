'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Mail,
  Phone,
  MessageSquare,
  Clock,
  Send,
  Users,
  Headphones,
  Building2,
  Zap,
  Shield,
} from 'lucide-react';

export default function Contact() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    formNeeds: '',
    message: '',
  });

  // ACTION_PLACEHOLDER_START
  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('FormFlow contact submitted:', formData);
    // Process form submission
  };

  const handleStartBuilding = () => {
    router.push('/');
  };

  const handleLiveChat = () => {
    // Open chat widget or modal
    console.log('Opening FormFlow live chat');
  };
  // ACTION_PLACEHOLDER_END

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const contactMethods = [
    {
      icon: Mail,
      title: 'Email Support',
      description: 'Get help with form building',
      contact: 'support@formflow.com',
      response: 'Response within 2 hours',
    },
    {
      icon: MessageSquare,
      title: 'Live Chat',
      description: 'Instant form builder assistance',
      contact: 'Available 9 AM - 6 PM EST',
      response: 'Immediate response',
    },
    {
      icon: Phone,
      title: 'Enterprise Sales',
      description: 'Custom form solutions',
      contact: '+1 (555) FORMFLOW',
      response: 'Schedule a demo call',
    },
  ];

  const supportStats = [
    {
      icon: Users,
      stat: '25,000+',
      label: 'Happy Form Builders',
      description: 'Businesses trust FormFlow',
    },
    {
      icon: Zap,
      stat: '< 2 hrs',
      label: 'Average Response Time',
      description: 'Lightning-fast support',
    },
    {
      icon: Shield,
      stat: '99.9%',
      label: 'Uptime Guarantee',
      description: 'Your forms always work',
    },
  ];

  return (
    <section className="py-24 bg-gradient-to-br from-primary/5 via-background to-accent/5">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge
            variant="outline"
            className="mb-4 px-4 py-2 bg-primary/10 text-primary border-primary/20"
          >
            <MessageSquare className="size-3 mr-2" />
            Contact FormFlow
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Need Help Building
            <span className="block bg-gradient-to-r from-primary via-accent to-primary/80 bg-clip-text text-transparent">
              Amazing Forms?
            </span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Our form building experts are here to help you create, customize, and optimize your
            forms. Get personalized support for your FormFlow journey.
          </p>
        </div>

        {/* Support Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16 max-w-4xl mx-auto">
          {supportStats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <Card
                key={index}
                className="text-center border-border/50 bg-card/50 backdrop-blur-sm"
              >
                <CardContent className="p-6">
                  <div className="size-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <Icon className="size-6 text-primary" />
                  </div>
                  <div className="text-2xl font-bold text-primary mb-1">{stat.stat}</div>
                  <div className="font-semibold mb-2">{stat.label}</div>
                  <p className="text-sm text-muted-foreground">{stat.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-7xl mx-auto">
          {/* Contact Form */}
          <Card className="border-border/50 bg-card/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-2xl flex items-center gap-2">
                <Send className="size-6 text-primary" />
                Start Your Form Project
              </CardTitle>
              <CardDescription>
                Tell us about your form needs and we'll help you build the perfect solution with
                FormFlow.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleFormSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors"
                      placeholder="Sarah Johnson"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium mb-2">
                      Business Email *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors"
                      placeholder="sarah@company.com"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="company" className="block text-sm font-medium mb-2">
                    Company Name
                  </label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors"
                    placeholder="Your Business Name"
                  />
                </div>

                <div>
                  <label htmlFor="formNeeds" className="block text-sm font-medium mb-2">
                    What type of forms do you need? *
                  </label>
                  <select
                    id="formNeeds"
                    name="formNeeds"
                    value={formData.formNeeds}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors"
                  >
                    <option value="">Select form type...</option>
                    <option value="contact">Contact & Lead Generation Forms</option>
                    <option value="survey">Customer Surveys & Feedback</option>
                    <option value="registration">Event Registration Forms</option>
                    <option value="payment">Payment & Order Forms</option>
                    <option value="application">Job Applications & Submissions</option>
                    <option value="custom">Custom Form Solutions</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium mb-2">
                    Tell us about your form requirements *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-4 py-3 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors resize-none"
                    placeholder="Describe your form needs, expected volume, integrations required, or any specific features you're looking for..."
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full text-base py-6 group bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90"
                >
                  Get FormFlow Consultation
                  <Send className="ml-2 size-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <div className="space-y-8">
            {/* Quick Contact Methods */}
            <div className="space-y-4">
              <h3 className="text-xl font-semibold flex items-center gap-2">
                <Headphones className="size-5 text-primary" />
                FormFlow Support Channels
              </h3>
              <div className="grid gap-4">
                {contactMethods.map((method, index) => {
                  const Icon = method.icon;
                  return (
                    <Card
                      key={index}
                      className="border-border/50 hover:border-primary/30 transition-all cursor-pointer group bg-card/50 backdrop-blur-sm hover:bg-card/80"
                    >
                      <CardContent className="p-6">
                        <div className="flex items-start gap-4">
                          <div className="size-12 rounded-lg bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center group-hover:from-primary/20 group-hover:to-accent/20 transition-colors">
                            <Icon className="size-6 text-primary" />
                          </div>
                          <div className="flex-1">
                            <h4 className="font-semibold mb-1">{method.title}</h4>
                            <p className="text-sm text-muted-foreground mb-2">
                              {method.description}
                            </p>
                            <p className="font-medium text-primary mb-1">{method.contact}</p>
                            <p className="text-xs text-accent">{method.response}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </div>

            {/* FormFlow Headquarters */}
            <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold flex items-center gap-2 mb-4">
                  <Building2 className="size-5 text-primary" />
                  FormFlow Headquarters
                </h3>
                <div className="space-y-3">
                  <div className="p-4 border border-border/30 rounded-lg bg-gradient-to-r from-primary/5 to-accent/5">
                    <div className="flex items-start justify-between">
                      <div>
                        <h4 className="font-semibold">San Francisco</h4>
                        <p className="text-sm text-muted-foreground mt-1">
                          123 Form Builder Lane, Suite 400
                        </p>
                        <p className="text-sm text-muted-foreground">San Francisco, CA 94105</p>
                      </div>
                      <Badge variant="secondary" className="text-xs bg-primary/10 text-primary">
                        PST (UTC-8)
                      </Badge>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Support Hours */}
            <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold flex items-center gap-2 mb-4">
                  <Clock className="size-5 text-primary" />
                  FormFlow Support Hours
                </h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Monday - Friday</span>
                    <span>9:00 AM - 6:00 PM PST</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Saturday</span>
                    <span>10:00 AM - 2:00 PM PST</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Sunday</span>
                    <span className="text-muted-foreground">Email support only</span>
                  </div>
                </div>
                <div className="mt-4 p-4 bg-gradient-to-r from-primary/10 to-accent/10 rounded-lg border border-primary/20">
                  <p className="text-sm text-primary font-medium flex items-center gap-2 mb-2">
                    <Users className="size-4" />
                    Priority Support for Pro & Enterprise
                  </p>
                  <Button
                    onClick={handleStartBuilding}
                    variant="outline"
                    size="sm"
                    className="w-full border-primary/30 text-primary hover:bg-primary/10"
                  >
                    Start Building Forms Now
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
