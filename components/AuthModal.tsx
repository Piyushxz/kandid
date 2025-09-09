import { useState, useMemo } from "react"
import { useRouter } from "next/navigation"
import {
    AlertDialog,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogHeader,
    AlertDialogTitle,
  } from "@/components/ui/alert-dialog"
import { createAuthClient } from "better-auth/client";

const authClient = createAuthClient();
const { signIn } = authClient;
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RegistrationForm } from "./RegistrationForm"
import { signUp } from "@/lib/auth-client"

interface AuthModalProps {
    open: boolean
    onOpenChange: (open: boolean) => void
}

export const AuthModal = ({ open, onOpenChange }: AuthModalProps) => {
    const [currentView, setCurrentView] = useState<'login' | 'register' | 'email-login'>('login')
    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const router = useRouter()
    
    const handleGoogleAuth = async () => {
        setIsLoading(true)
        setError("")
        
        try {
            // Use Better Auth client method for Google OAuth
            const result = await signIn.social({
                provider: "google",
                callbackURL: "/dashboard"
            })
            
            if (result.error) {
                setError(result.error.message || "Google authentication failed")
            } else {
                router.push("/dashboard")
            }
        } catch (err) {
            setError("Google authentication failed")
        } finally {
            setIsLoading(false)
        }
    }

    const handleEmailAuth = async () => {
        setIsLoading(true)
        setError("")
        
        try {
            if (currentView === 'email-login') {
                // Custom login API call
                const response = await fetch('/api/auth/login', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({
                        email: email,
                        password: password,
                    }),
                })
                
                const result = await response.json()
                console.log(68, result)

                if (result.success) {
                    router.push("/dashboard")
                } else {
                    setError(result.error || "Login failed")
                }
            }
        } catch (err) {
            setError("Email authentication failed")
        } finally {
            setIsLoading(false)
        }
    }
    
    if (!open) return null;
    
    return (
        <div 
            className="fixed inset-0 z-50 backdrop-blur-xs bg-overlay/30 transition-opacity "
            onClick={(e) => {
                if (e.target === e.currentTarget) {
                    onOpenChange(false);
                }
            }}
        >
            <div className="flex justify-center items-center py-10 overflow-y-auto h-full">
            {currentView === 'login' ? (
          <>
            <div className="relative z-50 mx-1 rounded-large overflow-y-auto max-h-[85vh] scrollbar-hide focus:outline-none focus-visible:outline-none w-[calc(100%-1rem)] sm:w-auto sm:min-w-[480px] max-w-[95vw] sm:max-w-fit rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 shadow-lg p-4 sm:py-6 sm:px-0">
                {/* Background Pattern */}
                <svg 
                    aria-hidden="true" 
                    className="pointer-events-none w-full fill-neutral-400/80 [mask-image:linear-gradient(to_bottom,rgba(255,255,255,1)_0%,rgba(255,255,255,0.5)_60%,transparent_100%)] absolute inset-0 h-[50%] opacity-90"
                >
                    <defs>
                        <pattern id="auth-pattern" width="10" height="10" patternUnits="userSpaceOnUse" patternContentUnits="userSpaceOnUse" x="0" y="0">
                            <circle id="pattern-circle" cx="1" cy="0" r="1"></circle>
                        </pattern>
                    </defs>
                    <rect width="100%" height="100%" strokeWidth="0" fill="url(#auth-pattern)"></rect>
                </svg>


                         <div className="flex flex-col space-y-1.5 text-center sm:text-left">
                             <h2 className="font-semibold tracking-tight text-center text-2xl">
                                 Continue with an account
                             </h2>
                             <p className="text-muted-foreground text-md text-center">
                                 You must log in or register to continue.
                             </p>
                             {error && (
                                 <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-md text-sm">
                                     {error}
                                 </div>
                             )}
                         </div>

                        <div className="flex w-full items-center justify-center">
                            <div className="w-full max-w-full p-0 sm:max-w-[400px] sm:p-4">
                                <div className="mt-4 space-y-4 md:mt-0">
                                     {/* Google Sign In Button */}
                                     <Button 
                                         onClick={handleGoogleAuth}
                                         disabled={isLoading}
                                         className="inline-flex select-none items-center justify-center gap-2 whitespace-nowrap font-medium text-sm transition-all duration-200 ease-in-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 rounded-3xl hover:text-white dark:bg-white dark:text-black dark:hover:bg-white/90 h-10 px-6 py-2.5 w-full border border-gray-300 bg-white text-black hover:bg-gray-100 focus:outline-none focus:ring-0"
                                         variant="outline"
                                     >
                                        {isLoading ? (
                                            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-gray-600 mr-2"></div>
                                        ) : (
                                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" className="mr-2 h-5 w-5">
                                                <title>Google</title>
                                                <path fill="#FFC107" d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12c0-6.627,5.373-12,12-12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C12.955,4,4,12.955,4,24c0,11.045,8.955,20,20,20c11.045,0,20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z"></path>
                                                <path fill="#FF3D00" d="M6.306,14.691l6.571,4.819C14.655,15.108,18.961,12,24,12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C16.318,4,9.656,8.337,6.306,14.691z"></path>
                                                <path fill="#4CAF50" d="M24,44c5.166,0,9.86-1.977,13.409-5.192l-6.19-5.238C29.211,35.091,26.715,36,24,36c-5.202,0-9.619-3.317-11.283-7.946l-6.522,5.025C9.505,39.556,16.227,44,24,44z"></path>
                                                <path fill="#1976D2" d="M43.611,20.083H42V20H24v8h11.303c-0.792,2.237-2.231,4.166-4.087,5.571c0.001-0.001,0.002-0.001,0.003-0.002l6.19,5.238C36.971,39.205,44,34,44,24C44,22.659,43.862,21.35,43.611,20.083z"></path>
                                            </svg>
                                        )}
                                        {isLoading ? "Connecting..." : "Continue with Google"}
                                    </Button>

                                     {/* Email Login Button */}
                                     <Button 
                                        onClick={() => setCurrentView('email-login')}
                                        disabled={isLoading}
                                        className="inline-flex select-none items-center justify-center gap-2 whitespace-nowrap font-medium text-sm transition-all duration-200 ease-in-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:ring-offset-background active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 rounded-3xl border border-blue-500/20 bg-gradient-to-b from-blue-500 to-blue-600 shadow-lg shadow-blue-500/25 hover:from-blue-600 hover:to-blue-700 hover:shadow-blue-500/30 hover:shadow-xl h-10 px-6 py-2.5 w-full text-white"
                                        >
                                        {isLoading ? (
                                            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                                        ) : (
                                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="mr-2 h-5 w-5">
                                                <title>Email</title>
                                                <path d="M1.5 8.67v8.58a3 3 0 003 3h15a3 3 0 003-3V8.67l-8.928 5.493a3 3 0 01-3.144 0L1.5 8.67z"></path>
                                                <path d="M22.5 6.908V6.75a3 3 0 00-3-3h-15a3 3 0 00-3 3v.158l9.714 5.978a1.5 1.5 0 001.572 0L22.5 6.908z"></path>
                                            </svg>
                                        )}
                                        {isLoading ? "Loading..." : "Login with Email"}
                                        </Button>

                                </div>

                                {/* Divider */}
                                <div data-orientation="horizontal" role="none" className="shrink-0 bg-border h-[1px] w-full mt-6 mb-4"></div>

                                {/* Create Account Button */}
                                <div className="text-center">
                                    <Button 
                                        variant="ghost"
                                        onClick={() => setCurrentView('register')}
                                        className="inline-flex select-none items-center justify-center gap-2 whitespace-nowrap font-medium transition-all duration-200 ease-in-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 rounded-3xl underline-offset-4 hover:underline h-10 px-6 py-2.5 text-muted-foreground text-sm hover:text-foreground"
                                    >
                                        New User? Create New Account
                                    </Button>
                                </div>

                                {/* Terms and Privacy */}
                                <div className="mt-3 flex justify-center">
                                    <p className="text-muted-foreground text-xs">
                                        By continuing, you agree to our{" "}
                                        <a href="https://linkbird.ai/privacy" target="_blank" className="underline" rel="noreferrer">
                                            Privacy Policy
                                        </a>{" "}
                                        and{" "}
                                        <a href="https://linkbird.ai/terms" target="_blank" className="underline" rel="noreferrer">
                                            T&Cs
                                        </a>
                                    </p>
                                </div>
                            </div>
                        </div>
             </div>
                    </>
                ) : currentView === 'register' ? (
                    <RegistrationForm 
                        onBack={() => setCurrentView('login')}
                        onLogin={() => setCurrentView('login')}
                    />
                ) : (
                    // Email Login Form
                    <div className="relative z-50 mx-1 rounded-large overflow-y-auto max-h-[85vh] scrollbar-hide focus:outline-none focus-visible:outline-none w-[calc(100%-1rem)] sm:w-auto sm:min-w-[420px] max-w-[95vw] sm:max-w-fit rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 shadow-lg p-4 sm:py-6 sm:px-0">
                        <div className="flex w-full items-center justify-center">
                            <div className="w-full max-w-full p-0 sm:max-w-[400px] sm:p-4">
                                {/* Back Button */}
                                <Button 
                                    variant="ghost"
                                    onClick={() => setCurrentView('login')}
                                    className="select-none justify-center whitespace-nowrap font-medium text-sm transition-all duration-200 ease-in-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 rounded-3xl underline-offset-4 hover:underline h-10 flex cursor-pointer items-center gap-2 p-2 text-muted-foreground"
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" color="currentColor" className="" type="rounded">
                                        <path d="M4 12L20 12" stroke="currentColor"></path>
                                        <path d="M8.99996 17C8.99996 17 4.00001 13.3176 4 12C3.99999 10.6824 9 7 9 7" stroke="currentColor"></path>
                                    </svg>
                                    <p className="text-sm">Back</p>
                                </Button>

                                <div className="mx-auto flex w-full min-w-[280px] max-w-[400px] px-4 sm:px-0">
                                    <div className="w-full">
                                        {/* Header */}
                                        <div className="flex-col p-6 flex space-y-1 px-4 text-left sm:px-6">
                                            <div className="flex flex-col justify-center">
                                                <div className="font-semibold text-2xl tracking-tight">Login with email</div>
                                                <p className="mt-1 text-muted-foreground text-sm">Login using your email address.</p>
                                            </div>
                                        </div>

                                        {/* Form */}
                                        <form onSubmit={(e) => { e.preventDefault(); handleEmailAuth(); }}>
                                            <div className="p-6 pt-0 space-y-4 px-4 sm:px-6">
                                                {error && (
                                                    <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-md text-sm">
                                                        {error}
                                                    </div>
                                                )}
                                                
                                                <div className="space-y-2">
                                                    <Label htmlFor="email">Email or Username</Label>
                                                    <Input
                                                        id="email"
                                                        type="email"
                                                        placeholder="Enter email or username"
                                                        value={email}
                                                        onChange={(e) => setEmail(e.target.value)}
                                                        required
                                                    />
                                                </div>
                                                
                                                <div className="space-y-2">
                                                    <Label htmlFor="password">Password</Label>
                                                    <div className="relative">
                                                        <Input
                                                            id="password"
                                                            type="password"
                                                            placeholder="Enter your password"
                                                            value={password}
                                                            onChange={(e) => setPassword(e.target.value)}
                                                            required
                                                            className="pr-10"
                                                        />
                                                        <Button
                                                            type="button"
                                                            variant="ghost"
                                                            size="sm"
                                                            className="absolute top-0 right-0 h-full px-3 py-2 hover:bg-transparent"
                                                            disabled
                                                        >
                                                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-eye-off h-4 w-4" aria-hidden="true">
                                                                <path d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49"></path>
                                                                <path d="M14.084 14.158a3 3 0 0 1-4.242-4.242"></path>
                                                                <path d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143"></path>
                                                                <path d="m2 2 20 20"></path>
                                                            </svg>
                                                            <span className="sr-only">Show password</span>
                                                        </Button>
                                                    </div>
                                                </div>
                                                
                                                <div className="flex justify-start"></div>
                                                
                                                <Button 
                                                    type="submit"
                                                    disabled={isLoading}
                                                    className="inline-flex select-none items-center justify-center gap-2 whitespace-nowrap font-medium text-sm transition-all duration-200 ease-in-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 rounded-3xl border border-primary/20 bg-gradient-to-b from-primary to-primary/95 shadow-lg shadow-primary/25 hover:from-primary/95 hover:to-primary/90 hover:shadow-primary/30 hover:shadow-xl h-10 px-6 py-2.5 w-full bg-primary text-primary-foreground hover:bg-primary/90"
                                                >
                                                    {isLoading ? (
                                                        <>
                                                            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                                                            Logging in...
                                                        </>
                                                    ) : (
                                                        "Login"
                                                    )}
                                                </Button>
                                            </div>
                                        </form>

                                        {/* Divider */}
                                        <div data-orientation="horizontal" role="none" className="shrink-0 bg-border h-[1px] mx-auto w-3/4"></div>

                                        {/* Footer Links */}
                                        <div className="mt-2 flex flex-col justify-between gap-2 px-4 sm:flex-row">
                                            <Button 
                                                variant="ghost"
                                                type="button"
                                                className="inline-flex select-none justify-center gap-2 whitespace-nowrap font-medium transition-all duration-200 ease-in-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 rounded-3xl text-sm underline-offset-4 hover:underline h-10 px-6 py-2.5 items-center text-muted-foreground hover:text-foreground"
                                            >
                                                Forgot password
                                            </Button>
                                            <div className="hidden items-center sm:flex">
                                                <div data-orientation="vertical" role="none" className="shrink-0 bg-border w-[1px] h-4"></div>
                                            </div>
                                            <Button 
                                                variant="ghost"
                                                onClick={() => setCurrentView('register')}
                                                className="select-none justify-center whitespace-nowrap font-medium transition-all duration-200 ease-in-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 rounded-3xl text-sm underline-offset-4 hover:underline h-10 px-6 py-2.5 flex items-center gap-2 text-muted-foreground hover:text-foreground"
                                            >
                                                Create New Account
                                            </Button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    )
}