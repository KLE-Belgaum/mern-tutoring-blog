import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { CheckCircle2, LoaderCircle, Send } from 'lucide-react';
import { CodeBlock } from '../../../../../components/CodeBlock';
import { apiGet } from '../../../../../services/api';

export default function ClientServerDemo() {
  const [endpoint, setEndpoint] = useState('/health');
  const request = useQuery({
    queryKey: ['api-demo', endpoint],
    queryFn: async ({ signal }) => {
      const start = performance.now();
      const body = await apiGet<unknown>(endpoint, signal);
      return { body, duration: Math.round(performance.now() - start) };
    },
    enabled: false,
    retry: false,
  });
  return (
    <>
      <p>This is a real HTTP request, not a simulation. Start the server on port 4000, choose an endpoint, and watch what comes back.</p>
      <div className="demo-controls">
        <label htmlFor="demo-endpoint">Choose your API endpoint</label>
        <div className="demo-request"><span>GET</span><select id="demo-endpoint" value={endpoint} onChange={(event) => setEndpoint(event.target.value)}><option value="/health">/api/health</option><option value="/blogs">/api/blogs</option><option value="/categories">/api/categories</option><option value="/blogs/search?q=HTTP">/api/blogs/search?q=HTTP</option></select><button className="button button-primary" disabled={request.isFetching} onClick={() => void request.refetch()}>{request.isFetching ? <LoaderCircle size={14} className="spin" /> : <Send size={14} />}Send request</button></div>
        <div aria-live="polite">{request.isFetching ? <div className="demo-status">Waiting for the server...</div> : request.isError ? <div className="demo-error" role="alert">{request.error.message} Run <code>npm run dev</code> in the server application, then try again.</div> : request.data ? <div className="demo-status"><CheckCircle2 size={14} />200 OK - received in {request.data.duration} ms</div> : <div className="demo-status">Ready when you are. No request has been sent yet.</div>}</div>
      </div>
      {request.data && !request.isError && <CodeBlock code={JSON.stringify(request.data.body, null, 2)} language="json" filename="Server response" />}
    </>
  );
}
