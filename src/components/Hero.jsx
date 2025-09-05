export default function Hero() {
  return (
    <section className="text-center py-12 px-6 bg-gradient-to-r from-blue-600 to-blue-800 text-white">
      <h1 className="text-3xl md:text-4xl font-extrabold mb-4">
        Find Out If You Qualify for 2025 Stimulus Assistance
      </h1>
      <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto">
        Residents in Canada, UK, Australia, and the US may be eligible for new assistance programs. 
        It only takes minutes to check.
      </p>

      {/* Country CTA buttons */}
      <div className="grid gap-4 md:grid-cols-2 max-w-2xl mx-auto">
        <a href="https://rewarrdsgiant.com/aff_c?offer_id=1421&aff_id=152657" className="bg-red-600 hover:bg-red-700 text-white py-4 px-6 rounded-2xl font-bold shadow-lg">
          🇨🇦 Check Canada Eligibility
        </a>
        <a href="https://rewarrdsgiant.com/aff_c?offer_id=1421&aff_id=152657" className="bg-blue-600 hover:bg-blue-700 text-white py-4 px-6 rounded-2xl font-bold shadow-lg">
          🇬🇧 Check UK Eligibility
        </a>
        <a href="https://rewarrdsgiant.com/aff_c?offer_id=1421&aff_id=152657" className="bg-yellow-500 hover:bg-yellow-600 text-gray-900 py-4 px-6 rounded-2xl font-bold shadow-lg">
          🇦🇺 Check Australia Eligibility
        </a>
        <a href="https://rewarrdsgiant.com/aff_c?offer_id=1421&aff_id=152657" className="bg-green-600 hover:bg-green-700 text-white py-4 px-6 rounded-2xl font-bold shadow-lg">
          🇺🇸 Check USA Eligibility
        </a>
      </div>
    </section>
  );
}
