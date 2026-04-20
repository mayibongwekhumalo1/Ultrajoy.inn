import { useState } from "react";
import { useParams, useSearchParams, useNavigate } from "react-router";
import { Check, CreditCard, Lock } from "lucide-react";

const STEPS = [
  { number: 1, label: "Details" },
  { number: 2, label: "Information" },
  { number: 3, label: "Payment" },
  { number: 4, label: "Confirmation" },
];

export function Booking() {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);

  // Form data
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    specialRequests: "",
    cardNumber: "",
    cardExpiry: "",
    cardCvv: "",
    cardName: "",
  });

  const service = searchParams.get("service");
  const date = searchParams.get("date");
  const guests = searchParams.get("guests");

  const handleNext = () => {
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1);
    } else {
      // Complete booking
      navigate("/");
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const updateFormData = (field: string, value: string) => {
    setFormData({ ...formData, [field]: value });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-primary/5 py-6 sm:py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Progress Steps */}
        <div className="mb-6 sm:mb-8">
          <div className="flex items-center justify-between">
            {STEPS.map((step, index) => (
              <div key={step.number} className="flex items-center flex-1">
                <div className="flex flex-col items-center flex-1">
                  <div
                    className={`w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl flex items-center justify-center border-2 transition-all ${
                      currentStep >= step.number
                        ? "bg-gradient-to-br from-primary to-accent border-primary text-white shadow-lg scale-110"
                        : "bg-white border-border text-muted-foreground"
                    }`}
                  >
                    {currentStep > step.number ? (
                      <Check className="w-5 h-5 sm:w-6 sm:h-6" />
                    ) : (
                      <span className="font-bold text-sm sm:text-base">{step.number}</span>
                    )}
                  </div>
                  <span
                    className={`text-xs sm:text-sm mt-2 font-semibold hidden sm:block ${
                      currentStep >= step.number ? "text-primary" : "text-muted-foreground"
                    }`}
                  >
                    {step.label}
                  </span>
                </div>
                {index < STEPS.length - 1 && (
                  <div
                    className={`h-0.5 sm:h-1 flex-1 transition-all rounded-full ${
                      currentStep > step.number ? "bg-gradient-to-r from-primary to-accent" : "bg-border"
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <div className="bg-white border border-border rounded-2xl p-6 md:p-8 shadow-lg">
              {/* Step 1: Details */}
              {currentStep === 1 && (
                <div>
                  <h2 className="text-2xl font-bold mb-6">Booking Details</h2>
                  <div className="space-y-4">
                    <div className="bg-muted/50 rounded-lg p-4">
                      <p className="text-sm text-muted-foreground mb-1">Service</p>
                      <p className="font-semibold">Full Day Big Five Safari</p>
                    </div>
                    <div className="bg-muted/50 rounded-lg p-4">
                      <p className="text-sm text-muted-foreground mb-1">Date</p>
                      <p className="font-semibold">{date || "Not selected"}</p>
                    </div>
                    <div className="bg-muted/50 rounded-lg p-4">
                      <p className="text-sm text-muted-foreground mb-1">Guests</p>
                      <p className="font-semibold">
                        {guests || 0} {guests === "1" ? "guest" : "guests"}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Step 2: Information */}
              {currentStep === 2 && (
                <div>
                  <h2 className="text-2xl font-bold mb-6">Contact Information</h2>
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-semibold mb-2">First Name *</label>
                        <input
                          type="text"
                          value={formData.firstName}
                          onChange={(e) => updateFormData("firstName", e.target.value)}
                          className="w-full px-4 py-2 border border-border rounded-lg bg-input-background"
                          placeholder="John"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold mb-2">Last Name *</label>
                        <input
                          type="text"
                          value={formData.lastName}
                          onChange={(e) => updateFormData("lastName", e.target.value)}
                          className="w-full px-4 py-2 border border-border rounded-lg bg-input-background"
                          placeholder="Doe"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold mb-2">Email Address *</label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => updateFormData("email", e.target.value)}
                        className="w-full px-4 py-2 border border-border rounded-lg bg-input-background"
                        placeholder="john.doe@example.com"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold mb-2">Phone Number *</label>
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => updateFormData("phone", e.target.value)}
                        className="w-full px-4 py-2 border border-border rounded-lg bg-input-background"
                        placeholder="+1 (555) 123-4567"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold mb-2">Special Requests (Optional)</label>
                      <textarea
                        value={formData.specialRequests}
                        onChange={(e) => updateFormData("specialRequests", e.target.value)}
                        className="w-full px-4 py-2 border border-border rounded-lg bg-input-background resize-none"
                        rows={4}
                        placeholder="Any dietary restrictions, accessibility needs, or special requests..."
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Step 3: Payment */}
              {currentStep === 3 && (
                <div>
                  <h2 className="text-2xl font-bold mb-6">Payment Information</h2>
                  <div className="bg-muted/50 border border-border rounded-lg p-4 mb-6 flex items-start gap-3">
                    <Lock className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-semibold mb-1">Secure Payment</p>
                      <p className="text-xs text-muted-foreground">
                        Your payment information is encrypted and secure
                      </p>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-semibold mb-2">Card Number *</label>
                      <div className="relative">
                        <input
                          type="text"
                          value={formData.cardNumber}
                          onChange={(e) => updateFormData("cardNumber", e.target.value)}
                          className="w-full px-4 py-2 border border-border rounded-lg bg-input-background pr-12"
                          placeholder="1234 5678 9012 3456"
                          maxLength={19}
                        />
                        <CreditCard className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-semibold mb-2">Expiry Date *</label>
                        <input
                          type="text"
                          value={formData.cardExpiry}
                          onChange={(e) => updateFormData("cardExpiry", e.target.value)}
                          className="w-full px-4 py-2 border border-border rounded-lg bg-input-background"
                          placeholder="MM/YY"
                          maxLength={5}
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold mb-2">CVV *</label>
                        <input
                          type="text"
                          value={formData.cardCvv}
                          onChange={(e) => updateFormData("cardCvv", e.target.value)}
                          className="w-full px-4 py-2 border border-border rounded-lg bg-input-background"
                          placeholder="123"
                          maxLength={4}
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold mb-2">Cardholder Name *</label>
                      <input
                        type="text"
                        value={formData.cardName}
                        onChange={(e) => updateFormData("cardName", e.target.value)}
                        className="w-full px-4 py-2 border border-border rounded-lg bg-input-background"
                        placeholder="John Doe"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Step 4: Confirmation */}
              {currentStep === 4 && (
                <div className="text-center py-8">
                  <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                    <Check className="w-10 h-10 text-primary" />
                  </div>
                  <h2 className="text-2xl font-bold mb-4">Booking Confirmed!</h2>
                  <p className="text-muted-foreground mb-8 max-w-md mx-auto">
                    Thank you for your booking. We've sent a confirmation email to {formData.email || "your email address"}.
                  </p>
                  <div className="bg-muted/50 rounded-lg p-6 max-w-md mx-auto text-left">
                    <h3 className="font-semibold mb-4">Booking Summary</h3>
                    <div className="space-y-3 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Booking ID:</span>
                        <span className="font-semibold">UB-{Date.now().toString().slice(-8)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Service:</span>
                        <span className="font-semibold">Full Day Safari</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Date:</span>
                        <span className="font-semibold">{date}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Guests:</span>
                        <span className="font-semibold">{guests}</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Navigation Buttons */}
              <div className="flex items-center justify-between mt-8 pt-6 border-t border-border">
                <button
                  onClick={handleBack}
                  disabled={currentStep === 1}
                  className="px-6 py-2 border border-border rounded-lg hover:bg-muted transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Back
                </button>
                <button
                  onClick={handleNext}
                  className="px-8 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
                >
                  {currentStep === 4 ? "Done" : currentStep === 3 ? "Confirm & Pay" : "Continue"}
                </button>
              </div>
            </div>
          </div>

          {/* Summary Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-card border border-border rounded-xl p-6 sticky top-24">
              <h3 className="text-lg font-bold mb-4">Booking Summary</h3>
              <div className="space-y-3 text-sm mb-6">
                <div>
                  <p className="text-muted-foreground mb-1">Provider</p>
                  <p className="font-semibold">Serengeti Safari Experts</p>
                </div>
                <div>
                  <p className="text-muted-foreground mb-1">Service</p>
                  <p className="font-semibold">Full Day Big Five Safari</p>
                </div>
                <div>
                  <p className="text-muted-foreground mb-1">Date</p>
                  <p className="font-semibold">{date || "Not selected"}</p>
                </div>
                <div>
                  <p className="text-muted-foreground mb-1">Guests</p>
                  <p className="font-semibold">{guests || 0}</p>
                </div>
              </div>
              <div className="border-t border-border pt-4">
                <div className="flex justify-between mb-2">
                  <span className="text-sm text-muted-foreground">Service Fee</span>
                  <span className="font-semibold">${(Number(guests) || 0) * 250}</span>
                </div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm text-muted-foreground">Platform Fee</span>
                  <span className="font-semibold">$25</span>
                </div>
                <div className="border-t border-border pt-3 mt-3 flex justify-between">
                  <span className="font-semibold">Total</span>
                  <span className="text-xl font-bold text-primary">
                    ${(Number(guests) || 0) * 250 + 25}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}