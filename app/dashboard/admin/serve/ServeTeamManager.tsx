"use client";

import { ChangeEvent, FormEvent, useCallback, useEffect, useState } from "react";
import { ImagePlus, Trash2 } from "lucide-react";

import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import RichTextEditor from "@/components/ui/RichTextEditor";
import StatusCard from "@/components/ui/StatusCard";
import { useAsyncAction } from "@/hooks/useAsyncAction";
import { uploadAsset } from "@/lib/cloudflare/uploadAsset";
import { SERVE_TEAM_SOCIAL_LABELS, SERVE_TEAM_SOCIAL_PLATFORMS } from "@/lib/serve/team";
import type { ServeTeamGalleryImage, ServeTeamMember, ServeTeamSocialLinks } from "@/lib/serve/types";

interface TeamDraft {
  name: string;
  role: string;
  description: string;
  profile_image_url: string;
  social_links: ServeTeamSocialLinks;
  sort_order: number;
  published: boolean;
}

async function requestJson<T>(url: string, init?: RequestInit): Promise<T> {
  const response = await fetch(url, {
    ...init,
    headers: { "Content-Type": "application/json", ...init?.headers },
  });
  const payload = await response.json();
  if (!response.ok) throw new Error(payload.error ?? "The request could not be completed.");
  return payload as T;
}

async function discardUploadedAsset(reference: string) {
  await requestJson("/api/storage/assets/delete", {
    method: "POST",
    body: JSON.stringify({ reference }),
  });
}

function SocialLinkFields({
  values,
  onChange,
}: {
  values: ServeTeamSocialLinks;
  onChange: (platform: keyof ServeTeamSocialLinks, value: string) => void;
}) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {SERVE_TEAM_SOCIAL_PLATFORMS.map((platform) => (
        <Input
          key={platform}
          label={`${SERVE_TEAM_SOCIAL_LABELS[platform]} URL (optional)`}
          type="url"
          value={values[platform] ?? ""}
          onChange={(event) => onChange(platform, event.target.value)}
        />
      ))}
    </div>
  );
}

function TeamGalleryImageEditor({
  image,
  onSaved,
  onDelete,
  deleting,
}: {
  image: ServeTeamGalleryImage;
  onSaved: (image: ServeTeamGalleryImage) => void;
  onDelete: (image: ServeTeamGalleryImage) => void;
  deleting: boolean;
}) {
  const [caption, setCaption] = useState(image.caption);
  const saveAction = useAsyncAction({
    action: () => requestJson<{ image: ServeTeamGalleryImage }>("/api/serve/team/gallery", {
      method: "PATCH",
      body: JSON.stringify({ id: image.id, caption }),
    }),
    successMessage: "Photo caption saved.",
    onSuccess: (result) => {
      setCaption(result.image.caption);
      onSaved(result.image);
    },
  });

  return (
    <article className="grid min-w-0 gap-3 rounded-xl border border-slate-200 bg-white p-3 dark:border-slate-700 dark:bg-slate-900 sm:grid-cols-[8rem_minmax(0,1fr)]">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={image.image_url} alt={caption || "SERVE team gallery image"} className="aspect-[4/3] w-full rounded-lg bg-slate-100 object-cover dark:bg-slate-950" />
      <div className="min-w-0 space-y-3">
        <Input label="Photo caption (optional)" maxLength={500} value={caption} onChange={(event) => { setCaption(event.target.value); saveAction.reset(); }} />
        {saveAction.successMessage ? <StatusCard kind="success" title={saveAction.successMessage} /> : null}
        {saveAction.errorMessage ? <StatusCard kind="error" title="Caption not saved" description={saveAction.errorMessage} /> : null}
        <div className="flex flex-wrap gap-2">
          <Button
            size="sm"
            loading={saveAction.isLoading}
            loadingText="Saving..."
            disabled={caption.trim() === image.caption}
            onClick={() => void saveAction.run()}
          >
            Save caption
          </Button>
          <Button
            variant="danger"
            size="sm"
            loading={deleting}
            disabled={deleting}
            onClick={() => {
              if (window.confirm("Remove this photo from the team member's public gallery?")) onDelete(image);
            }}
          >
            <Trash2 className="h-4 w-4" />Remove photo
          </Button>
        </div>
      </div>
    </article>
  );
}

