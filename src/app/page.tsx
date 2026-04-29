import Image from "next/image";

export default function Home() {
  return (
    <div>
      <h2 className="text-4xl mb-6">
        Stay Positive ✨
      </h2>

      <Image
        src="/quote.jpg"
        alt="Motivation"
        width={600}
        height={400}
        className="mx-auto rounded-lg shadow-md mb-6"
      />

      <p className="text-xl italic">
        "Success is not final, failure is not fatal: It is the courage to continue that counts."
      </p>
    </div>
  );
}