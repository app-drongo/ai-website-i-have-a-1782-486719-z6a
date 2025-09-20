'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Target,
  Users,
  Award,
  Globe,
  ArrowRight,
  Quote,
  Star,
  TrendingUp,
  Heart,
  Lightbulb,
  Zap,
  Shield,
  BarChart3,
} from 'lucide-react';

export default function About() {
  const handleReadStory = () => {
    console.log('Navigate to full story');
  };

  const handleViewTeam = () => {
    console.log('Navigate to team page');
  };

  const values = [
    {
      icon: Target,
      title: 'Form Building Simplified',
      description:
        "We're democratizing form creation, making powerful data collection tools accessible to every business, regardless of technical expertise.",
    },
    {
      icon: Zap,
      title: 'AI-Powered Innovation',
      description:
        'We leverage cutting-edge AI technology to provide smart form analytics and automated insights that drive better business decisions.',
    },
    {
      icon: Heart,
      title: 'Customer Success First',
      description:
        'Every feature we build is designed with our users in mind. Your form building success is our ultimate measure of achievement.',
    },
    {
      icon: Shield,
      title: 'Enterprise-Grade Security',
      description:
        'From startups to Fortune 500 companies, we provide bank-level security and compliance for all your form data and submissions.',
    },
  ];

  const stats = [
    { value: '2021', label: 'Founded', icon: Award },
    { value: '25K+', label: 'Active Users', icon: Users },
    { value: '10M+', label: 'Form Responses', icon: BarChart3 },
    { value: '99.9%', label: 'Uptime', icon: TrendingUp },
  ];

  const team = [
    {
      name: 'Alex Rivera',
      role: 'CEO & Co-Founder',
      image: 'AR',
      bio: 'Former Product Lead at SurveyMonkey. 12+ years in form technology and user experience.',
    },
    {
      name: 'Jordan Kim',
      role: 'CTO & Co-Founder',
      image: 'JK',
      bio: 'Ex-Typeform engineer. Expert in real-time data processing and form analytics.',
    },
    {
      name: 'Sam Chen',
      role: 'Head of Product',
      image: 'SC',
      bio: 'Former Google Forms PM. Passionate about intuitive form building experiences.',
    },
    {
      name: 'Taylor Brooks',
      role: 'VP of Engineering',
      image: 'TB',
      bio: 'Former Salesforce architect. Specializes in scalable form infrastructure and integrations.',
    },
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="outline" className="mb-4 px-4 py-2">
            About FormFlow
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Revolutionizing Form Building
            <span className="block bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              One Form at a Time
            </span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            We're a dedicated team of form enthusiasts, data scientists, and UX experts on a mission
            to make form creation powerful, intuitive, and accessible for businesses of all sizes.
          </p>
        </div>

        {/* Story Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          <div className="space-y-6">
            <h3 className="text-2xl font-bold">Our FormFlow Story</h3>
            <div className="space-y-4 text-muted-foreground">
              <p>
                Founded in 2021 by frustrated business owners, we experienced firsthand the pain of
                complex form builders that required technical expertise just to collect simple
                customer feedback.
              </p>
              <p>
                After struggling with clunky interfaces, limited customization, and poor analytics,
                we knew small businesses deserved better. So we built FormFlow - the form builder
                that actually understands your business needs.
              </p>
              <p>
                Today, we're proud to power over 50,000 forms for 25,000+ businesses worldwide,
                processing 10 million+ responses with our AI-powered analytics and drag-and-drop
                simplicity.
              </p>
            </div>
            <Button onClick={handleReadStory} className="group">
              Read Our Complete Journey
              <ArrowRight className="ml-2 size-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </div>

          <div className="relative">
            <Card className="border-border/50 overflow-hidden">
              <CardContent className="p-0">
                <div className="aspect-video bg-gradient-to-br from-primary/20 via-background to-accent/20 flex items-center justify-center">
                  <div className="text-center space-y-4">
                    <div className="size-16 mx-auto rounded-full bg-primary/20 flex items-center justify-center">
                      <Quote className="size-8 text-primary" />
                    </div>
                    <blockquote className="text-lg font-medium max-w-sm">
                      "Every business deserves beautiful, powerful forms without the complexity."
                    </blockquote>
                    <cite className="text-sm text-muted-foreground">- Alex Rivera, CEO</cite>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <Card
                key={index}
                className="text-center border-border/50 hover:border-primary/20 transition-colors"
              >
                <CardContent className="p-6">
                  <div className="size-12 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                    <Icon className="size-6 text-primary" />
                  </div>
                  <div className="text-3xl font-bold mb-2">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Values */}
        <div className="mb-20">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h3 className="text-3xl font-bold mb-4">What Drives FormFlow</h3>
            <p className="text-muted-foreground">
              The core principles that shape every form template, feature, and integration we
              create.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <Card
                  key={index}
                  className="border-border/50 hover:border-primary/20 transition-all duration-300 group"
                >
                  <CardContent className="p-8">
                    <div className="flex items-start gap-4">
                      <div className="size-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                        <Icon className="size-6 text-primary" />
                      </div>
                      <div className="flex-1">
                        <h4 className="text-xl font-semibold mb-3">{value.title}</h4>
                        <p className="text-muted-foreground leading-relaxed">{value.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Team */}
        <div className="text-center">
          <div className="max-w-2xl mx-auto mb-12">
            <h3 className="text-3xl font-bold mb-4">The FormFlow Team</h3>
            <p className="text-muted-foreground">
              Form building experts and data enthusiasts working together to revolutionize how
              businesses collect and analyze information.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            {team.map((member, index) => (
              <Card
                key={index}
                className="border-border/50 hover:border-primary/20 transition-all duration-300 group"
              >
                <CardContent className="p-6 text-center">
                  <div className="size-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center text-primary-foreground font-bold text-xl">
                    {member.image}
                  </div>
                  <h4 className="font-semibold mb-1">{member.name}</h4>
                  <p className="text-sm text-primary mb-3">{member.role}</p>
                  <p className="text-sm text-muted-foreground leading-relaxed">{member.bio}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="flex justify-center">
            <Button onClick={handleViewTeam} variant="outline" className="group">
              Meet Our Full Team
              <ArrowRight className="ml-2 size-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </div>
        </div>

        {/* Customer Testimonial */}
        <div className="mt-20">
          <Card className="border-primary/20 bg-gradient-to-br from-primary/5 to-accent/5">
            <CardContent className="p-8 lg:p-12 text-center">
              <div className="flex justify-center mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="size-5 text-primary fill-current" />
                ))}
              </div>
              <blockquote className="text-xl lg:text-2xl font-medium mb-6 max-w-3xl mx-auto">
                "FormFlow transformed our customer feedback process completely. The drag-and-drop
                builder is incredibly intuitive, and the real-time analytics help us make
                data-driven decisions faster than ever."
              </blockquote>
              <div className="flex items-center justify-center gap-4">
                <div className="size-12 rounded-full bg-gradient-to-br from-secondary to-accent flex items-center justify-center text-secondary-foreground font-bold">
                  MJ
                </div>
                <div className="text-left">
                  <div className="font-semibold">Maria Johnson</div>
                  <div className="text-sm text-muted-foreground">Operations Director, GrowthCo</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