function TeamMemberEditor({
  member,
  onSaved,
  onRemove,
  removing,
}: {
  member: ServeTeamMember;
  onSaved: () => Promise<void>;
  onRemove: (member: ServeTeamMember) => void;
  removing: boolean;
}) {
  const [draft, setDraft] = useState<TeamDraft>({
    name: member.name,
    role: member.role,
    description: member.description,
    profile_image_url: member.profile_image_url,
    social_links: member.social_links ?? {},
    sort_order: member.sort_order,
    published: member.published,
  });
  const [profileFile, setProfileFile] = useState<File | null>(null);
  const [galleryFiles, setGalleryFiles] = useState<File[]>([]);
  const [galleryCaption, setGalleryCaption] = useState("");
  const [cleanupWarning, setCleanupWarning] = useState("");

  const saveAction = useAsyncAction({
    action: async () => {
      let uploadedProfile: string | null = null;
      let profileImageUrl = draft.profile_image_url;
      if (profileFile) {
        const uploaded = await uploadAsset(profileFile, "serve/team/profile", "product_image");
        uploadedProfile = uploaded.url;
        profileImageUrl = uploaded.url;
      }

      try {
        const result = await requestJson<{ member: ServeTeamMember; cleanupWarning?: string }>("/api/serve/team/member", {
          method: "PATCH",
          body: JSON.stringify({
            id: member.id,
            ...draft,
            profile_image_url: profileImageUrl,
          }),
        });
        return result;
      } catch (error) {
        if (uploadedProfile) {
          try {
            await discardUploadedAsset(uploadedProfile);
          } catch (cleanupError) {
            throw new Error(`${error instanceof Error ? error.message : "The profile could not be saved."} The new image also needs manual storage cleanup: ${cleanupError instanceof Error ? cleanupError.message : "cleanup failed."}`);
          }
        }
        throw error;
      }
    },
    successMessage: "Team member updated.",
    onSuccess: async (result) => {
      setDraft({
        name: result.member.name,
        role: result.member.role,
        description: result.member.description,
        profile_image_url: result.member.profile_image_url,
        social_links: result.member.social_links ?? {},
        sort_order: result.member.sort_order,
        published: result.member.published,
      });
      setProfileFile(null);
      setCleanupWarning(result.cleanupWarning ?? "");
      await onSaved();
    },
  });

  const galleryAction = useAsyncAction({
    action: async () => {
      if (!galleryFiles.length) throw new Error("Choose one or more gallery images.");
      let added = 0;
      try {
        for (const file of galleryFiles) {
          if (!file.type.startsWith("image/")) throw new Error(`"${file.name}" is not an image.`);
          const uploaded = await uploadAsset(file, "serve/team/gallery", "product_image");
          try {
            await requestJson("/api/serve/team/gallery", {
              method: "POST",
              body: JSON.stringify({
                team_member_id: member.id,
                image_url: uploaded.url,
                caption: galleryCaption.trim() || file.name,
              }),
            });
          } catch (error) {
            try {
              await discardUploadedAsset(uploaded.url);
            } catch (cleanupError) {
              throw new Error(`${error instanceof Error ? error.message : "The gallery photo could not be saved."} The uploaded image also needs manual storage cleanup: ${cleanupError instanceof Error ? cleanupError.message : "cleanup failed."}`);
            }
            throw error;
          }
          added += 1;
          setGalleryFiles((current) => current.filter((selected) => selected !== file));
        }
        return added;
      } finally {
        await onSaved();
      }
    },
    successMessage: (count) => `${count} ${count === 1 ? "photo" : "photos"} added to the gallery.`,
    onSuccess: () => {
      setGalleryFiles([]);
      setGalleryCaption("");
    },
  });

  const deleteGalleryAction = useAsyncAction({
    action: (image: ServeTeamGalleryImage) => requestJson<{ cleanupWarning?: string }>("/api/serve/team/gallery", {
      method: "DELETE",
      body: JSON.stringify({ id: image.id }),
    }),
    successMessage: "Photo removed from the gallery.",
    onSuccess: async (result) => {
      setCleanupWarning(result.cleanupWarning ?? "");
      await onSaved();
    },
  });

  const update = (key: keyof TeamDraft, value: string | number | boolean) => {
    setDraft((current) => ({ ...current, [key]: value }));
    saveAction.reset();
  };

  const updateSocialLink = (platform: keyof ServeTeamSocialLinks, value: string) => {
    setDraft((current) => ({
      ...current,
      social_links: { ...current.social_links, [platform]: value },
    }));
    saveAction.reset();
  };

  const selectGalleryFiles = (event: ChangeEvent<HTMLInputElement>) => {
    setGalleryFiles(Array.from(event.target.files ?? []));
    galleryAction.reset();
  };

  const removeProfile = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    void saveAction.run();
  };

  return (
    <article className="space-y-5 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-900 sm:p-6">
      {cleanupWarning ? <StatusCard kind="warning" title={cleanupWarning} /> : null}
      {saveAction.successMessage ? <StatusCard kind="success" title={saveAction.successMessage} /> : null}
      {saveAction.errorMessage ? <StatusCard kind="error" title="Team member not saved" description={saveAction.errorMessage} /> : null}
      {deleteGalleryAction.isLoading ? <StatusCard kind="loading" title="Removing team photo" /> : null}
      {deleteGalleryAction.successMessage ? <StatusCard kind="success" title={deleteGalleryAction.successMessage} /> : null}
      {deleteGalleryAction.errorMessage ? <StatusCard kind="error" title="Team photo could not be removed" description={deleteGalleryAction.errorMessage} /> : null}

      <form onSubmit={removeProfile} className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-[9rem_minmax(0,1fr)]">
          <div className="space-y-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={draft.profile_image_url} alt={`Current profile for ${draft.name}`} className="aspect-square w-full rounded-xl bg-slate-100 object-cover dark:bg-slate-950" />
            <label className="block cursor-pointer text-center text-xs font-semibold text-blue-700 underline dark:text-blue-300">
              {profileFile?.name ?? "Replace profile image"}
              <input
                type="file"
                accept="image/*"
                className="sr-only"
                disabled={saveAction.isLoading}
                onChange={(event) => { setProfileFile(event.target.files?.[0] ?? null); saveAction.reset(); }}
              />
            </label>
          </div>
          <div className="grid min-w-0 gap-3 sm:grid-cols-[5.5rem_minmax(0,1fr)]">
            <Input label="Display order" type="number" min={0} max={2147483647} required value={draft.sort_order} onChange={(event) => update("sort_order", Number(event.target.value))} />
            <Input label="Full name" required maxLength={160} value={draft.name} onChange={(event) => update("name", event.target.value)} />
            <div className="sm:col-start-2">
              <Input label="Role or title (optional)" maxLength={160} value={draft.role} onChange={(event) => update("role", event.target.value)} />
            </div>
          </div>
        </div>
        <div className="space-y-1.5 text-sm font-medium text-slate-700 dark:text-slate-200">
          <p>Biography or description (optional)</p>
          <RichTextEditor
            value={draft.description}
            onChange={(description) => update("description", description)}
            placeholder=""
            ariaLabel={`Description for ${draft.name}`}
          />
        </div>
        <div>
          <h4 className="mb-3 text-sm font-bold text-slate-900 dark:text-white">Social links</h4>
          <SocialLinkFields values={draft.social_links} onChange={updateSocialLink} />
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <label className="flex items-center gap-2 text-sm font-medium text-slate-700 dark:text-slate-200">
            <input type="checkbox" checked={draft.published} onChange={(event) => update("published", event.target.checked)} className="h-4 w-4 accent-blue-600" />
            Visible on public About page
          </label>
          <div className="flex flex-wrap gap-2">
            <Button type="submit" loading={saveAction.isLoading} loadingText="Saving...">Save profile</Button>
            <Button type="button" variant="danger" loading={removing} loadingText="Removing..." onClick={() => {
              if (window.confirm(`Remove ${member.name} and all of their gallery photos?`)) onRemove(member);
            }}>
              <Trash2 className="h-4 w-4" />Remove member
            </Button>
          </div>
        </div>
      </form>

      <section className="space-y-4 border-t border-slate-200 pt-5 dark:border-slate-700" aria-label={`${member.name} photo gallery management`}>
        <div>
          <h4 className="font-bold text-slate-950 dark:text-white">Profile photo gallery</h4>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">Add as many additional images as you need. Images use your configured Cloudflare storage allowance.</p>
        </div>
        <form onSubmit={(event) => { event.preventDefault(); void galleryAction.run(); }} className="grid gap-3 rounded-xl border border-blue-200 bg-blue-50 p-4 dark:border-blue-900 dark:bg-blue-950/30 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto]">
          <label className="flex min-w-0 cursor-pointer items-center gap-2 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200">
            <ImagePlus className="h-5 w-5 shrink-0" />
            <span className="min-w-0 break-all">{galleryFiles.length ? `${galleryFiles.length} image${galleryFiles.length === 1 ? "" : "s"} selected` : "Choose images"}</span>
            <input type="file" accept="image/*" multiple className="sr-only" disabled={galleryAction.isLoading} onChange={selectGalleryFiles} />
          </label>
          <Input label="Caption for selected images (optional)" value={galleryCaption} onChange={(event) => { setGalleryCaption(event.target.value); galleryAction.reset(); }} />
          <div className="flex items-end">
            <Button type="submit" loading={galleryAction.isLoading} loadingText="Uploading..." disabled={!galleryFiles.length} className="w-full">
              Add photos
            </Button>
          </div>
          {galleryAction.successMessage ? <div className="sm:col-span-full"><StatusCard kind="success" title={galleryAction.successMessage} /></div> : null}
          {galleryAction.errorMessage ? <div className="sm:col-span-full"><StatusCard kind="error" title="Gallery upload could not be completed" description={galleryAction.errorMessage} /></div> : null}
        </form>
        {member.gallery.length ? (
          <div className="grid gap-3 xl:grid-cols-2">
            {member.gallery.map((image) => (
              <TeamGalleryImageEditor
                key={image.id}
                image={image}
                onSaved={() => { void onSaved(); }}
                onDelete={(selected) => { setCleanupWarning(""); void deleteGalleryAction.run(selected); }}
                deleting={deleteGalleryAction.isLoading}
              />
            ))}
          </div>
        ) : (
          <StatusCard kind="info" title="No additional photos yet" description="The profile photo will still appear in the public team gallery." />
        )}
      </section>
    </article>
  );
}

