'use client'

import { motion } from 'framer-motion'
import { Code } from 'lucide-react'

const sections = [
  { label: 'Introduction', href: '#introduction' },
  { label: 'Authentication', href: '#authentication' },
  { label: 'Upload Images', href: '#upload' },
  { label: 'Annotate & Segment', href: '#segment' },
  { label: 'Export Results', href: '#export' },
]

const CodeBlock = ({ children }: { children: React.ReactNode }) => (
  <pre className="bg-gray-100 text-sm rounded-lg p-4 overflow-x-auto border border-gray-200 mb-4">
    <code className="font-mono text-gray-800">{children}</code>
  </pre>
)

export default function DocsPage() {
  return (
    <main className="min-h-screen bg-white text-black flex">
      {/* Sidebar */}
      <aside className="w-64 border-r border-gray-200 p-6 hidden md:block fixed h-screen overflow-y-auto">
        <h2 className="text-xl font-bold mb-4">API Docs</h2>
        <nav className="space-y-3 text-sm">
          {sections.map((section) => (
            <a
              key={section.href}
              href={section.href}
              className="block hover:underline text-gray-700"
            >
              {section.label}
            </a>
          ))}
        </nav>
      </aside>

      {/* Content */}
      <div className="flex-1 md:ml-64 px-6 py-12">
        <motion.h1
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="text-4xl font-bold mb-10 text-center"
        >
          Segmentum API Documentation
        </motion.h1>

        <div className="space-y-24 max-w-3xl mx-auto text-gray-700 text-base leading-relaxed">
          {/* Introduction */}
          <motion.section
            id="introduction"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-2xl font-semibold mb-4">Introduction</h2>
            <p className="mb-4">
              Segmentum provides a powerful API to programmatically upload images, annotate them, perform few-shot segmentation,
              and export results for your machine learning pipeline.
            </p>
            <p>
              The API is REST-based and supports JSON. You'll authenticate using an API key in your headers.
            </p>
          </motion.section>

          {/* Authentication */}
          <motion.section
            id="authentication"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h2 className="text-2xl font-semibold mb-4">Authentication</h2>
            <p className="mb-4">
              Include your API key in the `Authorization` header for all requests:
            </p>
            <CodeBlock>
              {`Authorization: Bearer <your-api-key>`}
            </CodeBlock>

            <CodeBlock>
              {`curl -H "Authorization: Bearer YOUR_API_KEY" https://api.anyseg.ai/v1/images`}
            </CodeBlock>
          </motion.section>

          {/* Upload */}
          <motion.section
            id="upload"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h2 className="text-2xl font-semibold mb-4">Upload Images</h2>
            <p className="mb-4">
              Send a `POST` request with image files using `multipart/form-data`:
            </p>
            <CodeBlock>
              {`POST /v1/images/upload
Content-Type: multipart/form-data
Authorization: Bearer YOUR_API_KEY`}
            </CodeBlock>
            <CodeBlock>
              {`curl -X POST https://api.anyseg.ai/v1/images/upload \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -F "images=@/path/to/image1.jpg" \\
  -F "images=@/path/to/image2.jpg"`}
            </CodeBlock>
          </motion.section>

          {/* Segmentation */}
          <motion.section
            id="segment"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <h2 className="text-2xl font-semibold mb-4">Annotate & Segment</h2>
            <p className="mb-4">
              After uploading, provide a prompt (bounding box, scribble, or mask) to guide the model.
            </p>
            <CodeBlock>
              {`POST /v1/segment
Content-Type: application/json
Authorization: Bearer YOUR_API_KEY`}
            </CodeBlock>
            <CodeBlock>
              {`{
  "image_id": "abc123",
  "prompt_type": "scribble",
  "prompt_data": "<base64-encoded-mask>"
}`}
            </CodeBlock>
          </motion.section>

          {/* Export */}
          <motion.section
            id="export"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <h2 className="text-2xl font-semibold mb-4">Export Results</h2>
            <p className="mb-4">
              Export masks, overlays, or dataset formats like COCO:
            </p>
            <CodeBlock>
              {`GET /v1/export?format=png
Authorization: Bearer YOUR_API_KEY`}
            </CodeBlock>

            <CodeBlock>
              {`curl -H "Authorization: Bearer YOUR_API_KEY" \\
  "https://api.anyseg.ai/v1/export?format=coco" --output annotations.json`}
            </CodeBlock>
          </motion.section>
        </div>
      </div>
    </main>
  )
}
