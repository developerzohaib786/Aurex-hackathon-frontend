import { NextResponse } from "next/server";
import { ImageKit, toFile } from "@imagekit/nodejs";

// SDK reads IMAGEKIT_PRIVATE_KEY from env automatically
const imagekit = new ImageKit();

const FOLDER_MAP: Record<string, string> = {
  image: "/images",
  video: "/videos",
  document: "/documents",
};

export async function POST(req: Request) {
  const formData = await req.formData();
  const file = formData.get("file") as File | null;
  const fileType = formData.get("fileType") as string | null;

  if (!file) {
    return NextResponse.json({ error: "No file provided." }, { status: 400 });
  }

  const type = fileType?.toLowerCase();
  if (!type || !["image", "video", "document"].includes(type)) {
    return NextResponse.json(
      { error: "fileType must be 'image', 'video', or 'document'." },
      { status: 400 }
    );
  }

  const folder = FOLDER_MAP[type];
  const buffer = Buffer.from(await file.arrayBuffer());
  const uploadFile = await toFile(buffer, file.name, { type: file.type });

  const response = await imagekit.beta.v2.files.upload({
    file: uploadFile,
    fileName: file.name,
    folder,
    useUniqueFileName: true,
  });

  return NextResponse.json({
    url: response.url,
    fileId: response.fileId,
    name: response.name,
    size: response.size,
    fileType: response.fileType,
  });
}
