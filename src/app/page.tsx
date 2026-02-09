import Image from "next/image";

export default function Home() {
  return (
    <section className="max-w-6xl mx-auto p-6 grid md:grid-cols-2 gap-8 items-center">

      {/* Text Side */}
      <div>
        <h2 className="text-4xl font-bold text-blue-900 mb-4">
          Welcome to Medical Store
        </h2>

        <p className="text-black-900 text-3xl mb-4">
          We provide high quality medicines, healthcare products,
          and medical equipment at affordable prices.
        </p>

        <p className="text-black-800 text-3xl">
          Your health is our first priority. Visit us for trusted
          and reliable medical services.
        </p>
      </div>

      {/* Image Side */}
      <div>
        <Image
          src="/medical.jpg"
          alt="Medical Store"
          width={700}
          height={650}
          className="rounded-xl"
        />
      </div>

    </section>
  );
}
