'use client'

console.log('URL:', process.env.NEXT_PUBLIC_SUPABASE_URL);

import { motion } from 'framer-motion'
import { CheckCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useRouter } from 'next/navigation'

const reasons = [
  "Manual segmentation is time-consuming and expensive.",
  "Most teams don’t have in-house annotation experts.",
  "Even auto-labeling tools often require large, labeled datasets first.",
  "Labeling 10,000 images by hand can take 200–500 hours.",
  "Few-shot segmentation is emerging in research but not productized well.",
  "Semantic segmentation is essential in autonomous driving, healthcare, and agri-tech.",
  "Startups often need 1,000s of segmented images to build MVPs.",
  "Segment Anything (SAM) is powerful but needs integration and UX layers.",
  "Existing tools like Labelbox are expensive and overkill for small teams.",
  "Most SaaS segmentation tools still rely on drawing polygons by hand.",
  "Researchers often abandon projects due to lack of labeled data.",
  "AI-generated data (synthetic or labeled) is becoming a service in itself.",
  "Image segmentation powers object detection, classification, and measurement tasks.",
  "Product photography teams often need background segmentation at scale.",
  "OpenCV pipelines still require a ton of pre-processing tuning.",
  "Many ML engineers know what object they want but lack time to annotate.",
  "Labeling service companies charge $0.05–$0.50 per image.",
  "Internal annotation teams are often bottlenecks in production pipelines.",
  "The data-centric AI movement emphasizes better data > better models.",
  "Active learning workflows benefit from rapid segmentation turnaround.",
  "Labeling tools often require Python skills or CLI, not business-friendly.",
  "Many cloud providers don’t offer a usable image segmentation pipeline out of the box.",
  "AI teams often work on multiple datasets, labeling each is redundant.",
  "Few-shot techniques let you reuse old annotations effectively.",
  "One-shot learning lowers the data barrier for new verticals.",
  "Custom object detection (e.g., your company's logo) needs segmentation first.",
  "Robotics teams segment images to map and navigate environments.",
  "Agriculture teams need segmentation for weeds, fruits, or disease spots.",
  "Medical startups need tumor/organ segmentation but can’t afford large teams.",
  "Radiologists don’t want to spend 30 hours segmenting CT scans.",
  "Large companies use CVAT but it has poor UX for smaller teams.",
  "Segmenting masks helps with instance counting and measurements.",
  "Image segmentation is often the first step in AI prototyping.",
  "Data labeling is one of the most expensive parts of AI development.",
  "ML papers often skip segmentation because it's too costly/time-consuming.",
  "SaaS labeling tools tend to lock you into ecosystems.",
  "Open-source tools lack scalability and cloud processing.",
  "Academic labs want to try ideas but get stuck on data prep.",
  "Models trained on bad segmentation data perform poorly.",
  "Outsourcing data labeling creates data leakage/IP risk.",
  "Security-conscious teams prefer automated local processing.",
  "Video segmentation also benefits from one good frame.",
  "Teams already use ScribbleSup, RePRI, SAM but need wrappers.",
  "There's a gap between model development and annotation tools.",
  "Government agencies often need annotated satellite imagery quickly.",
  "Segmentation helps with compliance and visual QA.",
  "3D and AR/VR workflows require object masks.",
  "Game devs segment assets for training game AI.",
  "Wildlife monitoring requires animal segmentation from camera traps.",
  "Open datasets (e.g., COCO, Pascal VOC) aren't always domain-specific.",
  "Fashion brands use segmentation to build virtual try-on.",
  "Healthcare AI teams often need HIPAA-compliant, internal tools.",
  "Few-shot works well with small datasets (e.g., rare diseases).",
  "E-commerce platforms like Etsy or Shopify benefit from auto-background removal.",
  "Training AI to detect defects (e.g., in manufacturing) requires segmentation.",
  "Most synthetic image pipelines still need segmentation masks.",
  "Many CV projects are delayed due to annotation bottlenecks.",
  "AI infra providers are looking for tools to include in their ecosystem.",
  "YouTube thumbnails and video editing could benefit from object segmentation.",
  "Photography tools (e.g., Lightroom plugins) could offer batch masking.",
  "Bioinformatics workflows often use segmentation for microscopy.",
  "Researchers love reproducible tools, an API for segmentation would thrive.",
  "A web-based UI lowers the barrier to entry massively.",
  "Students and interns often end up doing segmentation manually.",
  "Even high-end ML teams use interns for mask annotation.",
  "Multimodal systems (e.g., text + image) need segmentation as preprocessing.",
  "Annotation budgets are limited, making automation attractive.",
  "Many annotation pipelines break when image domains shift.",
  "Visual inspection AI tools need labeled data to get started.",
  "Labeling tools often require local install, your SaaS model avoids that.",
  "Vision transformers (e.g., SAM, DINO) have raised expectations.",
  "Companies are now training foundation models and need scale-fast pipelines.",
  "Human-in-the-loop labeling is inefficient at very large volumes.",
  "Pricing flexibility is a huge market differentiator.",
  "Enterprise orgs don’t want to maintain open-source tooling.",
  "The “bring your own image and just mark once” UX is very compelling.",
  "Teams using Unity, Unreal Engine often need 2D segmentation masks.",
  "Instagram/Meta filters are based on large-scale segmentation datasets.",
  "You can partner with cloud storage platforms for integration.",
  "Real estate listings use segmentation for room/object identification.",
  "Construction AI uses segmentation for equipment/material detection.",
  "Freelancers and agencies often can’t afford enterprise tools.",
  "NLP-image tasks (e.g., captioning) are boosted by segmentation.",
  "Content moderation teams use visual segmentation for sensitive content.",
  "Eyewear/furniture AR apps need segmented object assets.",
  "Drone imagery analysis pipelines often start with segmentation.",
  "Autonomous delivery startups need segmentation for pathfinding.",
  "Sports analytics platforms use segmentation for player tracking.",
  "Birdwatching / biodiversity tracking relies on object segmentation.",
  "Forestry and urban planners need tree/building segmentation.",
  "Architecture tools use segmentation to infer floor plans from photos.",
  "Retail shelf monitoring benefits from product-level segmentation.",
  "Old-school tools like Photoshop aren’t scalable for bulk tasks.",
  "Hugging Face models often lack integrated annotation UIs.",
  "Human evaluation of AI systems needs good masks to check quality.",
  "Venture capital increasingly funds infra tools that enable data ops.",
  "Labeling-as-a-Service is still an unsolved product opportunity.",
  "Many AI teams are “data poor” but can provide one example.",
  "Auto-segmentation is an enabler, not just a tool, it speeds up R&D.",
  "AnySeg saves time, reduces cost, increases model performance, and can be deployed by anyone with a browser.",
]

export default function ReasonsPage() {
  const router = useRouter()

  return (
    <main className="bg-white text-black min-h-screen px-6 py-24">
      <motion.div
        initial={{ opacity: 0, y: -15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="text-center max-w-3xl mx-auto mb-12"
      >
        <h1 className="text-5xl font-bold mb-4 tracking-tight">
          100 Reasons to Use Segmentum
        </h1>
        <p className="text-gray-600 text-lg">
          Why AI teams, startups, and researchers are switching to AnySeg
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {reasons.map((reason, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.15, delay: idx * 0.01 }}
            className="bg-gray-50 rounded-xl p-4 border border-gray-200 flex items-start gap-3"
          >
            <CheckCircle className="text-green-600 mt-1 w-5 h-5" />
            <p className="text-sm text-gray-900">{reason}</p>
          </motion.div>
        ))}
      </div>

      <div className="mt-16 text-center">
        <Button onClick={() => router.push('/upload')} className="bg-black text-white hover:bg-gray-800">
          Start Segmenting with AnySeg
        </Button>
      </div>
    </main>
  )
}
