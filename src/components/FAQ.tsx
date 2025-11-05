import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

const faqs = [
  {
    question: "Berapa lama proses pembuatan undangan digital?",
    answer: "Proses pembuatan undangan digital sangat cepat! Setelah Anda memilih template dan melengkapi data, undangan Anda dapat langsung dipublikasikan dalam hitungan menit. Kami juga menyediakan layanan custom design yang membutuhkan waktu 1-3 hari kerja."
  },
  {
    question: "Apakah saya bisa mengubah desain setelah undangan dipublikasikan?",
    answer: "Tentu saja! Anda memiliki akses penuh untuk mengedit undangan kapan saja. Perubahan akan langsung ter-update secara real-time tanpa perlu mengubah link undangan yang sudah disebarkan."
  },
  {
    question: "Bagaimana cara tamu mengkonfirmasi kehadiran?",
    answer: "Tamu dapat langsung mengkonfirmasi kehadiran melalui form RSVP yang tersedia di undangan digital. Anda akan menerima notifikasi real-time dan dapat melihat daftar lengkap tamu yang sudah konfirmasi di dashboard admin."
  },
  {
    question: "Apakah ada batasan jumlah tamu yang bisa diundang?",
    answer: "Tidak ada batasan! Anda dapat mengundang sebanyak mungkin tamu sesuai kebutuhan. Link undangan dapat dibagikan ke semua tamu dan tetap dapat diakses dengan lancar."
  },
  {
    question: "Apakah undangan bisa diakses tanpa internet?",
    answer: "Undangan digital memerlukan koneksi internet untuk diakses. Namun, kami telah mengoptimasi undangan agar dapat dimuat dengan cepat bahkan dengan koneksi internet yang lambat."
  },
  {
    question: "Bagaimana sistem pembayaran dan harga paketnya?",
    answer: "Kami menyediakan berbagai paket dengan harga yang terjangkau mulai dari Rp 150.000. Pembayaran dapat dilakukan melalui transfer bank, e-wallet, atau virtual account. Setelah pembayaran dikonfirmasi, akses langsung aktif."
  },
  {
    question: "Apakah ada fitur hadiah digital atau amplop digital?",
    answer: "Ya! Kami menyediakan fitur amplop digital yang terintegrasi. Tamu dapat memberikan hadiah melalui transfer ke rekening yang Anda cantumkan dengan mudah dan aman."
  },
  {
    question: "Apakah saya mendapat support jika ada kendala?",
    answer: "Tentu! Tim support kami siap membantu Anda melalui WhatsApp, email, atau live chat. Kami juga menyediakan tutorial lengkap dan dokumentasi yang mudah dipahami."
  }
];

const FAQ = () => {
  return (
    <section className="py-12 sm:py-16 md:py-24 px-4 sm:px-6 bg-white relative overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 w-48 sm:w-72 h-48 sm:h-72 bg-secondary rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-64 sm:w-96 h-64 sm:h-96 bg-primary rounded-full blur-3xl" />
      </div>

      <div className="max-w-4xl mx-auto relative z-10">
        <div className="text-center mb-10 sm:mb-16 animate-fade-up">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-playfair font-bold text-primary mb-3 sm:mb-4 px-4">
            Pertanyaan yang Sering Diajukan
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto px-4">
            Temukan jawaban untuk pertanyaan umum tentang layanan kami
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

        <div className="text-center mt-8 sm:mt-12 animate-fade-up" style={{ animationDelay: '0.4s' }}>
          <p className="text-sm sm:text-base text-muted-foreground mb-4 sm:mb-6 px-4">
            Masih punya pertanyaan lain?
          </p>
          <Button variant="default" size="lg" className="gap-2">
            <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5" />
            Hubungi Kami
          </Button>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
