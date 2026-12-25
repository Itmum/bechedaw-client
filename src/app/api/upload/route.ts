import { auth } from "@/lib/auth";

// POST /api/upload sends one photo to ImgBB and gives back its link.
// We do it here and not in the browser, so nobody can see our ImgBB key.
// Docs: https://api.imgbb.com
export async function POST(request: Request) {
  const session = await auth.api.getSession({ headers: request.headers });
  if (session?.user.role !== "seller") {
    return Response.json({ message: "Only sellers can upload photos" }, { status: 403 });
  }

  // 1. Take the photo from the request
  const formData = await request.formData();
  const photo = formData.get("photo");

  if (!(photo instanceof File) || !photo.type.startsWith("image/")) {
    return Response.json({ message: "Please choose a photo" }, { status: 400 });
  }
  // Vercel accepts about 4.5 MB in one request
  if (photo.size > 4 * 1024 * 1024) {
    return Response.json({ message: "The photo must be smaller than 4 MB" }, { status: 400 });
  }

  // 2. Send it to ImgBB
  const imgbbForm = new FormData();
  imgbbForm.append("image", photo);

  const res = await fetch(`https://api.imgbb.com/1/upload?key=${process.env.IMGBB_API_KEY}`, {
    method: "POST",
    body: imgbbForm,
  });
  if (!res.ok) {
    return Response.json({ message: "The upload did not work. Please try again." }, { status: 502 });
  }

  // 3. Give back only the link of the photo
  const result = await res.json();
  return Response.json({ url: result.data.url });
}
