export default function Testimonials() {
  const testimonials = [
    { text: "I qualified in less than 5 minutes — got approved for assistance I didn’t know existed!", author: "Sarah, 🇺🇸 USA" },
    { text: "Simple process and it actually worked for me.", author: "James, 🇬🇧 UK" },
    { text: "Took me 3 minutes to check and I was eligible.", author: "Mia, 🇨🇦 Canada" },
  ];

  return (
    <section className="bg-gray-100 py-12 px-6">
      <h2 className="text-2xl font-bold text-center mb-8">What People Are Saying</h2>
      <div className="grid gap-6 md:grid-cols-3 max-w-5xl mx-auto">
        {testimonials.map((t, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl shadow-md">
            <p className="italic">“{t.text}”</p>
            <p className="mt-4 font-semibold">– {t.author}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
