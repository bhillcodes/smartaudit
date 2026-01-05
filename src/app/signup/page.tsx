import { SectionHeader, Card, Input, Button } from '@/components';
import Link from 'next/link';

export default function SignUp() {
  return (
    <div className="min-h-screen flex items-center justify-center py-16">
      <div className="w-full max-w-md px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="Create Account"
          subtitle="Get started with Smart Audit Theory"
          align="center"
        />
        
        <Card>
          <form className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <Input
                label="First Name"
                type="text"
                placeholder="John"
                required
              />
              <Input
                label="Last Name"
                type="text"
                placeholder="Doe"
                required
              />
            </div>
            
            <Input
              label="Email"
              type="email"
              placeholder="you@example.com"
              required
            />
            
            <Input
              label="Password"
              type="password"
              placeholder="Create a strong password"
              required
            />
            
            <Input
              label="Confirm Password"
              type="password"
              placeholder="Confirm your password"
              required
            />
            
            <div className="flex items-start gap-2">
              <input
                type="checkbox"
                className="mt-1 w-4 h-4 rounded border-[#2a2a2a] bg-[#121212] text-[#0A84FF] focus:ring-[#0A84FF]"
                required
              />
              <label className="text-sm text-[#a0a0a0]">
                I agree to the{' '}
                <Link href="#" className="text-[#0A84FF] hover:text-[#0066CC] transition-colors">
                  Terms of Service
                </Link>{' '}
                and{' '}
                <Link href="#" className="text-[#0A84FF] hover:text-[#0066CC] transition-colors">
                  Privacy Policy
                </Link>
              </label>
            </div>
            
            <Button variant="primary" size="lg" className="w-full" type="submit">
              Create Account
            </Button>
            
            <div className="text-center">
              <p className="text-sm text-[#a0a0a0]">
                Already have an account?{' '}
                <Link href="/login" className="text-[#0A84FF] hover:text-[#0066CC] transition-colors">
                  Sign in
                </Link>
              </p>
            </div>
          </form>
        </Card>
      </div>
    </div>
  );
}
