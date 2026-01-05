import { SectionHeader, Card, Button, Badge } from '@/components';
import { getPastelCardVariants } from '@/lib/pastel-variants';

export default function Pricing() {
  const plans = [
    {
      name: 'Starter',
      price: '$29',
      period: '/month',
      description: 'Perfect for individual auditors',
      features: ['5 audit templates', 'Basic reporting', 'Email support'],
      badge: null,
      popular: false,
    },
    {
      name: 'Professional',
      price: '$79',
      period: '/month',
      description: 'For small audit teams',
      features: ['Unlimited templates', 'Advanced reporting', 'Priority support', 'Team collaboration'],
      badge: 'Popular',
      popular: true,
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      period: '',
      description: 'For large organizations',
      features: ['Everything in Professional', 'Custom integrations', 'Dedicated support', 'SLA guarantee'],
      badge: null,
      popular: false,
    },
  ];
  
  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <SectionHeader
          title="Pricing"
          subtitle="Choose the plan that fits your needs"
          align="center"
        />
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <Card
              key={index}
              hover
              glow={plan.popular}
              className={`${getPastelCardVariants(index)} ${plan.popular ? 'border-[#0A84FF]' : ''}`}
            >
              <div className="text-center mb-6">
                {plan.badge && (
                  <div className="mb-4">
                    <Badge variant="info">{plan.badge}</Badge>
                  </div>
                )}
                <h3 className="text-2xl font-bold text-[#1a1f2e] mb-2">{plan.name}</h3>
                <div className="flex items-baseline justify-center gap-1 mb-2">
                  <span className="text-4xl font-bold text-[#2563eb]">{plan.price}</span>
                  {plan.period && (
                    <span className="text-[#4a5568]">{plan.period}</span>
                  )}
                </div>
                <p className="text-[#4a5568] text-sm">{plan.description}</p>
              </div>
              
              <ul className="space-y-3 mb-6">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start gap-2">
                    <span className="text-[#2563eb] mt-1">✓</span>
                    <span className="text-[#1a1f2e] text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
              
              <Button
                variant="primary"
                size="lg"
                className="w-full"
                href="/signup"
              >
                {plan.price === 'Custom' ? 'Contact Sales' : 'Get Started'}
              </Button>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
