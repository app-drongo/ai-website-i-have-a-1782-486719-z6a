'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Zap,
  Palette,
  BarChart3,
  Shield,
  Smartphone,
  Code2,
  Users,
  CheckCircle,
  Globe,
} from 'lucide-react';

export default function Features() {
  const features = [
    {
      icon: Zap,
      title: 'Drag & Drop Builder',
      description:
        'Create stunning forms in minutes with our intuitive visual editor. No coding required.',
      badge: 'Core Feature',
    },
    {
      icon: Palette,
      title: 'Custom Themes',
      description:
        'Match your brand perfectly with unlimited customization options and pre-built templates.',
      badge: 'Design',
    },
    {
      icon: BarChart3,
      title: 'Real-time Analytics',
      description:
        'Track form performance, conversion rates, and user behavior with detailed insights.',
      badge: 'Analytics',
    },
    {
      icon: Shield,
      title: 'Enterprise Security',
      description:
        'GDPR compliant with SSL encryption, data protection, and secure form submissions.',
      badge: 'Security',
    },
    {
      icon: Smartphone,
      title: 'Mobile Optimized',
      description:
        'Forms that look perfect on any device with responsive design and touch-friendly controls.',
      badge: 'Responsive',
    },
    {
      icon: Code2,
      title: 'Advanced Logic',
      description: 'Conditional fields, skip logic, and dynamic content based on user responses.',
      badge: 'Smart Forms',
    },
    {
      icon: Users,
      title: 'Team Collaboration',
      description:
        'Work together with your team, share forms, and manage permissions effortlessly.',
      badge: 'Collaboration',
    },
    {
      icon: CheckCircle,
      title: 'Payment Integration',
      description:
        'Accept payments directly through forms with Stripe, PayPal, and more integrations.',
      badge: 'Payments',
    },
    {
      icon: Globe,
      title: 'Multi-language Support',
      description: 'Create forms in 50+ languages and reach a global audience with ease.',
      badge: 'Global',
    },
  ];

  const handleStartBuilding = () => {
    window.location.href = '/signup';
  };

  const handleViewDemo = () => {
    window.location.href = '/demo';
  };

  return (
    <section className="py-24 bg-gradient-to-b from-background via-muted/10 to-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-4xl mx-auto mb-16">
          <Badge
            variant="outline"
            className="mb-6 px-6 py-2 text-sm bg-primary/5 border-primary/20"
          >
            Powerful Features
          </Badge>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-8 leading-tight">
            Everything You Need to Build
            <span className="block bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
              Professional Forms
            </span>
          </h2>
          <p className="text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto">
            FormFlow combines the simplicity of Google Forms with the power of Typeform, giving you
            the ultimate form building experience.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card
                key={index}
                className="group relative overflow-hidden border-border/40 hover:border-primary/30 transition-all duration-500 hover:shadow-xl hover:shadow-primary/10 bg-card/50 backdrop-blur-sm"
              >
                {/* Animated Background */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/8 via-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500" />
                <div className="absolute -inset-1 bg-gradient-to-r from-primary/20 to-accent/20 rounded-lg blur opacity-0 group-hover:opacity-30 transition-all duration-500" />

                <CardHeader className="relative pb-4">
                  <div className="flex items-start justify-between mb-4">
                    <div className="size-14 rounded-2xl bg-gradient-to-br from-primary/15 to-accent/15 flex items-center justify-center group-hover:from-primary/25 group-hover:to-accent/25 transition-all duration-300 group-hover:scale-110">
                      <Icon className="size-7 text-primary group-hover:text-accent transition-colors duration-300" />
                    </div>
                    <Badge
                      variant="secondary"
                      className="text-xs bg-muted/50 hover:bg-primary/10 transition-colors"
                    >
                      {feature.badge}
                    </Badge>
                  </div>
                  <CardTitle className="text-xl font-semibold group-hover:text-primary transition-colors duration-300">
                    {feature.title}
                  </CardTitle>
                </CardHeader>

                <CardContent className="relative pt-0">
                  <CardDescription className="text-base leading-relaxed text-muted-foreground group-hover:text-foreground/80 transition-colors duration-300">
                    {feature.description}
                  </CardDescription>
                </CardContent>

                {/* Subtle Border Animation */}
                <div className="absolute inset-0 rounded-lg border-2 border-transparent group-hover:border-primary/20 transition-all duration-500" />
              </Card>
            );
          })}
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16 p-8 rounded-2xl bg-gradient-to-r from-primary/5 via-accent/5 to-primary/5 border border-primary/10">
          <div className="text-center">
            <div className="text-3xl font-bold text-primary mb-2">50K+</div>
            <div className="text-sm text-muted-foreground">Forms Created</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-primary mb-2">99.9%</div>
            <div className="text-sm text-muted-foreground">Uptime</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-primary mb-2">10M+</div>
            <div className="text-sm text-muted-foreground">Responses</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-primary mb-2">150+</div>
            <div className="text-sm text-muted-foreground">Countries</div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="text-center">
          <div className="max-w-2xl mx-auto mb-8">
            <h3 className="text-2xl font-semibold mb-4">
              Ready to Transform Your Data Collection?
            </h3>
            <p className="text-muted-foreground text-lg">
              Join thousands of businesses already using FormFlow to create beautiful,
              high-converting forms that their users love.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={handleStartBuilding}
              className="px-8 py-4 bg-gradient-to-r from-primary to-accent text-primary-foreground rounded-xl font-semibold hover:shadow-lg hover:shadow-primary/25 transition-all duration-300 hover:scale-105"
            >
              Start Building Forms
            </button>
            <button
              onClick={handleViewDemo}
              className="px-8 py-4 border-2 border-primary/20 rounded-xl font-semibold hover:bg-primary/5 hover:border-primary/40 transition-all duration-300 hover:scale-105"
            >
              View Live Demo
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
