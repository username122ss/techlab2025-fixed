"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Server, Shield, Users, Database, Network, Settings } from "lucide-react"

export default function Home() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    element?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <div className="min-h-screen bg-slate-900 text-white">
      {/* Navbar */}
      <nav className="fixed top-0 w-full bg-slate-900/95 backdrop-blur-sm border-b border-slate-800 z-50">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Server className="h-8 w-8 text-blue-400" />
              <span className="text-xl font-bold">AD Home Lab</span>
            </div>
            <div className="flex space-x-4">
              <Button variant="ghost" onClick={() => scrollToSection("home")} className="text-slate-300 hover:text-white hover:bg-slate-800">Home</Button>
              <Button variant="ghost" onClick={() => scrollToSection("lab-setup")} className="text-slate-300 hover:text-white hover:bg-slate-800">Lab Setup</Button>
              <Button variant="ghost" onClick={() => scrollToSection("documentation")} className="text-slate-300 hover:text-white hover:bg-slate-800">Documentation</Button>
              <Button variant="ghost" onClick={() => scrollToSection("contact")} className="text-slate-300 hover:text-white hover:bg-slate-800">Contact</Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-20 pb-16 px-6">
        <div className="container mx-auto text-center">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-blue-400 via-purple-400 to-blue-600 bg-clip-text text-transparent">
              Active Directory
            </h1>
            <h2 className="text-3xl md:text-4xl font-semibold mb-8 text-slate-300">Home Lab Environment</h2>
            <p className="text-xl text-slate-400 mb-12 leading-relaxed">
              Professional Active Directory infrastructure for learning, testing, and development. 
              Build your skills with enterprise-grade directory services in a controlled environment.
            </p>

            <Card className="bg-slate-800/50 border-slate-700 mb-12 max-w-2xl mx-auto">
              <CardHeader>
                <CardTitle className="text-2xl text-blue-400 flex items-center justify-center gap-2">
                  <Network className="h-6 w-6" />
                  Domain Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-left space-y-3">
                  <div className="flex justify-between items-center p-3 bg-slate-700/50 rounded-lg">
                    <span className="text-slate-300">Domain Name:</span>
                    <Badge variant="outline" className="text-blue-400 border-blue-400">[Your Domain Here]</Badge>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-slate-700/50 rounded-lg">
                    <span className="text-slate-300">Domain Controller:</span>
                    <Badge variant="outline" className="text-green-400 border-green-400">[DC IP Address]</Badge>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-slate-700/50 rounded-lg">
                    <span className="text-slate-300">Forest Level:</span>
                    <Badge variant="outline" className="text-purple-400 border-purple-400">[Forest Level]</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="flex flex-wrap gap-4 justify-center">
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3" onClick={() => scrollToSection("lab-setup")}>
                Explore Lab Setup
              </Button>
              <Button size="lg" variant="outline" className="border-slate-600 text-slate-300 hover:bg-slate-800 px-8 py-3" onClick={() => scrollToSection("documentation")}>
                View Documentation
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Lab Setup */}
      <section id="lab-setup" className="py-16 px-6 bg-slate-800/30">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12 text-blue-400">Lab Infrastructure</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="bg-slate-800/50 border-slate-700 hover:bg-slate-800/70 transition-colors">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-blue-400"><Server className="h-6 w-6" />Domain Controller</CardTitle>
                <CardDescription className="text-slate-400">Primary AD DS server managing authentication and directory services</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-slate-300">
                  <li>• Windows Server 2022</li>
                  <li>• DNS & DHCP Services</li>
                  <li>• Group Policy Management</li>
                  <li>• Certificate Services</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/50 border-slate-700 hover:bg-slate-800/70 transition-colors">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-green-400"><Users className="h-6 w-6" />User Management</CardTitle>
                <CardDescription className="text-slate-400">Comprehensive user and group administration</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-slate-300">
                  <li>• Organizational Units</li>
                  <li>• Security Groups</li>
                  <li>• User Accounts</li>
                  <li>• Permission Management</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/50 border-slate-700 hover:bg-slate-800/70 transition-colors">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-purple-400"><Shield className="h-6 w-6" />Security Features</CardTitle>
                <CardDescription className="text-slate-400">Enterprise security policies and controls</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-slate-300">
                  <li>• Kerberos Authentication</li>
                  <li>• LDAP Secure Access</li>
                  <li>• Password Policies</li>
                  <li>• Audit Logging</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Documentation */}
      <section id="documentation" className="py-16 px-6">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12 text-blue-400">Documentation & Resources</h2>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <Card className="bg-slate-800/50 border-slate-700">
              <CardHeader><CardTitle className="flex items-center gap-2 text-yellow-400"><Database className="h-6 w-6" />Setup Guides</CardTitle></CardHeader>
              <CardContent className="space-y-3">
                <Button variant="ghost" className="w-full justify-start text-slate-300 hover:text-white hover:bg-slate-700">Initial Domain Setup</Button>
                <Button variant="ghost" className="w-full justify-start text-slate-300 hover:text-white hover:bg-slate-700">DNS Configuration</Button>
                <Button variant="ghost" className="w-full justify-start text-slate-300 hover:text-white hover:bg-slate-700">Group Policy Setup</Button>
                <Button variant="ghost" className="w-full justify-start text-slate-300 hover:text-white hover:bg-slate-700">User Account Management</Button>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/50 border-slate-700">
              <CardHeader><CardTitle className="flex items-center gap-2 text-orange-400"><Settings className="h-6 w-6" />Advanced Topics</CardTitle></CardHeader>
              <CardContent className="space-y-3">
                <Button variant="ghost" className="w-full justify-start text-slate-300 hover:text-white hover:bg-slate-700">Forest & Domain Trusts</Button>
                <Button variant="ghost" className="w-full justify-start text-slate-300 hover:text-white hover:bg-slate-700">ADFS Configuration</Button>
                <Button variant="ghost" className="w-full justify-start text-slate-300 hover:text-white hover:bg-slate-700">PowerShell Automation</Button>
                <Button variant="ghost" className="w-full justify-start text-slate-300 hover:text-white hover:bg-slate-700">Backup & Recovery</Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-16 px-6 bg-slate-800/30">
        <div className="container mx-auto text-center">
          <h2 className="text-4xl font-bold mb-8 text-blue-400">Get In Touch</h2>
          <p className="text-xl text-slate-400 mb-8 max-w-2xl mx-auto">
            Questions about the lab setup? Need help with Active Directory configuration? 
            Feel free to reach out for assistance.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Button size="lg" className="bg-blue-600 hover:bg-blue-700">Email Support</Button>
            <Button size="lg" variant="outline" className="border-slate-600 text-slate-300 hover:bg-slate-800">Documentation</Button>
            <Button size="lg" variant="outline" className="border-slate-600 text-slate-300 hover:bg-slate-800">Community Forum</Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-slate-800">
        <div className="container mx-auto text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <Server className="h-6 w-6 text-blue-400" />
            <span className="text-lg font-semibold">Active Directory Home Lab</span>
          </div>
          <p className="text-slate-400">© 2024 AD Home Lab. Built for learning and development purposes.</p>
        </div>
      </footer>
    </div>
  )
}
