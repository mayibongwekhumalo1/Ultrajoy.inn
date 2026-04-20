import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Textarea } from "../components/ui/textarea";
import { Label } from "../components/ui/label";
import { Avatar, AvatarFallback, AvatarImage } from "../components/ui/avatar";
import { Badge } from "../components/ui/badge";
import { Separator } from "../components/ui/separator";
import { Switch } from "../components/ui/switch";
import {
  Camera,
  MapPin,
  Globe,
  Award,
  Languages,
  Save,
  Upload,
  X,
  Plus,
} from "lucide-react";
import { toast } from "sonner";

export function GuideProfileSettings() {
  const [profileImage, setProfileImage] = useState(
    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop"
  );
  const [coverImage, setCoverImage] = useState(
    "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=1200&h=400&fit=crop"
  );
  const [fullName, setFullName] = useState("John Doe");
  const [bio, setBio] = useState(
    "Passionate safari guide with 10+ years of experience in East African wildlife conservation and tourism. Specialized in Big Five safaris and photography tours."
  );
  const [location, setLocation] = useState("Arusha, Tanzania");
  const [yearsExperience, setYearsExperience] = useState("10");
  const [languages, setLanguages] = useState(["English", "Swahili", "Spanish"]);
  const [newLanguage, setNewLanguage] = useState("");
  const [certifications, setCertifications] = useState([
    "Licensed Safari Guide - Tanzania Tourism Board",
    "Wildlife First Aid Certification",
    "Advanced Safari Photography Instructor",
  ]);
  const [newCertification, setNewCertification] = useState("");
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [bookingAlerts, setBookingAlerts] = useState(true);
  const [messageAlerts, setMessageAlerts] = useState(true);
  const [reviewAlerts, setReviewAlerts] = useState(true);

  const handleSaveProfile = () => {
    console.log("Save profile");
    toast.success("Profile updated successfully!");
  };

  const addLanguage = () => {
    if (newLanguage.trim()) {
      setLanguages([...languages, newLanguage.trim()]);
      setNewLanguage("");
    }
  };

  const removeLanguage = (index: number) => {
    setLanguages(languages.filter((_, i) => i !== index));
  };

  const addCertification = () => {
    if (newCertification.trim()) {
      setCertifications([...certifications, newCertification.trim()]);
      setNewCertification("");
    }
  };

  const removeCertification = (index: number) => {
    setCertifications(certifications.filter((_, i) => i !== index));
  };

  return (
    <div className="space-y-6 pb-24 lg:pb-8">
      {/* Header */}
      <div className="px-4 sm:px-0">
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-2">Profile Settings</h1>
        <p className="text-sm sm:text-base text-gray-600">Manage your public profile and preferences</p>
      </div>

      {/* Cover Image */}
      <Card>
        <CardContent className="p-0">
          <div className="relative h-40 sm:h-48 lg:h-64 bg-gray-100 overflow-hidden">
            <img
              src={coverImage}
              alt="Cover"
              className="w-full h-full object-cover"
            />
            <Button
              className="absolute bottom-3 right-3 sm:bottom-4 sm:right-4 bg-white/90 hover:bg-white text-gray-900 min-h-[44px] sm:min-h-[48px] px-3 sm:px-4"
              size="sm"
            >
              <Camera className="w-4 h-4 mr-2" />
              <span className="hidden sm:inline">Change Cover</span>
              <span className="sm:hidden">Cover</span>
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Profile Picture & Basic Info */}
      <Card>
        <CardHeader className="p-4 sm:p-6">
          <CardTitle className="text-lg sm:text-xl">Profile Information</CardTitle>
          <CardDescription className="text-sm">Update your profile picture and basic details</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6 p-4 sm:p-6">
          {/* Profile Picture */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6">
            <Avatar className="w-20 h-20 sm:w-24 sm:h-24">
              <AvatarImage src={profileImage} />
              <AvatarFallback>JD</AvatarFallback>
            </Avatar>
            <div className="flex-1 w-full sm:w-auto">
              <p className="font-medium mb-2 sm:mb-3">Profile Photo</p>
              <div className="flex flex-col sm:flex-row gap-2">
                <Button variant="outline" className="min-h-[44px] sm:min-h-[48px] w-full sm:w-auto">
                  <Upload className="w-4 h-4 mr-2" />
                  Upload New
                </Button>
                <Button variant="outline" className="min-h-[44px] sm:min-h-[48px] text-red-600 w-full sm:w-auto">
                  Remove
                </Button>
              </div>
            </div>
          </div>

          <Separator />

          {/* Full Name */}
          <div className="space-y-2">
            <Label htmlFor="fullName">Full Name</Label>
            <Input
              id="fullName"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="h-12"
            />
          </div>

          {/* Bio */}
          <div className="space-y-2">
            <Label htmlFor="bio">Bio</Label>
            <Textarea
              id="bio"
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              rows={4}
              placeholder="Tell travelers about yourself..."
              className="resize-none"
            />
            <p className="text-xs text-gray-500">{bio.length}/500 characters</p>
          </div>

          {/* Location */}
          <div className="space-y-2">
            <Label htmlFor="location">Location</Label>
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                id="location"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="pl-10 h-12"
                placeholder="City, Country"
              />
            </div>
          </div>

          {/* Years of Experience */}
          <div className="space-y-2">
            <Label htmlFor="experience">Years of Experience</Label>
            <Input
              id="experience"
              type="number"
              value={yearsExperience}
              onChange={(e) => setYearsExperience(e.target.value)}
              placeholder="10"
              className="h-12"
            />
          </div>
        </CardContent>
      </Card>

      {/* Languages */}
      <Card>
        <CardHeader className="p-4 sm:p-6">
          <div className="flex items-center gap-2">
            <Languages className="w-5 h-5 text-[#E67E22]" />
            <CardTitle className="text-lg sm:text-xl">Languages</CardTitle>
          </div>
          <CardDescription className="text-sm">Languages you can communicate in</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4 p-4 sm:p-6">
          <div className="flex flex-wrap gap-2">
            {languages.map((language, index) => (
              <Badge
                key={index}
                variant="secondary"
                className="px-3 py-2 text-sm flex items-center gap-2 min-h-[36px]"
              >
                <Globe className="w-3 h-3 flex-shrink-0" />
                <span>{language}</span>
                <button
                  onClick={() => removeLanguage(index)}
                  className="hover:text-red-600 min-h-[24px] min-w-[24px] flex items-center justify-center"
                  aria-label={`Remove ${language}`}
                >
                  <X className="w-3 h-3" />
                </button>
              </Badge>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-2">
            <Input
              value={newLanguage}
              onChange={(e) => setNewLanguage(e.target.value)}
              placeholder="Add a language..."
              onKeyPress={(e) => e.key === "Enter" && addLanguage()}
              className="flex-1 h-12"
            />
            <Button
              onClick={addLanguage}
              variant="outline"
              className="min-h-[48px] w-full sm:w-auto sm:flex-shrink-0"
            >
              <Plus className="w-4 h-4 mr-2" />
              Add
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Certifications */}
      <Card>
        <CardHeader className="p-4 sm:p-6">
          <div className="flex items-center gap-2">
            <Award className="w-5 h-5 text-[#E67E22]" />
            <CardTitle className="text-lg sm:text-xl">Certifications & Qualifications</CardTitle>
          </div>
          <CardDescription className="text-sm">Your professional certifications</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4 p-4 sm:p-6">
          <div className="space-y-2">
            {certifications.map((cert, index) => (
              <div
                key={index}
                className="flex items-start sm:items-center justify-between gap-3 p-3 sm:p-4 bg-gray-50 rounded-lg min-h-[56px]"
              >
                <div className="flex items-start sm:items-center gap-2 flex-1 min-w-0">
                  <Award className="w-4 h-4 text-[#E67E22] flex-shrink-0 mt-0.5 sm:mt-0" />
                  <span className="text-sm break-words">{cert}</span>
                </div>
                <button
                  onClick={() => removeCertification(index)}
                  className="text-red-600 hover:text-red-700 min-h-[44px] min-w-[44px] flex items-center justify-center flex-shrink-0"
                  aria-label={`Remove certification: ${cert}`}
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>

          <div className="space-y-2">
            <Textarea
              value={newCertification}
              onChange={(e) => setNewCertification(e.target.value)}
              placeholder="Add a certification or qualification..."
              rows={2}
              className="resize-none"
            />
            <Button
              onClick={addCertification}
              variant="outline"
              className="w-full min-h-[48px]"
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Certification
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Notification Settings */}
      <Card>
        <CardHeader className="p-4 sm:p-6">
          <CardTitle className="text-lg sm:text-xl">Notification Preferences</CardTitle>
          <CardDescription className="text-sm">Manage how you receive notifications</CardDescription>
        </CardHeader>
        <CardContent className="space-y-5 sm:space-y-6 p-4 sm:p-6">
          <div className="flex items-start sm:items-center justify-between gap-3 min-h-[44px]">
            <div className="flex-1">
              <p className="font-medium text-sm sm:text-base">Email Notifications</p>
              <p className="text-xs sm:text-sm text-gray-600 mt-0.5">Receive email updates</p>
            </div>
            <Switch
              checked={emailNotifications}
              onCheckedChange={setEmailNotifications}
              className="flex-shrink-0"
            />
          </div>

          <Separator />

          <div className="flex items-start sm:items-center justify-between gap-3 min-h-[44px]">
            <div className="flex-1">
              <p className="font-medium text-sm sm:text-base">New Booking Alerts</p>
              <p className="text-xs sm:text-sm text-gray-600 mt-0.5">Get notified of new bookings</p>
            </div>
            <Switch
              checked={bookingAlerts}
              onCheckedChange={setBookingAlerts}
              className="flex-shrink-0"
            />
          </div>

          <Separator />

          <div className="flex items-start sm:items-center justify-between gap-3 min-h-[44px]">
            <div className="flex-1">
              <p className="font-medium text-sm sm:text-base">Message Notifications</p>
              <p className="text-xs sm:text-sm text-gray-600 mt-0.5">Alerts for new messages</p>
            </div>
            <Switch
              checked={messageAlerts}
              onCheckedChange={setMessageAlerts}
              className="flex-shrink-0"
            />
          </div>

          <Separator />

          <div className="flex items-start sm:items-center justify-between gap-3 min-h-[44px]">
            <div className="flex-1">
              <p className="font-medium text-sm sm:text-base">Review Notifications</p>
              <p className="text-xs sm:text-sm text-gray-600 mt-0.5">Get notified of new reviews</p>
            </div>
            <Switch
              checked={reviewAlerts}
              onCheckedChange={setReviewAlerts}
              className="flex-shrink-0"
            />
          </div>
        </CardContent>
      </Card>

      {/* Save Button - Fixed on mobile, normal on desktop */}
      <div className="fixed bottom-0 left-0 right-0 lg:relative bg-white border-t lg:border-t-0 p-4 lg:p-0 z-40 lg:z-auto shadow-lg lg:shadow-none">
        <div className="flex flex-col-reverse sm:flex-row justify-end gap-3 max-w-7xl mx-auto">
          <Button 
            variant="outline" 
            className="min-h-[48px] sm:min-h-[44px] w-full sm:w-auto"
          >
            Cancel
          </Button>
          <Button
            onClick={handleSaveProfile}
            className="bg-[#E67E22] hover:bg-[#D35400] min-h-[52px] sm:min-h-[48px] w-full sm:w-auto"
          >
            <Save className="w-4 h-4 mr-2" />
            Save Changes
          </Button>
        </div>
      </div>
    </div>
  );
}