export default function ServeTeamManager() {
  const [members, setMembers] = useState<ServeTeamMember[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [profileFile, setProfileFile] = useState<File | null>(null);
  const [draft, setDraft] = useState<TeamDraft>({
    name: "",
    role: "",
    description: "",
    profile_image_url: "",
    social_links: {},
    sort_order: 10,
    published: true,
  });
  const [cleanupWarning, setCleanupWarning] = useState("");

  const reload = useCallback(async () => {
    setLoading(true);
    setLoadError("");
    try {
      const result = await requestJson<{ members: ServeTeamMember[] }>("/api/serve/team/manage");
      setMembers(result.members);
      setDraft((current) => ({
        ...current,
        sort_order: Math.max(0, ...result.members.map((member) => member.sort_order)) + 10,
      }));
    } catch (caught) {
      setLoadError(caught instanceof Error ? caught.message : "Could not load the SERVE team.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => void reload(), 0);
    return () => window.clearTimeout(timer);
  }, [reload]);

  const addAction = useAsyncAction({
    action: async () => {
      if (!profileFile) throw new Error("Choose a profile image.");
      if (!profileFile.type.startsWith("image/")) throw new Error("Choose an image file.");
      if (!draft.name.trim()) throw new Error("Enter the team member's name.");

      const uploaded = await uploadAsset(profileFile, "serve/team/profile", "product_image");
      try {
        return await requestJson<{ member: ServeTeamMember }>("/api/serve/team", {
          method: "POST",
          body: JSON.stringify({ ...draft, profile_image_url: uploaded.url }),
        });
      } catch (error) {
        try {
          await discardUploadedAsset(uploaded.url);
        } catch (cleanupError) {
          throw new Error(`${error instanceof Error ? error.message : "The team member could not be added."} The uploaded image also needs manual storage cleanup: ${cleanupError instanceof Error ? cleanupError.message : "cleanup failed."}`);
        }
        throw error;
      }
    },
    successMessage: "Team member added.",
    onSuccess: async () => {
      setProfileFile(null);
      setDraft((current) => ({
        name: "",
        role: "",
        description: "",
        profile_image_url: "",
        social_links: {},
        sort_order: current.sort_order + 10,
        published: true,
      }));
      await reload();
    },
  });

  const deleteAction = useAsyncAction({
    action: (member: ServeTeamMember) => requestJson<{ cleanupWarning?: string }>("/api/serve/team/member", {
      method: "DELETE",
      body: JSON.stringify({ id: member.id }),
    }),
    successMessage: "Team member and their photo gallery removed.",
    onSuccess: async (result) => {
      setCleanupWarning(result.cleanupWarning ?? "");
      await reload();
    },
  });

  const updateDraft = (key: keyof TeamDraft, value: string | number | boolean) => {
    setDraft((current) => ({ ...current, [key]: value }));
    addAction.reset();
  };

  const updateSocialLink = (platform: keyof ServeTeamSocialLinks, value: string) => {
    setDraft((current) => ({
      ...current,
      social_links: { ...current.social_links, [platform]: value },
    }));
    addAction.reset();
  };

  const addMember = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setCleanupWarning("");
    void addAction.run();
  };

  return (
    <section className="space-y-6" aria-labelledby="serve-team-heading">
      <header>
        <h2 id="serve-team-heading" className="text-xl font-bold text-slate-950 dark:text-white">SERVE team</h2>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">Add as many team profiles as needed, with rich-text biographies, social links, a profile photo, and an uncapped photo gallery.</p>
      </header>

      {cleanupWarning ? <StatusCard kind="warning" title={cleanupWarning} /> : null}
      {addAction.successMessage ? <StatusCard kind="success" title={addAction.successMessage} /> : null}
      {addAction.errorMessage ? <StatusCard kind="error" title="Team member could not be added" description={addAction.errorMessage} /> : null}
      {deleteAction.isLoading ? <StatusCard kind="loading" title="Removing team member and photos" /> : null}
      {deleteAction.successMessage ? <StatusCard kind="success" title={deleteAction.successMessage} /> : null}
      {deleteAction.errorMessage ? <StatusCard kind="error" title="Team member could not be removed" description={deleteAction.errorMessage} /> : null}
      {loading ? <StatusCard kind="loading" title="Loading SERVE team profiles" /> : null}
      {loadError ? <StatusCard kind="error" title="SERVE team could not be loaded" description={loadError} actions={<Button size="sm" onClick={() => void reload()}>Retry</Button>} /> : null}

      <form onSubmit={addMember} className="space-y-4 rounded-2xl border border-blue-200 bg-blue-50 p-4 dark:border-blue-900 dark:bg-blue-950/30 sm:p-6">
        <h3 className="text-lg font-bold text-slate-950 dark:text-white">Add a team member</h3>
        <div className="grid gap-4 sm:grid-cols-[9rem_minmax(0,1fr)]">
          <label className="flex aspect-square cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-slate-300 bg-white p-3 text-center text-sm font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200">
            <ImagePlus className="h-6 w-6" />
            <span className="break-all">{profileFile?.name ?? "Choose profile image"}</span>
            <input
              type="file"
              accept="image/*"
              className="sr-only"
              disabled={addAction.isLoading}
              onChange={(event) => { setProfileFile(event.target.files?.[0] ?? null); addAction.reset(); }}
            />
          </label>
          <div className="grid min-w-0 gap-3 sm:grid-cols-[5.5rem_minmax(0,1fr)]">
            <Input label="Display order" type="number" min={0} max={2147483647} required value={draft.sort_order} onChange={(event) => updateDraft("sort_order", Number(event.target.value))} />
            <Input label="Full name" required maxLength={160} value={draft.name} onChange={(event) => updateDraft("name", event.target.value)} />
            <div className="sm:col-start-2">
              <Input label="Role or title (optional)" maxLength={160} value={draft.role} onChange={(event) => updateDraft("role", event.target.value)} />
            </div>
          </div>
        </div>
        <div className="space-y-1.5 text-sm font-medium text-slate-700 dark:text-slate-200">
          <p>Biography or description (optional)</p>
          <RichTextEditor
            value={draft.description}
            onChange={(description) => updateDraft("description", description)}
            placeholder=""
            ariaLabel="New team member description"
          />
        </div>
        <div>
          <h4 className="mb-3 text-sm font-bold text-slate-900 dark:text-white">Social links</h4>
          <SocialLinkFields values={draft.social_links} onChange={updateSocialLink} />
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <label className="flex items-center gap-2 text-sm font-medium text-slate-700 dark:text-slate-200">
            <input type="checkbox" checked={draft.published} onChange={(event) => updateDraft("published", event.target.checked)} className="h-4 w-4 accent-blue-600" />
            Publish this profile immediately
          </label>
          <Button type="submit" loading={addAction.isLoading} loadingText="Adding..." disabled={!profileFile || !draft.name.trim()}>
            Add team member
          </Button>
        </div>
      </form>

      {!loading && !loadError && members.length === 0 ? (
        <StatusCard kind="info" title="No team members added yet" description="Published profiles will appear on the public About page." />
      ) : null}
      <div className="space-y-5">
        {members.map((member) => (
          <TeamMemberEditor
            key={member.id}
            member={member}
            onSaved={reload}
            onRemove={(selected) => { setCleanupWarning(""); void deleteAction.run(selected); }}
            removing={deleteAction.isLoading}
          />
        ))}
      </div>
    </section>
  );
}
