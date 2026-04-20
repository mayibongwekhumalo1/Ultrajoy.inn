import { useState } from "react";
import { useNavigate } from "react-router";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { Eye, EyeOff, Compass } from "lucide-react";

export function GuideLogin() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      // Mock successful login - redirect to dashboard
      navigate("/guide-dashboard");
    }, 1000);
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Side - Image */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1516426122078-c23e76319801?w=1200&h=1200&fit=crop"
          alt="Safari landscape"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#E67E22]/90 to-[#D35400]/90"></div>
        <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-12">
          <Compass className="w-20 h-20 mb-6" />
          <h1 className="text-5xl font-bold mb-4 text-center">Welcome Back, Guide</h1>
          <p className="text-xl text-center max-w-md">
            Manage your bookings, connect with travelers, and grow your safari business
          </p>
        </div>
      </div>

      {/* Right Side - Login Form */}
      <div className="flex-1 flex items-center justify-center p-4 sm:p-6 md:p-8 bg-gray-50">
        <div className="w-full max-w-md">
          {/* Logo for mobile */}
          <div className="lg:hidden text-center mb-6 sm:mb-8">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Compass className="w-8 h-8 text-[#E67E22]" />
              <h2 className="text-2xl font-bold">Ultrajoy Bookings</h2>
            </div>
            <p className="text-gray-600">Guide Dashboard</p>
          </div>

          <Card className="shadow-xl border-0">
            <CardHeader className="space-y-1 p-4 sm:p-6">
              <CardTitle className="text-2xl sm:text-3xl font-bold text-center">Sign In</CardTitle>
              <CardDescription className="text-center">
                Enter your credentials to access your guide dashboard
              </CardDescription>
            </CardHeader>
            <CardContent className="p-4 sm:p-6">
              <form onSubmit={handleLogin} className="space-y-5 sm:space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="guide@ultrajoy.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="h-12 sm:h-12"
                  />
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <Label htmlFor="password">Password</Label>
                    <Button
                      type="button"
                      variant="link"
                      className="p-0 h-auto text-sm text-[#E67E22] hover:text-[#D35400] min-h-[44px] flex items-center"
                    >
                      Forgot password?
                    </Button>
                  </div>
                  <div className="relative">
                    <Input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                      className="h-12 pr-12"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 min-h-[44px] min-w-[44px] flex items-center justify-center"
                      aria-label={showPassword ? "Hide password" : "Show password"}
                    >
                      {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                </div>

                <Button
                  type="submit"
                  className="w-full min-h-[48px] sm:min-h-[52px] bg-[#E67E22] hover:bg-[#D35400] text-white font-semibold text-base sm:text-lg"
                  disabled={isLoading}
                >
                  {isLoading ? "Signing in..." : "Sign In"}
                </Button>

                <div className="relative my-6">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-gray-300"></div>
                  </div>
                  <div className="relative flex justify-center text-sm">
                    <span className="px-2 bg-white text-gray-500">Demo Credentials</span>
                  </div>
                </div>

                <div className="bg-gray-50 p-3 sm:p-4 rounded-lg text-sm space-y-1">
                  <p className="text-gray-600"><strong>Email:</strong> demo@guide.com</p>
                  <p className="text-gray-600"><strong>Password:</strong> demo123</p>
                </div>
              </form>

              <div className="mt-6 text-center text-sm">
                <span className="text-gray-600">Not a guide yet? </span>
                <Button
                  variant="link"
                  className="p-0 h-auto text-[#E67E22] hover:text-[#D35400] min-h-[44px] inline-flex items-center"
                  onClick={() => navigate("/guides/create")}
                >
                  Become a Verified Guide
                </Button>
              </div>
            </CardContent>
          </Card>

          <div className="mt-6 text-center text-sm text-gray-500">
            <Button
              variant="link"
              className="p-0 h-auto text-gray-600 hover:text-[#E67E22] min-h-[44px] inline-flex items-center gap-1"
              onClick={() => navigate("/")}
            >
              ← Back to Home
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}