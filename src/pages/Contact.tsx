import { useState } from "react";
import { Send } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Reveal, WordReveal } from "@/components/DraftingPrimitives";
import { KONET_META } from "@/data/konetData";
import { useToast } from "@/hooks/use-toast";

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.firstName || !formData.email || !formData.message) {
      toast({
        title: "Missing required fields",
        description: "Enter your name, email address, and project message.",
        variant: "destructive",
      });
      return;
    }

    const fullName = `${formData.firstName} ${formData.lastName}`.trim();
    const whatsappMessage = `*New KONET Project Inquiry*\n\n*Name:* ${fullName}\n*Email:* ${formData.email}\n*Phone:* ${formData.phone || "N/A"}\n*Subject:* ${formData.subject || "Project Inquiry"}\n*Message:* ${formData.message}`;
    const whatsappUrl = `https://wa.me/${KONET_META.whatsappDigits}?text=${encodeURIComponent(
      whatsappMessage
    )}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    setSubmitted(true);
    setFormData({
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
    });
    toast({
      title: "Inquiry prepared",
      description: "Opening WhatsApp dispatch to send your project brief to KONET.",
    });
  };

  return (
    <div className="min-h-screen bg-[#F4F3EF] animate-sheet-open">
      <Navigation />

      <main>
        <section className="border-b border-[#DCDAD3]">
          <div className="max-w-[1280px] mx-auto px-6 md:px-10 py-16 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-20">
            {/* Left Info */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-12">
              <div className="space-y-6">
                <WordReveal
                  as="h1"
                  immediate
                  text="Get in touch"
                  className="font-display font-bold uppercase text-4xl sm:text-5xl md:text-6xl leading-[0.94] tracking-[-0.03em] text-[#282828]"
                />
                <p className="text-base text-[#72726F] leading-relaxed">
                  Share your site details, drawings, or renovation scope. Our Kigali team responds across civil, MEP, quarry supply, and finishing divisions.
                </p>
              </div>

              <div className="border-t border-[#DCDAD3] divide-y divide-[#DCDAD3] text-sm">
                <div className="py-5">
                  <div className="font-mono-tech text-[10px] uppercase tracking-widest text-[#72726F] mb-1">
                    Phone / WhatsApp
                  </div>
                  <a
                    href={`tel:${KONET_META.phone.replace(/\s+/g, "")}`}
                    className="text-[#282828] hover:text-[#D12D00] font-medium transition-colors"
                  >
                    {KONET_META.phone}
                  </a>
                </div>

                <div className="py-5">
                  <div className="font-mono-tech text-[10px] uppercase tracking-widest text-[#72726F] mb-1">
                    Email
                  </div>
                  <a
                    href={`mailto:${KONET_META.emailPrimary}`}
                    className="text-[#282828] hover:text-[#D12D00] block font-medium transition-colors"
                  >
                    {KONET_META.emailPrimary}
                  </a>
                </div>

                <div className="py-5">
                  <div className="font-mono-tech text-[10px] uppercase tracking-widest text-[#72726F] mb-1">
                    Kigali Office
                  </div>
                  <div className="text-[#282828]">{KONET_META.address}</div>
                  <div className="font-mono-tech text-xs text-[#72726F] mt-1">
                    {KONET_META.hoursWeekday} · {KONET_META.hoursSunday}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Clean Form */}
            <Reveal className="lg:col-span-7 bg-[#FFFFFF] p-8 md:p-12 border border-[#DCDAD3]" delay={120}>
              {submitted && (
                <div className="mb-6 p-4 border border-[#FA3600] bg-[#F4F3EF] text-sm text-[#282828] animate-panel-enter">
                  Brief prepared for WhatsApp dispatch. Call{" "}
                  <span className="font-mono-tech font-semibold">{KONET_META.phone}</span> anytime.
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="firstName"
                      className="block font-mono-tech text-[10px] uppercase tracking-widest text-[#72726F] mb-2"
                    >
                      First Name *
                    </label>
                    <input
                      id="firstName"
                      name="firstName"
                      type="text"
                      required
                      value={formData.firstName}
                      onChange={handleChange}
                      placeholder="First name"
                      className="w-full px-3.5 py-3 bg-[#F4F3EF] border border-[#DCDAD3] text-sm text-[#282828] placeholder:text-[#72726F] focus:border-[#282828] focus:bg-[#FFFFFF] focus:outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="lastName"
                      className="block font-mono-tech text-[10px] uppercase tracking-widest text-[#72726F] mb-2"
                    >
                      Last Name
                    </label>
                    <input
                      id="lastName"
                      name="lastName"
                      type="text"
                      value={formData.lastName}
                      onChange={handleChange}
                      placeholder="Last name"
                      className="w-full px-3.5 py-3 bg-[#F4F3EF] border border-[#DCDAD3] text-sm text-[#282828] placeholder:text-[#72726F] focus:border-[#282828] focus:bg-[#FFFFFF] focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="email"
                      className="block font-mono-tech text-[10px] uppercase tracking-widest text-[#72726F] mb-2"
                    >
                      Email *
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="name@company.rw"
                      className="w-full px-3.5 py-3 bg-[#F4F3EF] border border-[#DCDAD3] text-sm text-[#282828] placeholder:text-[#72726F] focus:border-[#282828] focus:bg-[#FFFFFF] focus:outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="phone"
                      className="block font-mono-tech text-[10px] uppercase tracking-widest text-[#72726F] mb-2"
                    >
                      Phone
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+250 ..."
                      className="w-full px-3.5 py-3 bg-[#F4F3EF] border border-[#DCDAD3] text-sm text-[#282828] placeholder:text-[#72726F] focus:border-[#282828] focus:bg-[#FFFFFF] focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="subject"
                    className="block font-mono-tech text-[10px] uppercase tracking-widest text-[#72726F] mb-2"
                  >
                    Project Scope
                  </label>
                  <input
                    id="subject"
                    name="subject"
                    type="text"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="e.g. Commercial HVAC, Civil Works, Residential Build"
                    className="w-full px-3.5 py-3 bg-[#F4F3EF] border border-[#DCDAD3] text-sm text-[#282828] placeholder:text-[#72726F] focus:border-[#282828] focus:bg-[#FFFFFF] focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block font-mono-tech text-[10px] uppercase tracking-widest text-[#72726F] mb-2"
                  >
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    required
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Describe site location, project size, and timeline..."
                    className="w-full px-3.5 py-3 bg-[#F4F3EF] border border-[#DCDAD3] text-sm text-[#282828] placeholder:text-[#72726F] focus:border-[#282828] focus:bg-[#FFFFFF] focus:outline-none resize-y transition-colors"
                  />
                </div>

                <button
                  type="submit"
                  className="group w-full flex items-center justify-center gap-3 px-6 py-4 bg-[#282828] text-[#FFFFFF] hover:bg-[#FA3600] transition-colors duration-300 font-mono-tech text-xs font-medium uppercase tracking-widest"
                >
                  <Send className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                  <span>Submit Inquiry</span>
                </button>
              </form>
            </Reveal>
          </div>
        </section>

        {/* Minimal Map */}
        <section className="border-b border-[#DCDAD3] bg-[#FFFFFF]">
          <div className="max-w-[1280px] mx-auto px-6 md:px-10 py-14">
            <div className="border border-[#DCDAD3] h-72 sm:h-80 overflow-hidden">
              <iframe
                title="KONET Kigali Location Map"
                src={KONET_META.mapEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Contact;
