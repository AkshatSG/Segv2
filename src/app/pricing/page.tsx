'use client'

import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Check } from 'lucide-react'

const tiers = [
  {
    title: 'Free',
    price: '$0',
    description: 'Perfect for testing or small projects.',
    features: ['100 images/month', '1 segmentation prompt', 'PNG mask export'],
    cta: 'Get Started',
    highlighted: false,
  },
  {
    title: 'Pro',
    price: '$29/mo',
    description: 'Ideal for creators and developers.',
    features: ['10,000 images/month', 'Unlimited prompts', 'Batch export tools', 'Priority processing'],
    cta: 'Upgrade to Pro',
    highlighted: true,
  },
  {
    title: 'Enterprise',
    price: 'Contact Us',
    description: 'Best for teams & large-scale workflows.',
    features: ['Unlimited usage', 'Custom models', 'Dedicated support', 'On-premise deployment'],
    cta: 'Contact Sales',
    highlighted: false,
  },
]

export default function PricingPage() {
  return (
    <main className="min-h-screen bg-white text-black px-6 py-20">
      {/* Heading */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center mb-16"
      >
        <h1 className="text-4xl font-bold mb-4">Choose Your Plan</h1>
        <p className="text-gray-600 max-w-xl mx-auto">
          Whether you're just exploring or deploying at scale, AnySeg has a plan for your segmentation workflow.
        </p>
      </motion.div>

      {/* Pricing Tiers */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {tiers.map((tier, index) => (
          <motion.div
            key={tier.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.15, duration: 0.5 }}
            className={`rounded-2xl border p-6 flex flex-col justify-between shadow-sm ${
              tier.highlighted ? 'border-black shadow-md' : 'border-gray-200'
            }`}
          >
            <div>
              <h2 className="text-xl font-semibold mb-2">{tier.title}</h2>
              <p className="text-3xl font-bold mb-4">{tier.price}</p>
              <p className="text-gray-500 mb-6">{tier.description}</p>
              <ul className="space-y-2 text-sm text-gray-700">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2">
                    <Check className="w-4 h-4 mt-1" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-8">
              <Button
                className={`w-full ${
                  tier.highlighted
                    ? 'bg-black text-white hover:bg-gray-800'
                    : 'bg-gray-100 text-black hover:bg-gray-200'
                }`}
              >
                {tier.cta}
              </Button>
            </div>
          </motion.div>
        ))}
      </div>
    </main>
  )
}
