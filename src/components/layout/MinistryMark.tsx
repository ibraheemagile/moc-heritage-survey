import Image from "next/image";

export function MinistryWordmark({
  height = 40,
  bare = false,
}: {
  height?: number;
  bare?: boolean;
}) {
  const width = Math.round(height * (1024 / 574));
  const img = (
    <Image
      src="/moc-logo.png"
      alt="وزارة الثقافة — Ministry of Culture"
      width={width}
      height={height}
      priority
      style={{ height, width: "auto" }}
    />
  );
  if (bare) return img;
  return (
    <div
      className="inline-flex items-center rounded bg-sand-500 px-2.5 py-1.5"
      style={{ height: height + 12 }}
    >
      {img}
    </div>
  );
}

/** Compact square variant showing only the emblem region. */
export function MinistryMark({ size = 36 }: { size?: number }) {
  return (
    <div
      className="rounded bg-sand-500 flex items-center justify-center overflow-hidden"
      style={{ width: size, height: size, padding: 3 }}
    >
      <div
        aria-label="وزارة الثقافة"
        role="img"
        style={{
          width: "100%",
          height: "100%",
          backgroundImage: "url(/moc-logo.png)",
          backgroundPosition: "top center",
          backgroundRepeat: "no-repeat",
          backgroundSize: "auto 165%",
        }}
      />
    </div>
  );
}
