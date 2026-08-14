# Sentinel Security Journal

## 2025-02-14 - Lack of validation on Public Contact Message Endpoint
**Vulnerability:** The public contact form endpoint (/api/contact) was parsing the body and immediately forwarding content to external services (Discord Webhooks) without robust format, pattern, or length validation.
**Learning:** Even if an endpoint does not interact directly with a SQL/NoSQL database, accepting unvalidated input poses substantial spam, abuse, and content injection risks (e.g., embedding dangerous Markdown/URLs in Discord embeds).
**Prevention:** Always parse and validate all incoming public payloads using Schema validation tools (such as Zod) before performing downstream logic or external HTTP requests.
