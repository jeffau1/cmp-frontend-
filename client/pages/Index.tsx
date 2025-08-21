import { useState } from "react";
import { FifthLabLogo } from "@/components/ui/fifthlab-logo";
import { EyeIcon, ChevronDownIcon } from "@/components/ui/eye-icon";

export default function Index() {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    role: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Sign in attempted:", formData);
  };

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="min-h-screen bg-brand-gray font-sans flex flex-col">
      {/* Logo Section */}
      <div className="flex justify-center pt-16 md:pt-26">
        <FifthLabLogo />
      </div>

      {/* Main Content */}
      <div className="flex-1 flex items-center justify-center px-4 py-8 md:py-16">
        <div className="w-full max-w-2xl bg-white rounded-[20px] shadow-[0_3px_24px_1px_rgba(0,0,0,0.10)] p-6 md:p-11">
          <div className="w-full max-w-lg mx-auto">
            {/* Header */}
            <div className="text-center mb-12">
              <h1 className="text-2xl md:text-[33px] font-bold text-black mb-2 font-sans leading-normal">
                WELCOME BACK!
              </h1>
              <p className="text-base font-semibold text-black/50 font-sans">
                Sign in to access your contract management dashboard
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-7">
              {/* Email Field */}
              <div>
                <label className="block text-base font-semibold text-[#1E1E1E] mb-3 font-sans">
                  Email Address
                </label>
                <div className="relative">
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleChange("email", e.target.value)}
                    placeholder="Enter your email"
                    className="w-full h-[59px] px-5 py-[19px] border border-[#1E1E1E]/50 rounded-[8px] text-base font-semibold text-[#1E1E1E]/50 placeholder:text-[#1E1E1E]/50 focus:outline-none focus:ring-2 focus:ring-brand focus:border-transparent font-sans bg-transparent"
                  />
                </div>
              </div>

              {/* Password Field */}
              <div>
                <label className="block text-base font-semibold text-[#1E1E1E] mb-3 font-sans">
                  Password
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    value={formData.password}
                    onChange={(e) => handleChange("password", e.target.value)}
                    placeholder="Enter your password"
                    className="w-full h-[59px] px-5 py-[19px] pr-12 border border-[#1E1E1E]/50 rounded-[8px] text-base font-semibold text-[#1E1E1E]/50 placeholder:text-[#1E1E1E]/50 focus:outline-none focus:ring-2 focus:ring-brand focus:border-transparent font-sans bg-transparent"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-5 top-1/2 transform -translate-y-1/2 w-5 h-5 flex items-center justify-center"
                  >
                    <EyeIcon className="w-[18px] h-3" />
                  </button>
                </div>
              </div>

              {/* Role Field */}
              <div>
                <label className="block text-base font-semibold text-[#1E1E1E] mb-3 font-sans">
                  Role
                </label>
                <div className="relative">
                  <select
                    value={formData.role}
                    onChange={(e) => handleChange("role", e.target.value)}
                    className="w-full h-[59px] px-5 py-[19px] pr-12 border border-[#1E1E1E]/50 rounded-[8px] text-base font-semibold appearance-none focus:outline-none focus:ring-2 focus:ring-brand focus:border-transparent font-sans bg-transparent text-[#1E1E1E]"
                  >
                    <option value="" className="text-[#1E1E1E]/50">Select your role</option>
                    <option value="admin" className="text-[#1E1E1E]">Admin</option>
                    <option value="manager" className="text-[#1E1E1E]">Manager</option>
                    <option value="user" className="text-[#1E1E1E]">User</option>
                  </select>
                  <div className="absolute right-5 top-1/2 transform -translate-y-1/2 pointer-events-none">
                    <ChevronDownIcon className="w-[10px] h-[6px]" />
                  </div>
                </div>
              </div>

              {/* Sign In Button */}
              <div className="pt-5">
                <button
                  type="submit"
                  className="w-full h-[59px] bg-brand text-white text-base font-semibold rounded-[8px] hover:bg-brand-600 transition-colors font-sans flex items-center justify-center"
                >
                  Sign In
                </button>
              </div>

              {/* Footer Links */}
              <div className="pt-5 space-y-5 text-center">
                <button
                  type="button"
                  className="block w-full text-base font-semibold text-brand hover:underline font-sans"
                >
                  Forgot your password?
                </button>
                <p className="text-base font-semibold font-sans">
                  <span className="text-[#1E1E1E]/50">Don't have an account? </span>
                  <button 
                    type="button"
                    className="text-brand hover:underline"
                  >
                    Sign up here
                  </button>
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="pb-8 text-center">
        <div className="flex items-center justify-center gap-2 text-base font-semibold text-[#1E1E1E]/50">
          {/* Copyright symbol */}
          <div className="relative">
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" className="text-[#1E1E1E]/50">
              <circle cx="9" cy="9" r="8" stroke="currentColor" strokeWidth="2"/>
              <path d="M11.6667 12C11.2469 12.5597 10.6617 12.9731 9.99389 13.1817C9.32611 13.3903 8.60961 13.3835 7.94591 13.1623C7.2822 12.941 6.70493 12.5166 6.29586 11.949C5.88679 11.3815 5.66667 10.6996 5.66667 10C5.66667 9.30039 5.88679 8.61852 6.29586 8.05097C6.70493 7.48341 7.2822 7.05896 7.94591 6.83772C8.60961 6.61649 9.32611 6.60969 9.99389 6.81829C10.6617 7.02689 11.2469 7.44031 11.6667 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <span>2024 FifthLab. All rights reserved.</span>
        </div>
      </div>
    </div>
  );
}
