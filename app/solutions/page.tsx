"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Users,
  CheckCircle2,
  Loader2,
  Mail,
  Building2,
} from "lucide-react"
import { createClient } from "@/lib/supabase/client"
import { PremiumSiteFooter } from "@/components/premium-site-footer"
import { PremiumSiteHeader } from "@/components/premium-site-header"
import { SiteBrand } from "@/components/site-brand"

const SERVICE_TYPES = [
  { value: "ppc", label: "PPC Management" },
  { value: "listing", label: "Listing Optimization" },
  { value: "supply_chain", label: "Supply Chain" },
  { value: "brand_protection", label: "Brand Protection" },
  { value: "account_management", label: "Account Management" },
  { value: "international", label: "International Expansion" },
  { value: "creative", label: "Creative/Photography" },
]

export default function SolutionsPage() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitSuccess, setSubmitSuccess] = useState(false)

  // Partner directory modals
  const [listingModalOpen, setListingModalOpen] = useState(false)
  const [partnerModalOpen, setPartnerModalOpen] = useState(false)
  
  // Form state
  const [formData, setFormData] = useState({
    email: "",
    name: "",
    companyName: "",
    annualRevenue: "",
    primaryMarketplace: "",
    helpNeeded: [] as string[],
    referralSource: "",
    serviceTypeNeeded: "",
  })

  const supabase = createClient()

  const handlePartnerDirectorySubmit = async (type: "listing" | "recommendation") => {
    if (!formData.email) return

    setIsSubmitting(true)
    try {
      const { error } = await supabase.from("leads").insert({
        email: formData.email,
        name: formData.name || "Not provided",
        company_name: formData.companyName || "Not provided",
        annual_revenue: formData.annualRevenue || "under_500k",
        primary_marketplace: formData.primaryMarketplace || "other",
        help_needed: formData.serviceTypeNeeded ? [formData.serviceTypeNeeded] : [],
        referral_source: "other",
        lead_source: type === "listing" ? "partner_directory_listing" : "partner_recommendation",
        solution_interest: type,
        is_high_priority: false,
      })

      if (error) throw error

      setSubmitSuccess(true)
      setFormData({
        email: "",
        name: "",
        companyName: "",
        annualRevenue: "",
        primaryMarketplace: "",
        helpNeeded: [],
        referralSource: "",
        serviceTypeNeeded: "",
      })
    } catch (error) {
      console.error("Error submitting:", error)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,rgba(56,189,248,0.14),transparent_18%),radial-gradient(circle_at_top_right,rgba(217,70,239,0.12),transparent_16%),linear-gradient(180deg,rgba(248,250,252,0.92),rgba(255,255,255,0.84)_18%,transparent_32%)] bg-background">
      <PremiumSiteHeader active="solutions" deskLabel="Solutions Desk" />

      {/* Hero Section */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-muted/50 to-background">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-6 text-balance">
            Solutions for Marketplace Sellers
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-balance">
            Request an introduction to an agency or service partner, or ask to be listed when the directory opens.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 py-12 space-y-16">
        
        {/* Section 4: Partner & Agency Directory */}
        <section>
          <div className="flex items-center gap-2 mb-6">
            <Users className="h-6 w-6 text-primary" />
            <h2 className="text-2xl font-bold">Partner & Agency Directory</h2>
            <Badge variant="outline" className="ml-2">Coming Soon</Badge>
          </div>
          
          <Card className="p-6 md:p-8 bg-muted/30">
            <div className="text-center max-w-2xl mx-auto mb-8">
              <Building2 className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-2">Find Trusted Partners for Your Business</h3>
              <p className="text-muted-foreground">
                We're building the most comprehensive directory of e-commerce service partners—agencies, consultants, and service providers vetted by the community.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {/* Want to be listed */}
              <Card className="p-6 border-dashed">
                <h4 className="font-semibold mb-2">Want to be listed?</h4>
                <p className="text-sm text-muted-foreground mb-4">
                  If you're an agency or service provider, join our directory to connect with brands looking for your expertise.
                </p>
                <Button variant="outline" className="w-full" onClick={() => {
                  setSubmitSuccess(false)
                  setListingModalOpen(true)
                }}>
                  <Mail className="h-4 w-4 mr-2" />
                  Get Notified When We Launch
                </Button>
              </Card>

              {/* Looking for a partner */}
              <Card className="p-6 border-dashed">
                <h4 className="font-semibold mb-2">Looking for a partner recommendation?</h4>
                <p className="text-sm text-muted-foreground mb-4">
                  Tell us what you need and we'll connect you with trusted partners from our network.
                </p>
                <Button variant="outline" className="w-full" onClick={() => {
                  setSubmitSuccess(false)
                  setPartnerModalOpen(true)
                }}>
                  <Users className="h-4 w-4 mr-2" />
                  Request a Recommendation
                </Button>
              </Card>
            </div>
          </Card>
        </section>

      </main>

      {/* Footer */}
      <footer className="border-t py-12 mt-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <SiteBrand href="/" logoClassName="h-10" iconClassName="h-8 w-8" />
            <p className="text-sm text-muted-foreground">
              Your source for e-commerce industry intelligence
            </p>
          </div>
        </div>
      </footer>

      {/* Listing Request Modal */}
      <Dialog open={listingModalOpen} onOpenChange={setListingModalOpen}>
        <DialogContent className="sm:max-w-md">
          {submitSuccess ? (
            <div className="text-center py-8">
              <div className="h-16 w-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 className="h-8 w-8 text-green-600" />
              </div>
              <DialogTitle className="text-xl mb-2">You're on the List!</DialogTitle>
              <DialogDescription>
                We'll notify you as soon as the Partner Directory launches.
              </DialogDescription>
              <Button className="mt-6" onClick={() => setListingModalOpen(false)}>
                Close
              </Button>
            </div>
          ) : (
            <>
              <DialogHeader>
                <DialogTitle>Join the Partner Directory</DialogTitle>
                <DialogDescription>
                  Enter your email to get notified when we launch the directory.
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label htmlFor="listing-email">Email *</Label>
                  <Input
                    id="listing-email"
                    type="email"
                    placeholder="you@agency.com"
                    value={formData.email}
                    onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="listing-company">Company Name</Label>
                  <Input
                    id="listing-company"
                    placeholder="Your agency or company"
                    value={formData.companyName}
                    onChange={(e) => setFormData(prev => ({ ...prev, companyName: e.target.value }))}
                  />
                </div>
                <Button 
                  className="w-full" 
                  onClick={() => handlePartnerDirectorySubmit("listing")}
                  disabled={!formData.email || isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Submitting...
                    </>
                  ) : (
                    "Notify Me"
                  )}
                </Button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* Partner Recommendation Modal */}
      <Dialog open={partnerModalOpen} onOpenChange={setPartnerModalOpen}>
        <DialogContent className="sm:max-w-md">
          {submitSuccess ? (
            <div className="text-center py-8">
              <div className="h-16 w-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 className="h-8 w-8 text-green-600" />
              </div>
              <DialogTitle className="text-xl mb-2">Request Received!</DialogTitle>
              <DialogDescription>
                We'll review your needs and send you partner recommendations within 2-3 business days.
              </DialogDescription>
              <Button className="mt-6" onClick={() => setPartnerModalOpen(false)}>
                Close
              </Button>
            </div>
          ) : (
            <>
              <DialogHeader>
                <DialogTitle>Request a Partner Recommendation</DialogTitle>
                <DialogDescription>
                  Tell us what you're looking for and we'll connect you with the right partners.
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label htmlFor="partner-email">Email *</Label>
                  <Input
                    id="partner-email"
                    type="email"
                    placeholder="you@company.com"
                    value={formData.email}
                    onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="partner-company">Company Name</Label>
                  <Input
                    id="partner-company"
                    placeholder="Your company"
                    value={formData.companyName}
                    onChange={(e) => setFormData(prev => ({ ...prev, companyName: e.target.value }))}
                  />
                </div>
                <div className="space-y-2">
                  <Label>What type of service do you need?</Label>
                  <Select
                    value={formData.serviceTypeNeeded}
                    onValueChange={(value) => setFormData(prev => ({ ...prev, serviceTypeNeeded: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select service type" />
                    </SelectTrigger>
                    <SelectContent>
                      {SERVICE_TYPES.map((opt) => (
                        <SelectItem key={opt.value} value={opt.value}>{opt.label}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <Button 
                  className="w-full" 
                  onClick={() => handlePartnerDirectorySubmit("recommendation")}
                  disabled={!formData.email || isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Submitting...
                    </>
                  ) : (
                    "Submit Request"
                  )}
                </Button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      <PremiumSiteFooter />
    </div>
  )
}
