import { useQuery } from "@tanstack/react-query";
import { apiGet } from "../api/client";

export default function Leagues() {
  const { data, isLoading, isError, error, refetch } = useQuery({
    queryKey: ["leagues"],
    queryFn: () => apiGet("/api/leagues"),
  });

  return (
    <section className="stack gap-md">
      <div className="row between center">
        <h1 className="h1">Leagues</h1>
        <button className="btn btn-ghost" onClick={() => refetch()}>
          Refresh
        </button>
      </div>

      {isLoading && <p>Loading leagues…</p>}
      {isError && <p className="error">Error: {error.message}</p>}

      {!!data && data.length === 0 && <p>No leagues yet.</p>}

      {!!data && data.length > 0 && (
        <ul className="list">
          {data.map((lg) => (
            <li key={lg.id} className="card row between center">
              <div>
                <div className="h3">{lg.name}</div>
                <div className="muted">Season: {lg.season}</div>
              </div>
              <div className="muted">{lg.teams?.length ?? 0} team(s)</div>
            </li>
          ))}
        </ul>
      )}

      <p className="muted sm">
        Creating leagues requires authentication. Hook this up to Auth0 later to
        enable “Create League”.
      </p>
    </section>
  );
}
