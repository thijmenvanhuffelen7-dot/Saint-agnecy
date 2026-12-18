import Button from "@/components/Button";

export default function NotFound() {
  return (
    <section className="container-x flex min-h-[80svh] flex-col items-start justify-center pt-32">
      <p className="mb-6 text-sm text-bone/50">404</p>
      <h1 className="font-display text-[20vw] md:text-[12vw]">
        Niet gevonden<span className="text-saint">.</span>
      </h1>
      <div className="mt-10"><Button href="/">Terug naar home</Button></div>
    </section>
  );
}
