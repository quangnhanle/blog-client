import { useAuth } from "@/hooks/useAuth";
import { Link } from "react-router";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function HomePage() {
  const { user, logout } = useAuth();

  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-4">
      <Card className="w-full max-w-lg">
        <CardHeader>
          <CardTitle className="text-2xl">
            Welcome, {user?.preferred_username}!
          </CardTitle>
          <CardDescription>You are logged in to your blog.</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <div className="rounded-md bg-muted p-4 text-sm">
            <p>
              <strong>User ID:</strong> {user?.sub}
            </p>
            <p>
              <strong>Roles:</strong> {user?.roles.join(", ") || "None"}
            </p>
            <p>
              <strong>Scopes:</strong> {user?.scope || "None"}
            </p>
          </div>
          <Button variant="outline" onClick={logout} className="w-full">
            Log out
          </Button>
          <Button className="w-full" render={<Link to="/create-post" />}>
            Create New Post
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
