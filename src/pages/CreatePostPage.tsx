import { useEffect, useRef, useState } from "react";
import { ImagePlus, Plus, Trash2 } from "lucide-react";
import { Link } from "react-router";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import RichTextEditor from "@/components/editor/RichTextEditor";

type MediaType = "image" | "video";

interface TextContentBlock {
  id: string;
  type: "text";
  value: string;
}

interface MediaContentBlock {
  id: string;
  type: "media";
  mediaType: MediaType;
  file: File | null;
  fileName: string;
  url: string;
}

type ContentBlock = TextContentBlock | MediaContentBlock;

interface CreatePostDraft {
  title: string;
  contentBlocks: ContentBlock[];
}

function createBlockId() {
  return (
    globalThis.crypto?.randomUUID?.() ??
    `${Date.now()}-${Math.random().toString(36).slice(2)}`
  );
}

function isBlobUrl(url: string) {
  return url.startsWith("blob:");
}

function revokePreviewUrl(url: string) {
  if (url && isBlobUrl(url)) {
    URL.revokeObjectURL(url);
  }
}

function createTextBlock(value = ""): TextContentBlock {
  return {
    id: createBlockId(),
    type: "text",
    value,
  };
}

function createMediaBlock(): MediaContentBlock {
  return {
    id: createBlockId(),
    type: "media",
    mediaType: "image",
    file: null,
    fileName: "",
    url: "",
  };
}

function getInitialDraft(): CreatePostDraft {
  const fallbackDraft = {
    title: "",
    contentBlocks: [createTextBlock()],
  };

  if (typeof window === "undefined") {
    return fallbackDraft;
  }

  try {
    const rawDraft = window.localStorage.getItem("post_draft");

    if (!rawDraft) {
      return fallbackDraft;
    }

    const parsedDraft = JSON.parse(rawDraft) as {
      title?: unknown;
      content?: unknown;
      contentBlocks?: unknown;
    };

    const title =
      typeof parsedDraft.title === "string" ? parsedDraft.title : "";

    if (Array.isArray(parsedDraft.contentBlocks)) {
      const contentBlocks = parsedDraft.contentBlocks.reduce<ContentBlock[]>(
        (blocks, item) => {
          if (!item || typeof item !== "object") {
            return blocks;
          }

          const block = item as Record<string, unknown>;
          const id =
            typeof block.id === "string" && block.id.length > 0
              ? block.id
              : createBlockId();

          if (block.type === "text") {
            blocks.push({
              id,
              type: "text",
              value: typeof block.value === "string" ? block.value : "",
            });
          }

          if (block.type === "media") {
            const previewUrl =
              typeof block.previewUrl === "string"
                ? block.previewUrl
                : typeof block.url === "string"
                  ? block.url
                  : "";

            blocks.push({
              id,
              type: "media",
              mediaType: block.mediaType === "video" ? "video" : "image",
              file: null,
              fileName:
                typeof block.fileName === "string" ? block.fileName : "",
              url: isBlobUrl(previewUrl) ? "" : previewUrl,
            });
          }

          return blocks;
        },
        []
      );

      return {
        title,
        contentBlocks:
          contentBlocks.length > 0 ? contentBlocks : fallbackDraft.contentBlocks,
      };
    }

    if (typeof parsedDraft.content === "string") {
      return {
        title,
        contentBlocks: [createTextBlock(parsedDraft.content)],
      };
    }

    return fallbackDraft;
  } catch {
    return fallbackDraft;
  }
}

