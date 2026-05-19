#!/bin/bash

echo "🔧 Rebuilding all broken files..."
echo ""

# =====================================
# 1. Delete broken files
# =====================================

echo "🗑️  Deleting broken files..."
rm -f app/abmelden/page.tsx
rm -f app/anmelden/page.tsx
rm -f app/for-organizations/pricing/page.tsx
rm -f src/components/mirror/IRM02CheckClient.tsx
echo "  ✓ Deleted"
echo ""

# =====================================
# 2. Create app/abmelden/page.tsx
# =====================================

echo "📝 Creating app/abmelden/page.tsx..."
cat > app/abmelden/page.tsx << 'EOF'
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { mockLogin } from "@/lib/user/userStorage";
import { getUserHomePage } from "@/lib/user/userModel";

export default function AbmeldenPage() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const formData = new FormData(e.currentTarget);
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;

    try {
      const user = mockLogin(email, password);
      
      if (!user) {
        setError("Invalid email or password");
        setLoading(false);
        return;
      }
      
      const homePage = getUserHomePage(user);
      router.push(homePage);
    } catch (err) {
      setError("Login failed. Please try again.");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950 p-6">
      <div className="max-w-md w-full">
        <h1 className="text-3xl font-light text-white text-center mb-12">
          Sign In
        </h1>

        <div className="rounded-2xl border border-white/10 bg-white/5 p-8">
          {error && (
            <div className="mb-6 p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm text-slate-400 mb-2">
                Email
              </label>
              <input
                type="email"
                name="email"
                placeholder="your@email.com"
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-slate-500 focus:border-cyan-500/50 focus:outline-none transition-colors"
                required
              />
            </div>

            <div>
              <label className="block text-sm text-slate-400 mb-2">
                Password
              </label>
              <input
                type="password"
                name="password"
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-slate-500 focus:border-cyan-500/50 focus:outline-none transition-colors"
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-xl bg-cyan-500 hover:bg-cyan-600 text-white font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? "Signing in..." : "Sign In"}
            </button>
          </form>

          <div className="mt-6 text-center">
            <a href="/anmelden" className="text-sm text-slate-400 hover:text-white transition-colors">
              Create an account
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
EOF
echo "  ✓ Created"
echo ""

# =====================================
# 3. Create app/anmelden/page.tsx
# =====================================

echo "📝 Creating app/anmelden/page.tsx..."
cat > app/anmelden/page.tsx << 'EOF'
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { registerUser, type RegistrationData } from "@/lib/user/userStorage";
import { getUserHomePage } from "@/lib/user/userModel";
import type { AccountType } from "@/lib/user/userModel";

export default function AnmeldenPage() {
  const [step, setStep] = useState<"select" | "form">("select");
  const [accountType, setAccountType] = useState<AccountType | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const handleSelectType = (type: AccountType) => {
    setAccountType(type);
    setStep("form");
  };

  const handleBack = () => {
    setStep("select");
    setAccountType(null);
    setError(null);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const formData = new FormData(e.currentTarget);
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;
    const name = formData.get("name") as string;
    const organizationName = formData.get("organization") as string;

    if (!email || !password) {
      setError("Email and password are required");
      setLoading(false);
      return;
    }

    if (accountType === "organizational" && !organizationName) {
      setError("Organization name is required");
      setLoading(false);
      return;
    }

    try {
      const data: RegistrationData = {
        email,
        password,
        accountType: accountType!,
        name: name || undefined,
        organizationName: organizationName || undefined,
      };

      const user = registerUser(data);
      const homePage = getUserHomePage(user);
      router.push(homePage);
    } catch (err) {
      setError("Registration failed. Please try again.");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950 p-6">
      <div className="max-w-4xl w-full">
        <h1 className="text-3xl font-light text-white text-center mb-12">
          Create Account
        </h1>

        {step === "select" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <button
              onClick={() => handleSelectType("individual")}
              className="group rounded-2xl border border-white/10 bg-white/5 p-8 text-left hover:border-cyan-500/50 hover:bg-cyan-500/5 transition-all"
            >
              <div className="text-4xl mb-4">Individual</div>
              <h2 className="text-xl font-light text-white mb-2">
                Individual Account
              </h2>
              <p className="text-sm text-slate-400 mb-4">
                Personal decision support system
              </p>
            </button>

            <button
              onClick={() => handleSelectType("organizational")}
              className="group rounded-2xl border border-white/10 bg-white/5 p-8 text-left hover:border-violet-500/50 hover:bg-violet-500/5 transition-all"
            >
              <div className="text-4xl mb-4">Organization</div>
              <h2 className="text-xl font-light text-white mb-2">
                Organizational Account
              </h2>
              <p className="text-sm text-slate-400 mb-4">
                Institutional early warning system
              </p>
            </button>
          </div>
        )}

        {step === "form" && accountType && (
          <div className="max-w-md mx-auto">
            <button
              onClick={handleBack}
              className="text-sm text-slate-400 hover:text-white mb-6 transition-colors"
            >
              Back
            </button>
            
            <div className="rounded-2xl border border-white/10 bg-white/5 p-8">
              <h2 className="text-xl font-light text-white mb-6">
                {accountType === "individual" ? "Individual" : "Organizational"} Account
              </h2>
              
              {error && (
                <div className="mb-6 p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-sm">
                  {error}
                </div>
              )}
              
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm text-slate-400 mb-2">Email</label>
                  <input
                    type="email"
                    name="email"
                    placeholder="your@email.com"
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-slate-500 focus:border-cyan-500/50 focus:outline-none transition-colors"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm text-slate-400 mb-2">Password</label>
                  <input
                    type="password"
                    name="password"
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-slate-500 focus:border-cyan-500/50 focus:outline-none transition-colors"
                    required
                    minLength={8}
                  />
                </div>

                <div>
                  <label className="block text-sm text-slate-400 mb-2">Name (optional)</label>
                  <input
                    type="text"
                    name="name"
                    placeholder="Your name"
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-slate-500 focus:border-cyan-500/50 focus:outline-none transition-colors"
                  />
                </div>
                
                {accountType === "organizational" && (
                  <div>
                    <label className="block text-sm text-slate-400 mb-2">Organization Name</label>
                    <input
                      type="text"
                      name="organization"
                      placeholder="Your organization"
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-slate-500 focus:border-violet-500/50 focus:outline-none transition-colors"
                      required
                    />
                  </div>
                )}
                
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3 rounded-xl bg-cyan-500 hover:bg-cyan-600 text-white font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? "Creating account..." : "Create Account"}
                </button>
              </form>

              <div className="mt-6 text-center">
                <a href="/abmelden" className="text-sm text-slate-400 hover:text-white transition-colors">
                  Sign in instead
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
EOF
echo "  ✓ Created"
echo ""

# =====================================
# 4. Create app/for-organizations/pricing/page.tsx
# =====================================

echo "📝 Creating app/for-organizations/pricing/page.tsx..."
cat > app/for-organizations/pricing/page.tsx << 'EOF'
export default function OrganizationalPricingPage() {
  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="max-w-2xl text-center">
        <h1 className="text-4xl font-light text-white mb-4">
          Organizational Pricing
        </h1>
        <p className="text-slate-400">Coming Soon</p>
      </div>
    </div>
  );
}
EOF
echo "  ✓ Created"
echo ""

# =====================================
# 5. Fix src/components/mirror/IRM02CheckClient.tsx
# =====================================

echo "📝 Fixing IRM02CheckClient.tsx typo..."
if [ -f "src/components/mirror/IRM02CheckClient.tsx" ]; then
  sed -i '' 's/onst p:/const p:/g' src/components/mirror/IRM02CheckClient.tsx
  echo "  ✓ Fixed"
else
  echo "  ⚠ File not found"
fi
echo ""

echo "✅ All broken files rebuilt!"
echo ""
echo "Next: rm -rf .next && npm run build"

