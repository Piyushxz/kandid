"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

interface RegistrationFormProps {
    onBack: () => void
    onLogin: () => void
}

export const RegistrationForm = ({ onBack, onLogin }: RegistrationFormProps) => {
    const [showPassword, setShowPassword] = useState(false)
    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        email: "",
        password: ""
    })

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target
        setFormData(prev => ({
            ...prev,
            [name]: value
        }))
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        console.log("Registration data:", formData)
        
        try {
            // Custom registration API call that uses your firstName/lastName schema
            const response = await fetch('/api/auth/register', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    firstName: formData.firstName,
                    lastName: formData.lastName,
                    email: formData.email,
                    password: formData.password,
                }),
            })
            
            const result = await response.json()
            console.log(339, result)
            
            if (result.success) {
                // Redirect to dashboard or login
                window.location.href = '/dashboard'
            } else {
                console.error('Registration failed:', result.error)
            }
        } catch (err) {
            console.log(340, err)
        }
    }

    return (
        <div className="flex w-full items-center justify-center">
            <div className="w-full max-w-full p-0 sm:max-w-[450px] sm:p-4  rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 shadow-lg ">
                {/* Back Button */}
                <button 
                    onClick={onBack}
                    className="select-none justify-center whitespace-nowrap font-medium text-sm transition-all duration-200 ease-in-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 rounded-3xl underline-offset-4 hover:underline h-10 mt-2 flex cursor-pointer items-center gap-2 p-2 text-muted-foreground"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" color="currentColor" className="" type="rounded">
                        <path d="M4 12L20 12" stroke="currentColor"></path>
                        <path d="M8.99996 17C8.99996 17 4.00001 13.3176 4 12C3.99999 10.6824 9 7 9 7" stroke="currentColor"></path>
                    </svg>
                    <p className="text-sm">Back</p>
                </button>

                <div className="mx-auto flex min-w-[350px] max-w-[400px]">
                    <div className="w-full max-w-md">
                        {/* Header */}
                        <div className="flex-col p-6 flex space-y-1 text-left">
                            <div className="flex flex-col justify-center">
                                <div className="font-semibold text-2xl tracking-tight">Register with email</div>
                                <p className="mt-1 text-muted-foreground text-sm">Register using your email address.</p>
                            </div>
                        </div>

                        {/* Form */}
                        <form onSubmit={handleSubmit}>
                            <div className="p-6 pt-0 space-y-4">
                                {/* Name Fields */}
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="firstName">First Name</Label>
                                        <Input
                                            id="firstName"
                                            name="firstName"
                                            placeholder="First Name"
                                            value={formData.firstName}
                                            onChange={handleInputChange}
                                            required
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="lastName">Last Name</Label>
                                        <Input
                                            id="lastName"
                                            name="lastName"
                                            placeholder="Last Name"
                                            value={formData.lastName}
                                            onChange={handleInputChange}
                                            required
                                        />
                                    </div>
                                </div>

                                {/* Email Field */}
                                <div className="space-y-2">
                                    <Label htmlFor="email">Email</Label>
                                    <Input
                                        id="email"
                                        name="email"
                                        type="email"
                                        placeholder="Enter your email"
                                        value={formData.email}
                                        onChange={handleInputChange}
                                        required
                                    />
                                </div>

                                {/* Password Field */}
                                <div className="space-y-2">
                                    <Label htmlFor="password">Password</Label>
                                    <div className="relative">
                                        <Input
                                            id="password"
                                            name="password"
                                            type={showPassword ? "text" : "password"}
                                            placeholder="Enter your password"
                                            value={formData.password}
                                            onChange={handleInputChange}
                                            className="pr-10"
                                            required
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setShowPassword(!showPassword)}
                                            className="inline-flex select-none items-center justify-center gap-2 whitespace-nowrap font-medium transition-all duration-200 ease-in-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 hover:text-accent-foreground rounded-2xl text-xs absolute top-0 right-0 h-full px-3 py-2 hover:bg-transparent"
                                        >
                                            {showPassword ? (
                                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-eye h-4 w-4" aria-hidden="true">
                                                    <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"></path>
                                                    <circle cx="12" cy="12" r="3"></circle>
                                                </svg>
                                            ) : (
                                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-eye-off h-4 w-4" aria-hidden="true">
                                                    <path d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49"></path>
                                                    <path d="M14.084 14.158a3 3 0 0 1-4.242-4.242"></path>
                                                    <path d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143"></path>
                                                    <path d="m2 2 20 20"></path>
                                                </svg>
                                            )}
                                            <span className="sr-only">
                                                {showPassword ? "Hide password" : "Show password"}
                                            </span>
                                        </button>
                                    </div>
                                </div>

                                {/* Submit Button */}
                                <Button 
                                    type="submit"
                                    className="inline-flex select-none items-center justify-center gap-2 whitespace-nowrap font-medium text-sm transition-all duration-200 ease-in-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 rounded-3xl border border-primary/20 bg-gradient-to-b from-primary to-primary/95 shadow-lg shadow-primary/25 hover:from-primary/95 hover:to-primary/90 hover:shadow-primary/30 hover:shadow-xl h-10 px-6 py-2.5 w-full bg-primary text-primary-foreground hover:bg-primary/90"
                                >
                                    Create my account
                                </Button>
                            </div>
                        </form>

                        {/* Divider */}
                        <div data-orientation="horizontal" role="none" className="shrink-0 bg-border h-[1px] mx-auto w-3/4"></div>

                        {/* Login Link */}
                        <div className="flex flex-col items-center p-2 pb-4">
                            <div className="flex flex-row items-center">
                                <p className="text-gray-600 text-sm">Already have an account?</p>
                                <button 
                                    onClick={onLogin}
                                    className="select-none justify-center gap-2 whitespace-nowrap font-medium transition-all duration-200 ease-in-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 rounded-3xl text-sm underline-offset-4 hover:underline h-10 px-6 py-2.5 flex items-center text-muted-foreground hover:text-foreground"
                                    type="button"
                                >
                                    Login
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
