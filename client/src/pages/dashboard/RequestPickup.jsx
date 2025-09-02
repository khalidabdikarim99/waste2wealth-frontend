import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useAuth } from "../../hooks/useAuth";
import Navbar from "../../components/Navbar";
import Sidebar from "../../components/Sidebar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Send, Menu } from "lucide-react";
import { requestPickup } from "../../services/api";
import Swal from "sweetalert2";

export default function RequestPickup() {
  const { user } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const queryClient = useQueryClient();
  
  const [formData, setFormData] = useState({
    wasteType: "",
    weight: "",
    address: "",
    scheduledDate: "",
    timeSlot: "",
    notes: "",
  });
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [error, setError] = useState("");

  const wasteTypes = [
    { value: "plastic", label: "Plastic" },
    { value: "paper", label: "Paper" },
    { value: "metal", label: "Metal" },
    { value: "glass", label: "Glass" },
    { value: "electronic", label: "Electronic" },
    { value: "organic", label: "Organic" },
  ];

  const timeSlots = [
    { value: "morning", label: "Morning (8AM - 12PM)" },
    { value: "afternoon", label: "Afternoon (12PM - 4PM)" },
    { value: "evening", label: "Evening (4PM - 8PM)" },
  ];

  const pickupMutation = useMutation({
    mutationFn: requestPickup,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/pickup"] });
      setFormData({
        wasteType: "",
        weight: "",
        address: "",
        scheduledDate: "",
        timeSlot: "",
        notes: "",
      });
      setAcceptedTerms(false);
      setError("");
    },
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    if (error) setError("");
  };

  const handleSelectChange = (name, value) => {
    setFormData({
      ...formData,
      [name]: value,
    });
    if (error) setError("");
  };

  const validateForm = () => {
    if (!formData.wasteType) {
      setError("Please select a waste type");
      return false;
    }
    if (!formData.weight || formData.weight <= 0) {
      setError("Please enter a valid weight");
      return false;
    }
    if (!formData.address.trim()) {
      setError("Please enter a pickup address");
      return false;
    }
    if (!formData.scheduledDate) {
      setError("Please select a pickup date");
      return false;
    }
    if (!formData.timeSlot) {
      setError("Please select a time slot");
      return false;
    }
    if (!acceptedTerms) {
      setError("Please accept the terms and conditions");
      return false;
    }

    // Check if date is not in the past
    const selectedDate = new Date(formData.scheduledDate);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    if (selectedDate < today) {
      setError("Please select a future date");
      return false;
    }

    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    try {
      const result = await Swal.fire({
        title: "Confirm Pickup Request",
        html: `
          <div class="text-left">
            <p><strong>Waste Type:</strong> ${formData.wasteType}</p>
            <p><strong>Weight:</strong> ${formData.weight}kg</p>
            <p><strong>Date:</strong> ${formData.scheduledDate}</p>
            <p><strong>Time:</strong> ${timeSlots.find(t => t.value === formData.timeSlot)?.label}</p>
          </div>
        `,
        icon: "question",
        showCancelButton: true,
        confirmButtonColor: "hsl(142, 76%, 36%)",
        cancelButtonColor: "hsl(0, 84%, 60%)",
        confirmButtonText: "Yes, submit request!",
        cancelButtonText: "Cancel",
      });

      if (result.isConfirmed) {
        const submitData = {
          ...formData,
          userId: user.id,
          weight: parseInt(formData.weight),
          scheduledDate: new Date(formData.scheduledDate),
        };

        await pickupMutation.mutateAsync(submitData);

        await Swal.fire({
          title: "Request Submitted!",
          text: "Your pickup request has been submitted successfully. You will be notified when a collector is assigned.",
          icon: "success",
          confirmButtonColor: "hsl(142, 76%, 36%)",
          timer: 3000,
          timerProgressBar: true,
        });
      }
    } catch (error) {
      const message = error.response?.data?.message || "Failed to submit pickup request";
      setError(message);
      
      Swal.fire({
        title: "Submission Failed",
        text: message,
        icon: "error",
        confirmButtonColor: "hsl(142, 76%, 36%)",
      });
    }
  };

  // Set minimum date to today
  const today = new Date().toISOString().split('T')[0];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="flex">
        <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        
        <main className="flex-1 p-6 lg:p-8">
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden mb-4"
            onClick={() => setSidebarOpen(true)}
            data-testid="mobile-sidebar-toggle"
          >
            <Menu className="h-5 w-5" />
          </Button>

          <div className="max-w-2xl mx-auto">
            <Card data-testid="pickup-request-form">
              <CardHeader className="text-center">
                <CardTitle className="text-2xl font-bold">Request Pickup</CardTitle>
                <p className="text-muted-foreground">Schedule a waste collection from your location</p>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  {error && (
                    <Alert variant="destructive" data-testid="error-message">
                      <AlertDescription>{error}</AlertDescription>
                    </Alert>
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="wasteType">Waste Type</Label>
                      <Select 
                        value={formData.wasteType} 
                        onValueChange={(value) => handleSelectChange("wasteType", value)}
                      >
                        <SelectTrigger data-testid="select-waste-type">
                          <SelectValue placeholder="Select waste type" />
                        </SelectTrigger>
                        <SelectContent>
                          {wasteTypes.map((type) => (
                            <SelectItem key={type.value} value={type.value}>
                              {type.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="weight">Estimated Weight (kg)</Label>
                      <Input
                        id="weight"
                        name="weight"
                        type="number"
                        min="1"
                        step="0.1"
                        value={formData.weight}
                        onChange={handleChange}
                        placeholder="Enter weight"
                        data-testid="input-weight"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="address">Pickup Address</Label>
                    <Textarea
                      id="address"
                      name="address"
                      rows={3}
                      value={formData.address}
                      onChange={handleChange}
                      placeholder="Enter complete address with landmarks"
                      data-testid="input-address"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="scheduledDate">Preferred Date</Label>
                      <Input
                        id="scheduledDate"
                        name="scheduledDate"
                        type="date"
                        min={today}
                        value={formData.scheduledDate}
                        onChange={handleChange}
                        data-testid="input-date"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="timeSlot">Preferred Time</Label>
                      <Select 
                        value={formData.timeSlot} 
                        onValueChange={(value) => handleSelectChange("timeSlot", value)}
                      >
                        <SelectTrigger data-testid="select-time-slot">
                          <SelectValue placeholder="Select time slot" />
                        </SelectTrigger>
                        <SelectContent>
                          {timeSlots.map((slot) => (
                            <SelectItem key={slot.value} value={slot.value}>
                              {slot.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="notes">Additional Notes</Label>
                    <Textarea
                      id="notes"
                      name="notes"
                      rows={2}
                      value={formData.notes}
                      onChange={handleChange}
                      placeholder="Any special instructions or additional information"
                      data-testid="input-notes"
                    />
                  </div>

                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="terms"
                      checked={acceptedTerms}
                      onCheckedChange={setAcceptedTerms}
                      data-testid="checkbox-terms"
                    />
                    <Label htmlFor="terms" className="text-sm">
                      I agree to the{" "}
                      <a href="/terms" className="text-primary hover:underline">
                        Terms of Service
                      </a>{" "}
                      and{" "}
                      <a href="/privacy" className="text-primary hover:underline">
                        Privacy Policy
                      </a>
                    </Label>
                  </div>

                  <Button
                    type="submit"
                    className="w-full"
                    disabled={pickupMutation.isPending}
                    data-testid="submit-button"
                  >
                    {pickupMutation.isPending ? (
                      "Submitting..."
                    ) : (
                      <>
                        <Send className="h-4 w-4 mr-2" />
                        Submit Request
                      </>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </div>
  );
}
