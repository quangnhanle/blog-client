import { useState } from "react";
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

export default function CreatePostPage() {
  const { user } = useAuth();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const handleSaveDraft = () => {
    localStorage.setItem(
      "post_draft",
      JSON.stringify({ title, content, updatedAt: new Date().toISOString() })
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
            Write a new post in the same editorial system.
          </h1>
          <p className="max-w-2xl text-base leading-7 text-muted-foreground">
            Draft headline and long-form content here. The editor remains behind
            authentication while the public-facing blog pages stay available to
            everyone.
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
            Your drafts are saved locally so you can step away without losing
            progress.
          </p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_280px]">
        <Card className="rounded-[32px] border border-foreground/10 bg-background/80 py-6 shadow-sm">
          <CardHeader className="gap-3">
            <CardTitle className="text-2xl">Create New Post</CardTitle>
            <CardDescription>
              Rich text editor powered by Quill with support for text formatting,
              blockquote, code block, links, image, and video embeds.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="post-title">Title</Label>
              <Input
                id="post-title"
                placeholder="Enter your post title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label>Content</Label>
              <RichTextEditor value={content} onChange={setContent} />
            </div>

            <div className="flex flex-wrap gap-3">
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
              Writing checklist
            </p>
            <div className="mt-4 space-y-3 text-sm leading-6 text-muted-foreground">
              <p>Start with a clear headline that sounds calm and specific.</p>
              <p>Break the article into short, structured sections.</p>
              <p>Use embeds intentionally so the reading flow stays clean.</p>
            </div>
          </div>

          <div className="rounded-[28px] border border-foreground/10 bg-background/80 p-5 shadow-sm">
            <p className="text-sm uppercase tracking-[0.32em] text-muted-foreground">
              Draft saving
            </p>
            <p className="mt-4 text-sm leading-6 text-muted-foreground">
              Clicking "Save Draft" stores the current title and content in
              local storage under <code>post_draft</code>.
            </p>
          </div>
        </aside>
      </div>
    </section>
  );
}
