import { createBrowserClient } from "@supabase/ssr";

const BUCKET = "minimax-media";
let client;
const supabase = () =>
  (client ??= createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
  ));

// Phone photos can be 10+ MB. Shrink to at most 2400px on the long side as a JPEG,
// so pages stay fast no matter what is uploaded.
async function shrink(file, max = 2400) {
  const bitmap = await createImageBitmap(file, {
    imageOrientation: "from-image",
  });
  const scale = Math.min(1, max / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#ffffff"; // transparent PNGs get a white background, not black
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close?.();
  return new Promise((resolve, reject) =>
    canvas.toBlob(
      (b) => (b ? resolve(b) : reject(new Error("Could not read image"))),
      "image/jpeg",
      0.85,
    ),
  );
}

// Uploads as the signed-in admin (storage rules only let admins write) and returns the public URL.
export async function uploadImage(file, folder) {
  if (!file.type.startsWith("image/")) throw new Error("Þetta er ekki mynd.");
  const blob = await shrink(file);
  const name = `${folder}/${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}.jpg`;
  const { error } = await supabase()
    .storage.from(BUCKET)
    .upload(name, blob, {
      contentType: "image/jpeg",
      cacheControl: "31536000",
      upsert: false,
    });
  if (error) throw error;
  return supabase().storage.from(BUCKET).getPublicUrl(name).data.publicUrl;
}
