import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "Berapa lama proses pembuatan undangan?",
    answer: "Undangan dapat langsung dipublikasikan dalam hitungan menit setelah Anda memilih template dan melengkapi data. Untuk custom design, membutuhkan waktu 1-3 hari kerja."
  },
  {
    question: "Apakah bisa mengubah desain setelah dipublikasikan?",
    answer: "Ya, Anda dapat mengedit undangan kapan saja. Perubahan akan langsung ter-update secara real-time tanpa perlu mengubah link yang sudah disebarkan."
  },
  {
    question: "Bagaimana cara tamu konfirmasi kehadiran?",
    answer: "Tamu dapat langsung konfirmasi melalui form RSVP di undangan. Anda akan menerima notifikasi real-time dan dapat melihat daftar lengkap di dashboard."
  },
  {
    question: "Apakah ada batasan jumlah tamu?",
    answer: "Tergantung paket yang dipilih. Paket Starter untuk 100 tamu, Premium 300 tamu, dan Platinum unlimited."
  },
  {
    question: "Apakah tersedia fitur hadiah digital?",
    answer: "Ya! Fitur amplop digital terintegrasi. Tamu dapat memberikan hadiah melalui transfer ke rekening yang Anda cantumkan."
  },
  {
    question: "Bagaimana sistem pembayaran?",
    answer: "Pembayaran melalui transfer bank, e-wallet, atau virtual account. Akses langsung aktif setelah pembayaran dikonfirmasi."
  }
];

const FAQ = () => {
  return (
    <section id="faq" className="py-12 sm:py-16 md:py-24 px-4 sm:px-6 bg-white relative overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 w-48 sm:w-72 h-48 sm:h-72 bg-secondary rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-64 sm:w-96 h-64 sm:h-96 bg-primary rounded-full blur-3xl" />
      </div>

      <div className="max-w-4xl mx-auto relative z-10">
        <div className="text-center mb-10 sm:mb-16 animate-fade-up">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-playfair font-bold text-primary mb-3 sm:mb-4 px-4">
            FAQ
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto px-4">
            Pertanyaan yang sering diajukan
          </p>
        </div>

        <div className="animate-fade-up" style={{ animationDelay: '0.2s' }}>
          <Accordion type="single" collapsible className="space-y-3 sm:space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="bg-white border border-border rounded-xl sm:rounded-2xl px-4 sm:px-6 shadow-soft hover:shadow-elegant transition-all duration-300"
              >
                <AccordionTrigger className="text-left font-semibold text-primary hover:text-secondary py-4 sm:py-6 text-sm sm:text-base">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-4 sm:pb-6 text-sm sm:text-base">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
