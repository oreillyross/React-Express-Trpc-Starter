import { trpc } from "./lib/trpc";

export default function App() {
  const { data: user, isLoading } = trpc.auth.me.useQuery();

  if (isLoading) return <div>Loading...</div>;

  return (
    <div style={{ padding: 20 }}>
      <h1>My SaaS Starter</h1>
      <pre>{JSON.stringify(user, null, 2)}</pre>
    </div>
  );
}