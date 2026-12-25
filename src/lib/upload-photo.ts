import { toast } from "sonner";

// Sends the photo to our /api/upload and gives back the link of the photo
export async function uploadPhoto(photo: File): Promise<string | undefined> {
  if (photo.size > 4 * 1024 * 1024) {
    toast.error("The photo must be smaller than 4 MB");
    return;
  }

  const formData = new FormData();
  formData.append("photo", photo);

  const res = await fetch("/api/upload", { method: "POST", body: formData });
  const result = await res.json();

  if (!res.ok) {
    toast.error(result.message);
    return;
  }
  return result.url;
}
