import Link from "next/link";
import { Container } from "@/components/ui/Container";

export default function NotFound() {
  return (
    <Container className="flex min-h-[80svh] flex-col items-start justify-center pt-32">
      <p className="eyebrow mb-4">Fora de joc</p>
      <h1 className="text-[9rem] leading-none font-extrabold sm:text-[14rem]">
        4<span className="text-grana">0</span>4
      </h1>
      <p className="text-mist mt-4 max-w-md text-lg">
        Offside. The page you were looking for has been flagged — VAR could not find it either.
      </p>
      <Link
        href="/"
        className="bg-chalk text-night hover:bg-senyera mt-8 rounded-full px-7 py-3.5 font-mono text-xs tracking-[0.18em] uppercase transition-colors"
      >
        Back to the Camp Nou
      </Link>
    </Container>
  );
}
