export default function HowItWorks() {
  const steps = [
    { title: "1. Select Your Country", text: "Choose Canada, UK, Australia, or the US to begin." },
    { title: "2. Answer Quick Questions", text: "It only takes a couple of minutes to check eligibility." },
    { title: "3. Unlock Assistance", text: "See which benefits you may qualify for instantly." },
  ];

  return (
    <section className="py-12 px-6 max-w-4xl mx-auto">
      <h2 className="text-2xl font-bold text-center mb-8">How It Works in 3 Simple Steps</h2>
      <div className="grid gap-6 md:grid-cols-3">
        {steps.map((step, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl shadow-md">
            <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
            <p>{step.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
