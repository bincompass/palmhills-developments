"use client";

import { ArrowRight, ChevronDown, Loader2 } from "lucide-react";
import Image from "next/image";
import ReactCountryFlag from "react-country-flag";
import { useState } from "react";
import { motion } from "framer-motion";
import StaggerContainer, {
  StaggerItem,
} from "@/components/shared/StaggerContainer";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";

const formSchema = z.object({
  full_name: z.string().min(2, "Full name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  mobile: z.string().min(8, "Please enter a valid mobile number"),
});

const countries = [
  { code: "EG", dial: "+20", name: "Egypt" },
  { code: "SA", dial: "+966", name: "Saudi Arabia" },
  { code: "AE", dial: "+971", name: "United Arab Emirates" },
  { code: "KW", dial: "+965", name: "Kuwait" },
  { code: "QA", dial: "+974", name: "Qatar" },
  { code: "BH", dial: "+973", name: "Bahrain" },
  { code: "OM", dial: "+968", name: "Oman" },
  { code: "JO", dial: "+962", name: "Jordan" },
  { code: "LB", dial: "+961", name: "Lebanon" },
  { code: "US", dial: "+1", name: "United States" },
  { code: "GB", dial: "+44", name: "United Kingdom" },
];

type FormData = z.infer<typeof formSchema>;

export default function ContactLanding() {
  const [primaryCountry, setPrimaryCountry] = useState(countries[0]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{
    type: "success" | "error" | null;
    message: string;
  }>({ type: null, message: "" });

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
  });

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);
    setSubmitStatus({ type: null, message: "" });

    try {
      const formattedMobile = `${primaryCountry.dial} ${data.mobile}`;
      const apiUrl =
        process.env.NEXT_PUBLIC_API_URL || "https://api.incompassonline.com";

      const response = await fetch(`${apiUrl}/api/palmhills/contact`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          full_name: data.full_name,
          email: data.email,
          mobile: formattedMobile,
        }),
      });

      if (!response.ok) throw new Error("Failed to submit form");

      setSubmitStatus({
        type: "success",
        message: "Thank you! We will get in touch soon.",
      });
      reset();
    } catch (_error) {
      setSubmitStatus({
        type: "error",
        message: "Something went wrong. Please try again later.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="register-interest"
      className="relative min-h-[600px] lg:h-[80vh] flex items-center overflow-hidden scroll-mt-20"
    >
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/assets/images/contact-landing.webp"
          alt="Contact Landing"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/40" />
      </div>

      <div className="container max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-24">
          {/* Left Side: Content */}
          <div className="w-full lg:w-1/2">
            <StaggerContainer staggerDelay={0.2}>
              <StaggerItem direction="up">
                <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white uppercase leading-tight tracking-tight">
                  LETS GET <span className="text-primary">IN</span>
                  <br />
                  <span className="text-primary">TOUCH</span>
                </h2>
              </StaggerItem>

              <StaggerItem direction="up">
                <p className="mt-8 text-white/90 text-sm md:text-base font-medium max-w-lg leading-relaxed">
                  Have questions or comments? We would love to hear from you,
                  get in touch and our expert support team will answer all your
                  inquiries
                </p>
              </StaggerItem>
            </StaggerContainer>
          </div>

          {/* Right Side: Form */}
          <div className="w-full lg:w-1/2">
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="bg-black/20 backdrop-blur-md p-6 md:p-10 border border-white/10 rounded-sm"
            >
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                {/* Full Name */}
                <div className="space-y-1">
                  <input
                    type="text"
                    placeholder="Full Name*"
                    {...register("full_name")}
                    className={`w-full h-12 bg-transparent border-b ${
                      errors.full_name ? "border-red-500" : "border-white/30"
                    } text-white px-0 focus:outline-none focus:border-primary transition-colors placeholder:text-white/50 text-sm`}
                  />
                  {errors.full_name && (
                    <p className="text-red-500 text-xs">
                      {errors.full_name.message}
                    </p>
                  )}
                </div>

                {/* Email */}
                <div className="space-y-1">
                  <input
                    type="email"
                    placeholder="Email*"
                    {...register("email")}
                    className={`w-full h-12 bg-transparent border-b ${
                      errors.email ? "border-red-500" : "border-white/30"
                    } text-white px-0 focus:outline-none focus:border-primary transition-colors placeholder:text-white/50 text-sm`}
                  />
                  {errors.email && (
                    <p className="text-red-500 text-xs">
                      {errors.email.message}
                    </p>
                  )}
                </div>

                {/* Mobile */}
                <div className="space-y-1">
                  <div
                    className={`flex items-center h-12 border-b ${
                      errors.mobile ? "border-red-500" : "border-white/30"
                    } focus-within:border-primary transition-colors`}
                  >
                    <div className="relative flex items-center gap-2 pr-4 border-r border-white/20">
                      <select
                        value={primaryCountry.code}
                        onChange={(e) => {
                          const country = countries.find(
                            (c) => c.code === e.target.value,
                          );
                          if (country) setPrimaryCountry(country);
                        }}
                        className="absolute inset-0 opacity-0 cursor-pointer"
                      >
                        {countries.map((c) => (
                          <option key={c.code} value={c.code}>
                            {c.name} {c.dial}
                          </option>
                        ))}
                      </select>
                      <ReactCountryFlag
                        countryCode={primaryCountry.code}
                        svg
                        style={{ width: "1.2rem", height: "1.2rem" }}
                      />
                      <span className="text-white text-xs">
                        {primaryCountry.dial}
                      </span>
                      <ChevronDown className="w-3 h-3 text-primary" />
                    </div>
                    <input
                      type="tel"
                      placeholder="Mobile*"
                      {...register("mobile")}
                      className="flex-1 h-full bg-transparent text-white px-4 focus:outline-none placeholder:text-white/50 text-sm"
                    />
                  </div>
                  {errors.mobile && (
                    <p className="text-red-500 text-xs">
                      {errors.mobile.message}
                    </p>
                  )}
                </div>

                {/* Status Message */}
                {submitStatus.type && (
                  <div
                    className={`p-4 text-sm ${
                      submitStatus.type === "success"
                        ? "text-green-400"
                        : "text-red-400"
                    }`}
                  >
                    {submitStatus.message}
                  </div>
                )}

                {/* Submit Button */}
                <div className="pt-4">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="group relative flex items-center gap-4 bg-primary hover:bg-primary/90 text-white px-8 py-4 rounded-full transition-all duration-300 disabled:opacity-50"
                  >
                    <span className="text-xs font-bold uppercase tracking-widest">
                      {isSubmitting ? "Sending..." : "Send Message"}
                    </span>
                    {isSubmitting ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center group-hover:bg-white group-hover:text-primary transition-colors">
                        <ArrowRight className="w-4 h-4" />
                      </div>
                    )}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
