import "server-only";

import { assetIdFromReference, getAsset } from "@/lib/cloudflare/assets";

export async function isOwnedServeTeamImage(reference: string, ownerId: string): Promise<boolean> {
  const assetId = assetIdFromReference(reference);
  if (!assetId) return false;
  const asset = await getAsset(assetId);
  return Boolean(
    asset
    && asset.ownerId === ownerId
    && asset.productKind === "design"
    && asset.purpose === "product_image"
    && asset.visibility === "public"
    && asset.status === "ready"
    && asset.contentType.startsWith("image/"),
  );
}
