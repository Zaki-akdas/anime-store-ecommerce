import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { gsap } from 'gsap';
import { 
  Mail, 
  Lock, 
  Eye, 
  EyeOff, 
  ArrowRight,
  Shield,
  Star,
  CheckCircle,
  Chrome,
  Facebook,
  Apple,
  Loader2
} from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { socialAuthService } from '../services/socialAuth';
import { startGoogleOAuthRedirect, getMe } from '../services/authApi';
import { UserSessionService } from '../services/cookies';
import { googleSheetsService } from '../services/googleSheets';

const Login = () => {
  const navigate = useNavigate();
  const containerRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLDivElement>(null);
  const leftPanelRef = useRef<HTMLDivElement>(null);
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [oauthLoading, setOauthLoading] = useState(false);
  const [oauthError, setOauthError] = useState<string | null>(null);
  
  const { setUser, isAuthenticated } = useAppStore();

  useEffect(() => {
    // Check for saved user session
    const savedUser = UserSessionService.getUserSession();
    if (savedUser && !isAuthenticated) {
      setUser(savedUser);
      navigate('/'); // Redirect to home if already logged in
      return;
    }

  // Initialize legacy social auth (optional)
  socialAuthService.initializeGoogle();
  socialAuthService.initializeFacebook();
  socialAuthService.initializeApple();

    // Listen for social login events
    const handleSocialLogin = (event: CustomEvent) => {
      const { user } = event.detail;
      setUser(user);
      navigate('/');
    };

    const handleSocialError = (event: CustomEvent) => {
      const { error, provider } = event.detail;
      console.error(`${provider} login failed:`, error);
      alert(`${provider} login failed: ${error}`);
    };

    window.addEventListener('socialLoginSuccess', handleSocialLogin as EventListener);
    window.addEventListener('socialLoginError', handleSocialError as EventListener);

    // Epic entrance animations
    const tl = gsap.timeline({ delay: 0.2 });
    
    // Container slide in
    tl.fromTo(containerRef.current,
      { opacity: 0, scale: 0.95 },
      { opacity: 1, scale: 1, duration: 0.8, ease: 'power3.out' }
    )
    // Left panel animation
    .fromTo(leftPanelRef.current,
      { x: -100, opacity: 0 },
      { x: 0, opacity: 1, duration: 1, ease: 'power3.out' },
      '-=0.6'
    )
    // Form elements staggered animation
    .fromTo('.form-element',
      { y: 40, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, ease: 'back.out(1.7)', stagger: 0.1 },
      '-=0.8'
    )
    // Floating elements
    .fromTo('.floating-element',
      { y: 20, opacity: 0, rotation: -10 },
      { y: 0, opacity: 1, rotation: 0, duration: 0.8, ease: 'elastic.out(1, 0.5)', stagger: 0.2 },
      '-=0.4'
    );

    // Continuous floating animation for decorative elements
    gsap.to('.float-1', {
      y: -10,
      duration: 3,
      ease: 'power2.inOut',
      yoyo: true,
      repeat: -1
    });

    gsap.to('.float-2', {
      y: -15,
      duration: 4,
      ease: 'power2.inOut',
      yoyo: true,
      repeat: -1,
      delay: 1
    });

    gsap.to('.float-3', {
      y: -8,
      duration: 2.5,
      ease: 'power2.inOut',
      yoyo: true,
      repeat: -1,
      delay: 2
    });

    return () => {
      tl.kill();
      window.removeEventListener('socialLoginSuccess', handleSocialLogin as EventListener);
      window.removeEventListener('socialLoginError', handleSocialError as EventListener);
    };
  }, [isAuthenticated, navigate, setUser]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Animate form submission
    gsap.to(formRef.current, {
      scale: 0.98,
      duration: 0.1,
      yoyo: true,
      repeat: 1,
      ease: 'power2.out'
    });

    // Simulate API call with Google Sheets integration
    setTimeout(async () => {
      try {
        // Create user object
        const user = {
          id: `user_${Date.now()}`,
          name: 'John Doe', // This would come from your authentication system
          email: email,
          avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
          loginMethod: 'email' as const,
          lastLogin: new Date().toISOString()
        };

        // Save to Google Sheets
        await googleSheetsService.saveUser(user);
        
        // Save session with remember me option
        UserSessionService.saveUserSession(user, rememberMe);
        
        // Set user in store
        setUser(user);

        // Success animation
        gsap.to(formRef.current, {
          scale: 1.02,
          duration: 0.3,
          ease: 'back.out(1.7)',
          onComplete: () => {
            navigate('/');
          }
        });
      } catch (error) {
        console.error('Login failed:', error);
        alert('Login failed. Please try again.');
      }
      
      setIsLoading(false);
    }, 2000);
  };

  const handleSocialLogin = async (provider: 'google' | 'facebook' | 'apple') => {
    // Animate button click
    gsap.to(`.${provider}-btn`, {
      scale: 0.95,
      duration: 0.1,
      yoyo: true,
      repeat: 1,
      ease: 'power2.out'
    });
    
    try {
      let user = null;
      
      switch (provider) {
        case 'google': {
          setOauthError(null);
          setOauthLoading(true);
          startGoogleOAuthRedirect();
          return;
        }
        case 'facebook':
          user = await socialAuthService.signInWithFacebook();
          break;
        case 'apple':
          user = await socialAuthService.signInWithApple();
          break;
      }
      
      if (user) {
        console.log(`✅ ${provider} login successful:`, user);
        // The social auth service will handle the rest via events
      } else {
        throw new Error(`${provider} login cancelled or failed`);
      }
    } catch (error) {
      console.error(`❌ ${provider} login failed:`, error);
      alert(`${provider} login failed: ${error}`);
    }
  };

  // After redirect back from Google, the cookie will be set; poll session once to finalize UX
  useEffect(() => {
    (async () => {
      const res = await getMe();
      if (res.authenticated && res.user) {
        setUser({
          id: res.user.id,
          name: res.user.name,
          email: res.user.email,
          avatar: res.user.avatar,
          loginMethod: 'google',
          lastLogin: new Date().toISOString(),
        } as any);
        navigate('/');
      }
    })();
  }, [navigate, setUser]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center p-4 pt-20">
      <div 
        ref={containerRef}
        className="w-full max-w-6xl bg-white rounded-3xl shadow-2xl overflow-hidden"
      >
        <div className="flex flex-col lg:flex-row">
          
          {/* Left Panel - Branding & Features */}
          <div 
            ref={leftPanelRef}
            className="lg:w-1/2 bg-gradient-to-br from-blue-600 via-blue-700 to-purple-700 p-8 lg:p-12 text-white relative overflow-hidden"
          >
            {/* Background Decorations */}
            <div className="absolute inset-0 opacity-10">
              <div className="floating-element float-1 absolute top-20 left-10 w-20 h-20 bg-white rounded-full"></div>
              <div className="floating-element float-2 absolute top-40 right-16 w-16 h-16 bg-white rounded-lg rotate-45"></div>
              <div className="floating-element float-3 absolute bottom-32 left-20 w-12 h-12 bg-white rounded-full"></div>
              <div className="floating-element float-1 absolute bottom-20 right-8 w-24 h-24 bg-white rounded-lg rotate-12"></div>
            </div>

            <div className="relative z-10">
              {/* Logo */}
              <div className="form-element flex items-center space-x-3 mb-8">
                <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
                  <Shield className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h1 className="text-2xl font-black">aapex</h1>
                  <p className="text-blue-200 text-sm font-medium">Premium Collection</p>
                </div>
              </div>

              {/* Welcome Message */}
              <div className="form-element mb-12">
                <h2 className="text-4xl lg:text-5xl font-black mb-4 leading-tight">
                  Welcome Back!
                </h2>
                <p className="text-blue-100 text-lg leading-relaxed">
                  Sign in to access your premium anime collection, exclusive deals, and personalized recommendations.
                </p>
              </div>

              {/* Features */}
              <div className="space-y-6">
                <div className="form-element flex items-center space-x-4">
                  <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                    <CheckCircle className="w-6 h-6 text-green-300" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg">Exclusive Access</h3>
                    <p className="text-blue-200">Limited edition collectibles and early releases</p>
                  </div>
                </div>
                
                <div className="form-element flex items-center space-x-4">
                  <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                    <Star className="w-6 h-6 text-yellow-300" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg">Rewards Program</h3>
                    <p className="text-blue-200">Earn points with every purchase</p>
                  </div>
                </div>
                
                <div className="form-element flex items-center space-x-4">
                  <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                    <Shield className="w-6 h-6 text-blue-300" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg">Secure & Fast</h3>
                    <p className="text-blue-200">256-bit encryption and express shipping</p>
                  </div>
                </div>
              </div>

              {/* Stats */}
              <div className="form-element mt-12 grid grid-cols-3 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-black text-white">50K+</div>
                  <div className="text-blue-200 text-sm">Happy Customers</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-black text-white">10K+</div>
                  <div className="text-blue-200 text-sm">Products</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-black text-white">99%</div>
                  <div className="text-blue-200 text-sm">Satisfaction</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Panel - Login Form */}
          <div className="lg:w-1/2 p-8 lg:p-12">
            <div ref={formRef}>
              {/* Header */}
              <div className="form-element text-center mb-8">
                <h3 className="text-3xl font-black text-gray-900 mb-2">Sign In</h3>
                <p className="text-gray-600">Enter your credentials to access your account</p>
              </div>

              {/* Social Login */}
              <div className="form-element space-y-3 mb-8">
                <button
                  type="button"
                  onClick={() => handleSocialLogin('google')}
                  disabled={oauthLoading}
                  aria-disabled={oauthLoading}
                  className={`google-btn w-full flex items-center justify-center space-x-3 py-3 px-4 border-2 rounded-xl transition-all duration-200 group ${oauthLoading ? 'border-gray-300 bg-gray-50 cursor-not-allowed' : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'}`}
                >
                  <Chrome className={`w-5 h-5 ${oauthLoading ? 'text-gray-400' : 'text-gray-600 group-hover:text-blue-600'} transition-colors`} />
                  <span className="font-semibold text-gray-700 group-hover:text-gray-900">
                    {oauthLoading ? 'Redirecting to Google…' : 'Continue with Google'}
                  </span>
                </button>
                {oauthError && (
                  <div className="text-sm text-red-600">{oauthError}</div>
                )}
                
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => handleSocialLogin('facebook')}
                    className="facebook-btn flex items-center justify-center space-x-2 py-3 px-4 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors duration-200"
                  >
                    <Facebook className="w-4 h-4" />
                    <span className="font-semibold text-sm">Facebook</span>
                  </button>
                  
                  <button
                    type="button"
                    onClick={() => handleSocialLogin('apple')}
                    className="apple-btn flex items-center justify-center space-x-2 py-3 px-4 bg-gray-900 text-white rounded-xl hover:bg-gray-800 transition-colors duration-200"
                  >
                    <Apple className="w-4 h-4" />
                    <span className="font-semibold text-sm">Apple</span>
                  </button>
                </div>
              </div>

              {/* Divider */}
              <div className="form-element relative mb-8">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-200"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-4 bg-white text-gray-500 font-medium">Or continue with email</span>
                </div>
              </div>

              {/* Login Form */}
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Email Input */}
                <div className="form-element">
                  <label htmlFor="email" className="block text-sm font-bold text-gray-900 mb-2">
                    Email Address
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <Mail className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                      id="email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full pl-12 pr-4 py-4 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none transition-colors duration-200 text-gray-900 placeholder-gray-500"
                      placeholder="Enter your email"
                      required
                    />
                  </div>
                </div>

                {/* Password Input */}
                <div className="form-element">
                  <label htmlFor="password" className="block text-sm font-bold text-gray-900 mb-2">
                    Password
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <Lock className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                      id="password"
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full pl-12 pr-12 py-4 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none transition-colors duration-200 text-gray-900 placeholder-gray-500"
                      placeholder="Enter your password"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-gray-600 transition-colors"
                    >
                      {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                    </button>
                  </div>
                </div>

                {/* Remember Me & Forgot Password */}
                <div className="form-element flex items-center justify-between">
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                    />
                    <span className="ml-2 text-sm text-gray-700 font-medium">Remember me</span>
                  </label>
                  <Link 
                    to="/forgot-password" 
                    className="text-sm text-blue-600 hover:text-blue-700 font-semibold"
                  >
                    Forgot password?
                  </Link>
                </div>

                {/* Submit Button */}
                <div className="form-element">
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold py-4 px-6 rounded-xl hover:from-blue-700 hover:to-purple-700 focus:outline-none focus:ring-4 focus:ring-blue-500/50 transition-all duration-200 transform hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                  >
                    {isLoading ? (
                      <div className="flex items-center justify-center space-x-2">
                        <Loader2 className="w-5 h-5 animate-spin" />
                        <span>Signing in...</span>
                      </div>
                    ) : (
                      <div className="flex items-center justify-center space-x-2">
                        <span>Sign In</span>
                        <ArrowRight className="w-5 h-5" />
                      </div>
                    )}
                  </button>
                </div>
                
                {/* Quick Demo Login Button */}
                <div className="form-element">
                  <button
                    type="button"
                    onClick={() => {
                      setEmail('demo@aapex.com');
                      setPassword('demo123');
                      setTimeout(() => {
                        setIsLoading(true);
                        setTimeout(() => {
                          setUser({
                            id: '1',
                            name: 'Anime Fan',
                            email: 'demo@aapex.com',
                            avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face'
                          });
                          navigate('/');
                          setIsLoading(false);
                        }, 1000);
                      }, 100);
                    }}
                    className="w-full bg-gradient-to-r from-green-500 to-emerald-600 text-white font-bold py-3 px-6 rounded-xl hover:from-green-600 hover:to-emerald-700 focus:outline-none focus:ring-4 focus:ring-green-500/50 transition-all duration-200 transform hover:scale-[1.02] border-2 border-green-400"
                  >
                    <div className="flex items-center justify-center space-x-2">
                      <Star className="w-5 h-5" />
                      <span>Quick Demo Login</span>
                      <Star className="w-5 h-5" />
                    </div>
                  </button>
                </div>
              </form>

              {/* Sign Up Link */}
              <div className="form-element text-center mt-8">
                <p className="text-gray-600">
                  Don't have an account?{' '}
                  <Link 
                    to="/register" 
                    className="text-blue-600 hover:text-blue-700 font-bold transition-colors"
                  >
                    Create Account
                  </Link>
                </p>
              </div>

              {/* Demo Credentials */}
              <div className="form-element mt-6 p-4 bg-gray-50 rounded-xl border border-gray-200">
                <p className="text-xs text-gray-500 font-medium mb-2">Demo Credentials:</p>
                <p className="text-xs text-gray-600">Email: demo@aapex.com</p>
                <p className="text-xs text-gray-600">Password: password123</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
