import { useState } from "react";
import { Send } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import { CrosshairMark, InkDripReveal, Reveal, WordReveal } from "@/components/DraftingPrimitives";
import { KONET_META } from "@/data/konetData";
import { useToast } from "@/hooks/use-toast";
import contactHero from "@/assets/contact-hero.jpg";

const Contact = ({ onReplayLoader }: { onReplayLoader?: () => void }) => {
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
        {/* Top Contact Sheet Split */}
        <section className="border-b border-[#B3B3AF]">
          <div className="max-w-[1440px] mx-auto border-x border-[#B3B3AF] relative">
            <CrosshairMark className="absolute -bottom-[6px] -left-[6px]" />
            <CrosshairMark className="absolute -bottom-[6px] -right-[6px]" />

            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Left: Title + Direct Channels */}
              <div className="lg:col-span-5 p-8 md:p-14 border-b lg:border-b-0 lg:border-r border-[#B3B3AF] flex flex-col justify-between gap-12">
                <div>
                  <div className="font-mono-tech text-[11px] uppercase tracking-widest text-[#D12D00] mb-4">
                    Project Dispatch · Kigali
                  </div>
                  <WordReveal
                    as="h1"
                    immediate
                    text="Get in touch"
                    className="font-display font-bold uppercase text-4xl sm:text-5xl md:text-6xl leading-[0.94] tracking-[-0.03em] text-[#282828] mb-6"
                  />
                  <p className="text-base text-[#72726F] leading-relaxed">
                    Share your site details, drawings, or renovation scope. Our Kigali office responds across civil, MEP, quarry supply, and finishing divisions.
                  </p>
                </div>

                <div className="border-t border-[#B3B3AF] divide-y divide-[#B3B3AF] text-sm">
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
                    <a
                      href={`mailto:${KONET_META.emailSecondary}`}
                      className="text-[#72726F] hover:text-[#D12D00] block mt-0.5 transition-colors"
                    >
                      {KONET_META.emailSecondary}
                    </a>
                  </div>

                  <div className="py-5">
                    <div className="font-mono-tech text-[10px] uppercase tracking-widest text-[#72726F] mb-1">
                      Studio &amp; Hours
                    </div>
                    <div className="text-[#282828]">{KONET_META.address}</div>
                    <div className="font-mono-tech text-xs text-[#72726F] mt-1">
                      {KONET_META.hoursWeekday} · {KONET_META.hoursSunday}
                    </div>
                  </div>
                </div>
              </div>

              {/* Right: Minimal Ruled Project Form */}
              <Reveal className="lg:col-span-7 p-8 md:p-14 bg-[#FFFFFF]" delay={120}>
                <div className="font-mono-tech text-[11px] uppercase tracking-widest text-[#72726F] mb-2">
                  Brief Submission
                </div>
                <h2 className="font-display font-bold uppercase text-2xl sm:text-3xl text-[#282828] mb-8">
                  Start a conversation
                </h2>

                {submitted && (
                  <div className="mb-6 p-4 border border-[#FA3600] bg-[#F4F3EF] text-sm text-[#282828] animate-panel-enter">
                    Your brief has been formatted for WhatsApp dispatch. You can also call{" "}
                    <span className="font-mono-tech font-semibold">{KONET_META.phone}</span> directly.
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
                        className="w-full px-3.5 py-3 bg-[#F4F3EF] border border-[#B3B3AF] text-sm text-[#282828] placeholder:text-[#72726F] focus:border-[#FA3600] focus:bg-[#FFFFFF] focus:outline-none transition-colors duration-200"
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
                        className="w-full px-3.5 py-3 bg-[#F4F3EF] border border-[#B3B3AF] text-sm text-[#282828] placeholder:text-[#72726F] focus:border-[#FA3600] focus:bg-[#FFFFFF] focus:outline-none transition-colors duration-200"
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
                        className="w-full px-3.5 py-3 bg-[#F4F3EF] border border-[#B3B3AF] text-sm text-[#282828] placeholder:text-[#72726F] focus:border-[#FA3600] focus:bg-[#FFFFFF] focus:outline-none transition-colors duration-200"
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
                        className="w-full px-3.5 py-3 bg-[#F4F3EF] border border-[#B3B3AF] text-sm text-[#282828] placeholder:text-[#72726F] focus:border-[#FA3600] focus:bg-[#FFFFFF] focus:outline-none transition-colors duration-200"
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
                      className="w-full px-3.5 py-3 bg-[#F4F3EF] border border-[#B3B3AF] text-sm text-[#282828] placeholder:text-[#72726F] focus:border-[#FA3600] focus:bg-[#FFFFFF] focus:outline-none transition-colors duration-200"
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
                      className="w-full px-3.5 py-3 bg-[#F4F3EF] border border-[#B3B3AF] text-sm text-[#282828] placeholder:text-[#72726F] focus:border-[#FA3600] focus:bg-[#FFFFFF] focus:outline-none resize-y transition-colors duration-200"
                    />
                  </div>

                  <button
                    type="submit"
                    className="group w-full flex items-center justify-center gap-3 px-6 py-4 bg-[#FA3600] text-[#FFFFFF] hover:bg-[#282828] transition-colors duration-300 font-mono-tech text-xs font-semibold uppercase tracking-wider"
                  >
                    <Send className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                    <span>Submit Project Inquiry</span>
                  </button>
                </form>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Site Photo + Kigali Map Row */}
        <section className="border-b border-[#B3B3AF]">
          <div className="max-w-[1440px] mx-auto border-x border-[#B3B3AF]">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-5 p-8 md:p-10 border-b lg:border-b-0 lg:border-r border-[#B3B3AF]">
                <InkDripReveal
                  src={contactHero}
                  alt="KONET Kigali office and engineering consultation"
                  aspectClass="aspect-[4/3]"
                />
              </div>

              <div className="lg:col-span-7 p-8 md:p-10 bg-[#FFFFFF]">
                <div className="border border-[#B3B3AF] h-72 sm:h-80 overflow-hidden">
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
            </div>
          </div>
        </section>
      </main>

      <Footer onReplayLoader={onReplayLoader} />
      <ScrollToTop />
    </div>
  );
};

export default Contact;