export default function CreatePostPage() {
  const { user } = useAuth();
  const [initialDraft] = useState(getInitialDraft);
  const [title, setTitle] = useState(initialDraft.title);
  const [contentBlocks, setContentBlocks] = useState<ContentBlock[]>(
    initialDraft.contentBlocks
  );
  const contentBlocksRef = useRef(contentBlocks);

  useEffect(() => {
    contentBlocksRef.current = contentBlocks;
  }, [contentBlocks]);

  useEffect(() => {
    return () => {
      contentBlocksRef.current.forEach((block) => {
        if (block.type === "media") {
          revokePreviewUrl(block.url);
        }
      });
    };
  }, []);

  const textBlockCount = contentBlocks.filter(
    (block) => block.type === "text"
  ).length;
  const mediaBlockCount = contentBlocks.length - textBlockCount;

  const updateTextBlock = (blockId: string, value: string) => {
    setContentBlocks((currentBlocks) =>
      currentBlocks.map((block) =>
        block.id === blockId && block.type === "text"
          ? { ...block, value }
          : block
      )
    );
  };

  const handleMediaFileChange = (blockId: string, file: File | null) => {
    setContentBlocks((currentBlocks) =>
      currentBlocks.map((block) => {
        if (block.id !== blockId || block.type !== "media") {
          return block;
        }

        revokePreviewUrl(block.url);

        if (!file) {
          return {
            ...block,
            file: null,
            fileName: "",
            url: "",
          };
        }

        const mediaType = file.type.startsWith("video/") ? "video" : "image";

        return {
          ...block,
          mediaType,
          file,
          fileName: file.name,
          url: URL.createObjectURL(file),
        };
      })
    );
  };

  const addTextBlock = () => {
    setContentBlocks((currentBlocks) => [...currentBlocks, createTextBlock()]);
  };

  const addMediaBlock = () => {
    setContentBlocks((currentBlocks) => [...currentBlocks, createMediaBlock()]);
  };

  const removeBlock = (blockId: string) => {
    setContentBlocks((currentBlocks) => {
      if (currentBlocks.length === 1) {
        return currentBlocks;
      }

      const blockToRemove = currentBlocks.find((block) => block.id === blockId);
      if (blockToRemove?.type === "media") {
        revokePreviewUrl(blockToRemove.url);
      }

      return currentBlocks.filter((block) => block.id !== blockId);
    });
  };

  const handleSaveDraft = () => {
    localStorage.setItem(
      "post_draft",
      JSON.stringify({
        title,
        contentBlocks: contentBlocks.map((block) =>
          block.type === "text"
            ? block
            : {
              id: block.id,
              type: block.type,
              mediaType: block.mediaType,
              fileName: block.fileName,
              file: block.file,
              url: isBlobUrl(block.url) ? "" : block.url,
            }
        ),
        updatedAt: new Date().toISOString(),
      })
    );
  };

  return (
    <section className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 py-12 sm:px-6 lg:px-8">
      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
        <div className="space-y-4">
          <p className="text-sm uppercase tracking-[0.32em] text-muted-foreground">
            Protected editor
          </p>
          <h1 className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
            Build your post with stacked content boxes.
          </h1>
          <p className="max-w-2xl text-base leading-7 text-muted-foreground">
            Start with a title, then compose the article as a list of text and
            media blocks. Media is now selected directly from your computer and
            previewed immediately in each block.
          </p>
        </div>

        <div className="rounded-[32px] border border-foreground/10 bg-background/80 p-6 shadow-sm">
          <p className="text-sm uppercase tracking-[0.32em] text-muted-foreground">
            Authoring session
          </p>
          <p className="mt-4 text-2xl font-semibold tracking-tight text-foreground">
            {user?.preferred_username}
          </p>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            Text and captions are saved locally. Chosen local files need to be
            selected again after a page reload.
          </p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_280px]">
        <Card className="rounded-[16px] border border-foreground/10 bg-background/80 py-6 shadow-sm">
          <CardHeader className="gap-3">
            <CardTitle className="text-2xl">Create New Post</CardTitle>
            <CardDescription>
              Add a title box, then build the body with Quill text editors and
              media blocks that upload from your computer.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="post-title">Title</Label>
              <Input
                id="post-title"
                className="h-11 rounded-xl px-4 text-base"
                placeholder="Enter your post title"
                value={title}
                onChange={(event) => setTitle(event.target.value)}
              />
            </div>

            <div className="space-y-4">
              <Label>Contents</Label>

              <div className="space-y-4">
                {contentBlocks.map((block, index) => (
                  <div
                    key={block.id}
                  >
                    {block.type === "text" ? (
                      <div className="group/text-block relative mt-4 space-y-2">
                        <RichTextEditor
                          value={block.value}
                          onChange={(value) => updateTextBlock(block.id, value)}
                          placeholder={`Write section ${index + 1}...`}
                        />
                        <div className="absolute right-2 top-2 flex flex-wrap items-start justify-between gap-3">
                          <Button
                            type="button"
                            variant="ghost"
                            className="opacity-25 transition-opacity duration-200 hover:opacity-100 group-hover/text-block:opacity-100"
                            onClick={() => removeBlock(block.id)}
                            disabled={contentBlocks.length === 1}
                          >
                            <Trash2 className="size-4" />
                            Remove
                          </Button>
                        </div>
                      </div>
                    ) : (
                      <div className="mt-4 space-y-4">
                        {block.url ? (
                          <>
                            {block.mediaType === "image" ? (
                              <img
                                src={block.url}
                                className="max-h-96 w-full rounded-[16px] object-cover"
                              />
                            ) : (
                              <video
                                controls
                                className="max-h-96 w-full rounded-[16px] bg-black"
                                src={block.url}
                              />
                            )}
                          </>
                        ) : (
                          <div className="space-y-2">
                            <Input
                              id={`media-file-${block.id}`}
                              type="file"
                              accept="image/*,video/*"
                              className="items-center rounded-xl px-3 file:mr-3 file:rounded-lg file:bg-muted"
                              onChange={(event) =>
                                handleMediaFileChange(
                                  block.id,
                                  event.target.files?.[0] ?? null
                                )
                              }
                            />
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="flex justify-center flex-wrap gap-3 border-t border-border/80 pt-4">
              <Button type="button" onClick={addTextBlock}>
                <Plus className="size-4" />
                Add Text
              </Button>
              <Button type="button" onClick={addMediaBlock}>
                <ImagePlus className="size-4" />
                Add Media
              </Button>
            </div>

            <div className="flex flex-wrap gap-3 border-t border-border/80 pt-4">
              <Button type="button" onClick={handleSaveDraft}>
                Save Draft
              </Button>
              <Button type="button" variant="outline" render={<Link to="/" />}>
                Back Home
              </Button>
            </div>
          </CardContent>
        </Card>

        <aside className="space-y-4">
          <div className="rounded-[28px] border border-foreground/10 bg-background/80 p-5 shadow-sm">
            <p className="text-sm uppercase tracking-[0.32em] text-muted-foreground">
              Content summary
            </p>
            <div className="mt-4 space-y-3 text-sm leading-6 text-muted-foreground">
              <p>Total boxes: {contentBlocks.length}</p>
              <p>Text boxes: {textBlockCount}</p>
              <p>Media boxes: {mediaBlockCount}</p>
            </div>
          </div>

          <div className="rounded-[28px] border border-foreground/10 bg-background/80 p-5 shadow-sm">
            <p className="text-sm uppercase tracking-[0.32em] text-muted-foreground">
              Writing checklist
            </p>
            <div className="mt-4 space-y-3 text-sm leading-6 text-muted-foreground">
              <p>Start with a strong title and one opening text block.</p>
              <p>Use media boxes between sections to break up the reading flow.</p>
              <p>Choose files from your computer and verify the preview.</p>
            </div>
          </div>

          <div className="rounded-[28px] border border-foreground/10 bg-background/80 p-5 shadow-sm">
            <p className="text-sm uppercase tracking-[0.32em] text-muted-foreground">
              Draft saving
            </p>
            <p className="mt-4 text-sm leading-6 text-muted-foreground">
              Draft saving keeps the title, text blocks, captions, and file
              names. Local media files are not stored in <code>localStorage</code>,
              so you will need to reselect them after reloading the page.
            </p>
          </div>
        </aside>
      </div>
    </section>
  );
}
