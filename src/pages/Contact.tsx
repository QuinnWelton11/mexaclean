import React, { useState } from "react";
import emailjs from "@emailjs/browser";
import { Button } from "@/components/ui/button";
import SEO from "@/components/SEO";
import { supabase } from "@/lib/supabase";

interface FormData {
  name: string;
  email: string;
  phone: string;
  serviceArea: string;
  message: string;
  services: string[];
}

const Contact: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    phone: "",
    serviceArea: "",
    message: "",
    services: [],
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<
    "idle" | "success" | "error"
  >("idle");

  const services = [
    { id: "bathroom", label: "Bathroom Cleaning" },
    { id: "kitchen", label: "Kitchen Cleaning" },
    { id: "bedroom", label: "Bedroom Cleaning" },
    { id: "allroom", label: "Complete Home Cleaning" },
  ];

  const serviceAreas = [
    { value: "vancouver", label: "Vancouver" },
    { value: "burnaby", label: "Burnaby" },
    { value: "richmond", label: "Richmond" },
    { value: "surrey", label: "Surrey" },
    { value: "coquitlam", label: "Coquitlam" },
    { value: "langley", label: "Langley" },
    { value: "delta", label: "Delta" },
    { value: "new-westminster", label: "New Westminster" },
    { value: "abbotsford", label: "Abbotsford" },
    { value: "chilliwack", label: "Chilliwack" },
    { value: "mission", label: "Mission" },
    { value: "maple-ridge", label: "Maple Ridge" },
    { value: "other", label: "Other (please specify in message)" },
  ];

  const handleInputChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleServiceChange = (serviceId: string, checked: boolean) => {
    setFormData((prev) => ({
      ...prev,
      services: checked
        ? [...prev.services, serviceId]
        : prev.services.filter((s) => s !== serviceId),
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus("idle");

    try {
      // Save to Supabase database
      const { error: dbError } = await supabase.from("contacts").insert({
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        service_area: formData.serviceArea,
        message: formData.message,
        services: formData.services.join(", "),
        status: "new",
      });

      if (dbError) {
        console.error("Database error:", dbError);
        // Continue anyway to send email
      }

      // EmailJS configuration - you'll need to replace these with your actual values
      const templateParams = {
        from_name: formData.name,
        from_email: formData.email,
        phone: formData.phone,
        service_area: formData.serviceArea,
        message: formData.message,
        services: formData.services.join(", "),
        to_name: "Mexaclean",
      };

      // Replace 'YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', 'YOUR_PUBLIC_KEY' with your EmailJS credentials
      await emailjs.send(
        "YOUR_SERVICE_ID",
        "YOUR_TEMPLATE_ID",
        templateParams,
        "YOUR_PUBLIC_KEY"
      );

      setSubmitStatus("success");
      setFormData({
        name: "",
        email: "",
        phone: "",
        serviceArea: "",
        message: "",
        services: [],
      });
    } catch (error) {
      console.error("EmailJS error:", error);
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: "Contact Mexaclean - Get Your Free Quote",
    description:
      "Contact Mexaclean for professional cleaning services in Vancouver, BC. Serving Lower Mainland & Fraser Valley. Get your free quote for bathroom, kitchen, bedroom, or complete home cleaning.",
    url: "https://mexaclean.com/contact",
    mainEntity: {
      "@type": "LocalBusiness",
      name: "Mexaclean",
      telephone: "+1-555-123-4567",
      email: "info@mexaclean.com",
    },
  };

  return (
    <>
      <SEO
        title="Contact Mexaclean - Free Quote | Vancouver BC Cleaning Services"
        description="Contact Mexaclean for professional cleaning services in Vancouver, BC. Serving Lower Mainland & Fraser Valley. Get your free quote for bathroom, kitchen, bedroom, or complete home cleaning today."
        keywords="contact Mexaclean, free cleaning quote Vancouver, professional cleaners Lower Mainland, Fraser Valley cleaning quote, Vancouver cleaning services contact, book cleaning service BC"
        canonical="https://mexaclean.com/contact"
        structuredData={structuredData}
      />
      <div className="-mt-10 lg:-mt-9">
        <div className="bg-rose-400 text-lg md:text-xl lg:text-2xl text-center text-white font-semibold py-12 md:py-16">
          <h1>Contact Mexaclean</h1>
          <p className="text-base md:text-lg mt-4 font-normal">
            Get your free quote today
          </p>
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="bg-white rounded-lg shadow-lg p-6 md:p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Personal Information */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="name"
                    className="after:content-['*'] after:text-red-500 after:ml-1 block text-sm font-medium text-gray-700 mb-2"
                  >
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-rose-500 transition-colors"
                    placeholder="Enter your full name"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="after:content-['*'] after:text-red-500 after:ml-1 block text-sm font-medium text-gray-700 mb-2"
                  >
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-rose-500 transition-colors"
                    placeholder="Enter your email address"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="phone"
                  className="after:content-['*'] after:text-red-500 after:ml-1 block text-sm font-medium text-gray-700 mb-2"
                >
                  Phone Number
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  required
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-rose-500 transition-colors"
                  placeholder="Enter your phone number"
                />
              </div>

              {/* Service Area Selection */}
              <div>
                <label
                  htmlFor="serviceArea"
                  className="after:content-['*'] after:text-red-500 after:ml-1 block text-sm font-medium text-gray-700 mb-2"
                >
                  Service Area
                </label>
                <select
                  id="serviceArea"
                  name="serviceArea"
                  required
                  value={formData.serviceArea}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-rose-500 transition-colors bg-white"
                >
                  <option value="">Select your service area</option>
                  {serviceAreas.map((area) => (
                    <option key={area.value} value={area.value}>
                      {area.label}
                    </option>
                  ))}
                </select>
                <p className="text-sm text-gray-500 mt-2">
                  We serve all areas in Lower Mainland & Fraser Valley
                </p>
              </div>

              {/* Services Selection */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-4 after:content-['*'] after:text-red-500 after:ml-1">
                  Services Required
                </label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {services.map((service) => (
                    <label
                      key={service.id}
                      className="flex items-center p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors"
                    >
                      <input
                        type="checkbox"
                        checked={formData.services.includes(service.id)}
                        onChange={(e) =>
                          handleServiceChange(service.id, e.target.checked)
                        }
                        className="h-4 w-4 text-rose-600 focus:ring-rose-500 border-gray-300 rounded"
                      />
                      <span className="ml-3 text-gray-700">
                        {service.label}
                      </span>
                    </label>
                  ))}
                </div>
                {formData.services.length === 0 && (
                  <p className="text-sm text-gray-500 mt-2">
                    Please select at least one service
                  </p>
                )}
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Additional Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={6}
                  value={formData.message}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-rose-500 transition-colors resize-vertical"
                  placeholder="Tell us about your cleaning needs, preferred schedule, or any special requirements..."
                />
              </div>

              {/* Submit Status */}
              {submitStatus === "success" && (
                <div className="bg-green-50 border border-green-200 rounded-lg p-4 text-green-800">
                  <div className="flex">
                    <svg
                      className="w-5 h-5 text-green-400 mr-2 mt-0.5"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                        clipRule="evenodd"
                      />
                    </svg>
                    <div>
                      <h3 className="text-sm font-medium">
                        Message sent successfully!
                      </h3>
                      <p className="text-sm mt-1">
                        We'll get back to you within 24 hours with your free
                        quote.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {submitStatus === "error" && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-red-800">
                  <div className="flex">
                    <svg
                      className="w-5 h-5 text-red-400 mr-2 mt-0.5"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                        clipRule="evenodd"
                      />
                    </svg>
                    <div>
                      <h3 className="text-sm font-medium">
                        Failed to send message
                      </h3>
                      <p className="text-sm mt-1">
                        Please try again or contact us directly at your phone
                        number.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Submit Button */}
              <div className="pt-4">
                <Button
                  type="submit"
                  disabled={
                    isSubmitting ||
                    formData.services.length === 0 ||
                    !formData.serviceArea
                  }
                  className="w-full bg-rose-600 hover:bg-rose-700 disabled:bg-gray-400 disabled:cursor-not-allowed px-8 py-4 text-white font-medium text-lg transition-colors"
                >
                  {isSubmitting ? (
                    <div className="flex items-center justify-center">
                      <svg
                        className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        ></circle>
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        ></path>
                      </svg>
                      Sending Message...
                    </div>
                  ) : (
                    "Get Free Quote"
                  )}
                </Button>
              </div>
            </form>
          </div>

          {/* Contact Information */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-rose-50 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Get In Touch
              </h3>
              <div className="space-y-3">
                <div className="flex items-center">
                  <svg
                    className="w-5 h-5 text-rose-600 mr-3"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                    <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                  </svg>
                  <span className="text-gray-700">info@mexaclean.com</span>
                </div>
                <div className="flex items-center">
                  <svg
                    className="w-5 h-5 text-rose-600 mr-3"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                  </svg>
                  <span className="text-gray-700">+1 (604) 555-CLEAN</span>
                </div>
                <div className="flex items-start">
                  <svg
                    className="w-5 h-5 text-rose-600 mr-3 mt-0.5"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span className="text-gray-700">
                    Vancouver, BC
                    <br />
                    Serving Lower Mainland & Fraser Valley
                  </span>
                </div>
              </div>
            </div>

            <div className="bg-rose-50 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Service Areas
              </h3>
              <div className="space-y-2 text-gray-700 text-sm">
                <div>• Vancouver</div>
                <div>• Burnaby</div>
                <div>• Richmond</div>
                <div>• Surrey</div>
                <div>• Coquitlam</div>
                <div>• Langley</div>
                <div>• Delta</div>
                <div>• New Westminster</div>
                <div>• Abbotsford</div>
                <div>• Chilliwack</div>
                <div>• Mission</div>
                <div>• Maple Ridge</div>
              </div>
            </div>

            <div className="bg-rose-50 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Business Hours
              </h3>
              <div className="space-y-2 text-gray-700">
                <div className="flex justify-between">
                  <span>Monday - Friday</span>
                  <span>8:00 AM - 6:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Saturday</span>
                  <span>9:00 AM - 4:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Sunday</span>
                  <span>Closed</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Contact;
