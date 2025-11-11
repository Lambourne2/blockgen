import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";

export default function CanvasPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Nav />
      <main className="flex-1 flex items-center justify-center">
        <div className="text-center max-w-2xl px-4">
          <h1 className="text-4xl font-semibold text-ink mb-4">
            Canvas Coming Soon
          </h1>
          <p className="text-lg text-ink-muted">
            Interactive 3D canvas for visualizing and editing your Minecraft builds will be available here.
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
