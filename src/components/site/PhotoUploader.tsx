"use client";

import { useRef } from "react";
import type { PhotoEntry } from "@/lib/types";
import { downsampleImage, uid } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";

const LABELS = ["مدخل", "واجهة", "خدمات", "داخلي", "محيط", "عام"];

export function PhotoUploader({
  photos,
  onChange,
}: {
  photos: PhotoEntry[];
  onChange: (photos: PhotoEntry[]) => void;
}) {
  const inputRef = useRef<HTMLInputElement>(null);

  async function handleFiles(files: FileList | null) {
    if (!files) return;
    const next: PhotoEntry[] = [...photos];
    for (const file of Array.from(files)) {
      try {
        const dataUrl = await downsampleImage(file);
        next.push({
          id: uid("p"),
          dataUrl,
          label: "عام",
          capturedAt: new Date().toISOString(),
        });
      } catch {
        /* ignore */
      }
    }
    onChange(next);
    if (inputRef.current) inputRef.current.value = "";
  }

  return (
    <div>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        capture="environment"
        multiple
        className="hidden"
        onChange={(e) => handleFiles(e.target.files)}
      />

      {photos.length === 0 ? (
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="w-full border border-dashed border-ink-300 rounded-md p-10 text-center hover:border-amber-500 hover:bg-amber-50/60 transition-colors"
        >
          <div className="mx-auto mb-3 h-10 w-10 rounded-full bg-ink-100 text-amber-500 flex items-center justify-center">
            <Icon name="upload" size={20} />
          </div>
          <div className="font-arabic font-bold text-[15px] text-ink-900 mb-1">
            إضافة صور الموقع
          </div>
          <div className="text-[12.5px] text-ink-500">
            من الكاميرا أو المعرض — يتم ضغطها تلقائياً قبل الحفظ
          </div>
        </button>
      ) : (
        <div className="space-y-3">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {photos.map((p) => (
              <div
                key={p.id}
                className="relative rounded overflow-hidden border border-ink-200 group"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={p.dataUrl}
                  alt={p.label}
                  className="w-full h-32 object-cover"
                />
                <select
                  value={p.label}
                  onChange={(e) =>
                    onChange(
                      photos.map((x) =>
                        x.id === p.id ? { ...x, label: e.target.value } : x,
                      ),
                    )
                  }
                  className="absolute bottom-1.5 start-1.5 text-[11px] bg-white/95 text-ink-800 border border-ink-200 rounded px-1.5 py-0.5"
                >
                  {LABELS.map((l) => (
                    <option key={l}>{l}</option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={() => onChange(photos.filter((x) => x.id !== p.id))}
                  className="absolute top-1.5 end-1.5 bg-orange-500 text-white h-6 w-6 rounded opacity-0 group-hover:opacity-100 transition-opacity inline-flex items-center justify-center"
                  aria-label="حذف الصورة"
                >
                  <Icon name="x" size={12} />
                </button>
              </div>
            ))}

            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              className="h-32 rounded border border-dashed border-ink-300 text-ink-500 hover:border-amber-500 hover:text-amber-600 hover:bg-amber-50/60 transition-colors flex flex-col items-center justify-center gap-1"
            >
              <Icon name="plus" size={18} />
              <span className="text-[11.5px] font-medium">إضافة صور</span>
            </button>
          </div>
          <div className="flex items-center justify-between text-[12px] text-ink-500">
            <span className="tabular-nums">{photos.length} صورة مرفوعة</span>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => onChange([])}
            >
              مسح الكل
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
