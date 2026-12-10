// app/llms.txt/route.ts -> serves https://example.com/llms.txt
const BODY = `# [Product] by [Company]

> [One-sentence definition.]

## Key pages
- [Home](https://example.com/)
`;

export const dynamic = "force-static";

export function GET() {
  return new Response(BODY, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
