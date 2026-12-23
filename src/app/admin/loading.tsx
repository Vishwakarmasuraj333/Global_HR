import { Loader } from "@/components/ui/Loader";

export default function AdminLoading() {
  return (
    <div className="min-h-screen bg-[#050506] flex items-center justify-center p-6">
      <div className="text-center space-y-4">
        <Loader label="Loading Global HR Admin Console..." />
      </div>
    </div>
  );
}
