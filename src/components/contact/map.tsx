import Image from 'next/image';

export function Map() {
  return (
    <div className="h-96 w-full rounded-lg overflow-hidden relative bg-muted">
      <Image
        src="https://placehold.co/1200x800.png"
        data-ai-hint="map city"
        alt="Map placeholder showing company location"
        fill
        className="object-cover"
      />
      <div className="absolute inset-0 bg-primary/20 flex items-center justify-center">
        <div className="bg-background/80 p-4 rounded-md text-center">
          <h3 className="font-semibold text-primary">Company Location</h3>
          <p className="text-sm text-muted-foreground">Interactive map will be loaded here.</p>
        </div>
      </div>
    </div>
  );
}
