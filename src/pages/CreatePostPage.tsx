import { useState } from "react";
import { Link } from "react-router";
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
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const handleSaveDraft = () => {
    localStorage.setItem(
      "post_draft",
      JSON.stringify({ title, content, updatedAt: new Date().toISOString() })
    );
  };

  return (
    <div className="mx-auto flex min-h-screen w-full max-w-5xl flex-col gap-6 px-4 py-8">
      <Card>
        <CardHeader className="gap-3">
          <CardTitle className="text-2xl">Create New Post</CardTitle>
          <CardDescription>
            Rich text editor powered by Quill with support for text formatting,
            blockquote, code block, links, image and video embeds.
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
    </div>
  );
}
