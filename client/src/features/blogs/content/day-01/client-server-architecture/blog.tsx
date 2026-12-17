import { ArrowLeft, ArrowRight, Monitor, Server } from 'lucide-react';
import { CodeBlock } from '../../../../../components/CodeBlock';
import { clientExample, httpExample, layoutExample, serverExample } from './examples';

export default function ClientServerBlog() {
  return (
    <>
      <section id="big-picture">
        <h2>Two sides. One conversation.</h2>
        <p>You type an address, press Enter, and a page appears. Behind that small interaction is a conversation between two separate programs: a <strong>client</strong> that asks for something and a <strong>server</strong> that responds.</p>
        <p>Think of a cafe. You are the client: you choose what you want from the menu. The kitchen is the server: it receives your order, does the work, and sends back a result. You do not need to know where the kitchen stores its ingredients to order a coffee.</p>
        <div className="request-diagram" role="img" aria-label="The client sends an HTTP request to the server, which returns an HTTP response"><div><Monitor size={33} /><strong>Client</strong><small>React in the browser</small></div><div className="request-arrows"><span>HTTP request <ArrowRight size={30} /></span><span><ArrowLeft size={30} />JSON response</span></div><div><Server size={33} /><strong>Server</strong><small>Node.js + Express</small></div></div>
        <p>In our application, React renders the interface in the browser. Node.js runs the backend on a different port. They communicate using <strong>HTTP</strong>, usually exchanging data as JSON. These are independent applications, not two folders that magically share memory.</p>
      </section>
      <section id="request-response">
        <h2>Follow one request all the way home.</h2>
        <ol><li>The user clicks a button in React.</li><li>The browser sends an HTTP request. Its <strong>method</strong> describes the action, its <strong>URL</strong> identifies the resource, and its headers give context.</li><li>Express matches the method and path to a route, such as <code>GET /api/health</code>.</li><li>The route handler performs its work and returns a response with a status code and, often, a JSON body.</li><li>The client reads the response and updates its interface. A failed request should produce a useful error state, not an endless loading indicator.</li></ol>
        <CodeBlock code={httpExample} language="text" filename="A simplified HTTP conversation" />
        <p><code>200</code> means success. <code>400</code> means the request was invalid, <code>404</code> means the resource was not found, and <code>500</code> means the server encountered an unexpected error. A network failure is different: there may be no HTTP response at all.</p>
        <div className="info-note"><strong>The client does not get direct database access.</strong><p>Keep connection strings, authorization decisions, and database queries on the server. Anything bundled into a browser application can be inspected by its users.</p></div>
      </section>
      <section id="mern-stack">
        <h2>Where does the MERN stack fit?</h2>
        <ul><li><strong>MongoDB:</strong> stores persistent application data as documents.</li><li><strong>Express:</strong> routes HTTP requests and coordinates backend work.</li><li><strong>React:</strong> builds the interface and manages interactions.</li><li><strong>Node.js:</strong> runs JavaScript and TypeScript-based server applications outside the browser.</li></ul>
        <p>Mongoose gives the backend schemas and a convenient MongoDB API. Zod validates incoming requests and local metadata at runtime. TypeScript catches many mistakes while developing, but its types do not validate untrusted JSON.</p>
        <CodeBlock code={layoutExample} language="text" filename="Two independently runnable applications" />
        <p>Static tutorials already live in source control, so this starter does not copy them into MongoDB. Add database persistence when a feature actually needs it, such as user-owned reading history or moderated comments.</p>
      </section>
      <section id="build-server">
        <h2>First, give the server something to say.</h2>
        <p>The essential Express server is small. This standalone example registers a handler, creates a JSON response, and starts listening on port 4000. Our repository wraps those same steps in configuration, route modules, and centralized error handling.</p>
        <CodeBlock code={serverExample} language="typescript" filename="A minimal Express server" />
        <p>For this repository, start the actual backend with <code>npm run dev</code> from the server application directory. Open <a href="http://127.0.0.1:4000/api/health" target="_blank" rel="noreferrer">the health endpoint</a> in your browser. You should see JSON, not an HTML page.</p>
        <p>A controller handles the HTTP boundary. A service contains the catalog logic. A model defines optional database persistence. Keeping these responsibilities separate makes each part easier to understand and test.</p>
      </section>
      <section id="connect-client">
        <h2>Then, let the client ask.</h2>
        <p>The browser's <code>fetch</code> API sends the request asynchronously. Check the HTTP status before reading the result, and validate the shape of external data. An optional abort signal lets a caller cancel work that is no longer needed.</p>
        <CodeBlock code={clientExample} language="typescript" filename="A type-safe client request" />
        <p>During development, Vite forwards requests beginning with <code>/api</code> to the Express application. The browser sees a same-origin request to Vite, while Vite contacts port 4000. In production, configure the same reverse proxy or set the frontend API URL and allow that frontend origin on the server.</p>
        <p>TanStack Query manages asynchronous loading, errors, and caching. The interactive example below uses it for real network requests. The tutorial library itself is discovered locally, so you can still read this chapter without running a database or even the API.</p>
      </section>
      <section id="common-mistakes">
        <h2>A few things that trip everyone up.</h2>
        <ul><li><strong>"Connection refused":</strong> check that the backend is running on the configured port. Starting React does not also start Express.</li><li><strong>"CORS blocked the request":</strong> an origin includes the protocol, hostname, and port. Allow only your intended client origins. CORS is a browser rule, not authentication.</li><li><strong>"It returned 404 but did not throw":</strong> <code>fetch</code> resolves for HTTP error responses. You must check <code>response.ok</code>.</li><li><strong>"I put a secret in a Vite variable":</strong> values prefixed with <code>VITE_</code> are public browser configuration. Never put secrets there.</li><li><strong>"The page refreshes to 404 after deployment":</strong> configure your static host to serve the frontend HTML entry for client-side routes, but not for API paths.</li></ul>
        <p><strong>Your challenge:</strong> send the health request below, then choose the blog catalog. Compare the JSON structures. Stop the server, send another request, and observe the difference between a successful response and a connection error.</p>
      </section>
    </>
  );
}
