/**
 * Voice Cloning & Narration Generator
 * 
 * This script clones your voice using ElevenLabs API and generates
 * narration audio for the DevOps AWS EKS Tutorial presentation.
 * 
 * Setup:
 * 1. Get an ElevenLabs API key from https://elevenlabs.io
 * 2. Install dependencies: npm install node-fetch form-data
 * 3. Set your API key below or as environment variable
 * 4. Run: node generate-narration.js
 */

const fs = require('fs');
const path = require('path');
const FormData = require('form-data');

// ============================================================================
// CONFIGURATION - Set your ElevenLabs API key here
// ============================================================================
const ELEVENLABS_API_KEY = process.env.ELEVENLABS_API_KEY || 'YOUR_API_KEY_HERE';
const VOICE_SAMPLE_PATH = './voice-sample.mp3';
const OUTPUT_DIR = './narration-audio';

// ============================================================================
// NARRATION SCRIPTS - One for each slide
// ============================================================================
const narrationScripts = [
  {
    slide: 1,
    title: "Title Slide",
    duration: "30s",
    text: `Hello everyone, and welcome to this DevOps tutorial! Today, I'm going to walk you through a complete, production-ready deployment of a containerized application on Amazon EKS using Terraform, Kubernetes, and GitHub Actions. By the end of this video, you'll understand how to build a fully automated CI/CD pipeline that takes your code from development to production with zero downtime deployments. Let's dive in!`
  },
  {
    slide: 2,
    title: "What We'll Build",
    duration: "45s",
    text: `So what exactly are we building today? We'll create a Node.js REST API from scratch, containerize it using Docker, and deploy it to Amazon Elastic Kubernetes Service, also known as EKS. But we're not stopping there. We'll also provision all our AWS infrastructure using Terraform, which is industry-standard Infrastructure as Code. And to automate everything, we'll set up a complete CI/CD pipeline using GitHub Actions. This covers the core skills that DevOps engineers use every single day in production environments. Let's look at the architecture.`
  },
  {
    slide: 3,
    title: "Architecture Overview",
    duration: "75s",
    text: `Here's our architecture diagram. Let me walk you through how everything connects. Starting from the left, we have our users accessing the application through the internet. Traffic first hits an Application Load Balancer, or ALB, which distributes requests across our EKS cluster. Inside our Kubernetes cluster, we have multiple pods running our containerized application. These pods are managed by a Deployment resource, which ensures we always have the desired number of replicas running. On the CI/CD side, whenever we push code to GitHub, our Actions pipeline kicks off. It runs tests, builds a Docker image, pushes it to Amazon ECR which is our container registry, and then deploys the new version to our EKS cluster. The beauty of this setup is that it's fully automated. Once configured, every code change flows through the pipeline automatically, with security scanning and zero-downtime deployments built in.`
  },
  {
    slide: 4,
    title: "Node.js Application",
    duration: "60s",
    text: `Let's start with our application. I've built a simple Node.js REST API using Express. The key thing to understand here is that it's not about the complexity of the application, it's about the patterns we use. This same approach works whether you're deploying a simple API or a complex microservices architecture. Our API includes health check endpoints at slash health and slash ready. These are critical for Kubernetes. The health endpoint tells Kubernetes if the container is alive, while the ready endpoint tells it if the container can receive traffic. We also have a sample API endpoint that returns some data. In a real application, this would connect to a database, but for our demo, we're keeping it simple. The important takeaway is: always design your applications with Kubernetes in mind. That means health checks, graceful shutdown, and proper logging.`
  },
  {
    slide: 5,
    title: "Dockerfile",
    duration: "60s",
    text: `Next, let's look at containerization. Our Dockerfile uses a multi-stage build pattern. In the first stage, we install all our dependencies, including dev dependencies. In the second stage, we create a minimal production image with only what we need to run the application. A few security best practices here: we run as a non-root user with user ID 1001. This is important because if someone compromises your container, they won't have root access. We also define a health check directly in the Dockerfile. This gives Docker itself the ability to monitor container health, in addition to Kubernetes probes. The result is a small, secure, production-ready container image.`
  },
  {
    slide: 6,
    title: "Terraform Infrastructure",
    duration: "75s",
    text: `Now let's provision our AWS infrastructure with Terraform. Our Terraform configuration creates several resources. First, a VPC with public and private subnets spread across three availability zones for high availability. Then, we create the EKS cluster itself. We're using managed node groups, which means AWS handles the EC2 instances for us. We can easily scale up or down by changing a single variable. We also set up an ECR repository to store our Docker images, and we configure the AWS Load Balancer Controller to manage our Ingress resources. All of this is defined in code, version controlled, and can be reproduced in any AWS account. That's the power of Infrastructure as Code, your infrastructure becomes as manageable as your application code.`
  },
  {
    slide: 7,
    title: "Kubernetes Manifests",
    duration: "60s",
    text: `With our infrastructure ready, let's look at our Kubernetes manifests. We have a Deployment that defines how our application runs. It specifies three replicas for high availability, resource requests and limits to ensure fair scheduling, and a rolling update strategy for zero-downtime deployments. The liveness and readiness probes I mentioned earlier are configured here. Kubernetes uses these to automatically restart unhealthy containers and to know when a new pod is ready to receive traffic. We also define a Horizontal Pod Autoscaler, or HPA, that scales our pods based on CPU and memory usage. When traffic increases, Kubernetes automatically adds more pods. When it decreases, it scales back down. Our Ingress resource configures the Application Load Balancer to route external traffic to our service.`
  },
  {
    slide: 8,
    title: "CI/CD Pipeline",
    duration: "75s",
    text: `Finally, let's look at our CI/CD pipeline. This is where everything comes together. Our GitHub Actions workflow has four main stages. Stage one is Test. We run our unit tests and linting to catch issues early. Stage two is Security Scan. We use Trivy to scan our code and Docker images for vulnerabilities. In production, you'd want to fail the build if critical vulnerabilities are found. Stage three is Build and Push. We build our Docker image using BuildX for caching efficiency, and push it to ECR. Stage four is Deploy. We update our Kubernetes manifests with the new image tag, apply them to the cluster, and wait for the rollout to complete. The entire pipeline is triggered automatically on every push to the main branch. No manual intervention required.`
  },
  {
    slide: 9,
    title: "Demo Results",
    duration: "60s",
    text: `Let me show you this in action. I'll push a small code change to our repository. Watch how the pipeline automatically triggers. You can see the test stage running, then the security scan. Now it's building our Docker image and pushing to ECR. And finally, the deploy stage applies our changes to Kubernetes. We can see the rolling update happening, new pods come up, health checks pass, and then old pods are terminated. The entire process took about 5 minutes, and our users experienced zero downtime.`
  },
  {
    slide: 10,
    title: "Summary & Next Steps",
    duration: "45s",
    text: `Let's recap what we built today. We created a containerized Node.js application with proper health checks. We provisioned AWS infrastructure using Terraform, including a VPC, EKS cluster, and ECR registry. We deployed our application to Kubernetes with auto-scaling and zero-downtime updates. And we automated everything with a GitHub Actions CI/CD pipeline. For next steps, you could add monitoring with Prometheus and Grafana, implement GitOps with ArgoCD, or set up a staging environment with automated testing. Thank you for watching! If you found this helpful, please like and subscribe. Drop any questions in the comments below. See you in the next video!`
  }
];

// ============================================================================
// ELEVENLABS API FUNCTIONS
// ============================================================================

async function cloneVoice(apiKey, voiceSamplePath, voiceName = "DevOps Tutorial Voice") {
  console.log("🎙️ Cloning voice from sample...");
  
  const form = new FormData();
  form.append('name', voiceName);
  form.append('description', 'Cloned voice for DevOps AWS EKS Tutorial');
  form.append('files', fs.createReadStream(voiceSamplePath));
  
  const response = await fetch('https://api.elevenlabs.io/v1/voices/add', {
    method: 'POST',
    headers: {
      'xi-api-key': apiKey,
    },
    body: form
  });
  
  if (!response.ok) {
    const error = await response.text();
    throw new Error(`Voice cloning failed: ${error}`);
  }
  
  const data = await response.json();
  console.log(`✅ Voice cloned successfully! Voice ID: ${data.voice_id}`);
  return data.voice_id;
}

async function generateSpeech(apiKey, voiceId, text, outputPath) {
  console.log(`🔊 Generating speech for: ${outputPath}`);
  
  const response = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voiceId}`, {
    method: 'POST',
    headers: {
      'xi-api-key': apiKey,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      text: text,
      model_id: 'eleven_monolingual_v1',
      voice_settings: {
        stability: 0.5,
        similarity_boost: 0.75,
        style: 0.0,
        use_speaker_boost: true
      }
    })
  });
  
  if (!response.ok) {
    const error = await response.text();
    throw new Error(`Speech generation failed: ${error}`);
  }
  
  const buffer = await response.arrayBuffer();
  fs.writeFileSync(outputPath, Buffer.from(buffer));
  console.log(`✅ Saved: ${outputPath}`);
}

// ============================================================================
// MAIN EXECUTION
// ============================================================================

async function main() {
  console.log("╔════════════════════════════════════════════════════════════╗");
  console.log("║     DevOps Tutorial - Voice Narration Generator            ║");
  console.log("╚════════════════════════════════════════════════════════════╝\n");
  
  // Validate API key
  if (ELEVENLABS_API_KEY === 'YOUR_API_KEY_HERE') {
    console.error("❌ Error: Please set your ElevenLabs API key!");
    console.log("\nTo get an API key:");
    console.log("1. Go to https://elevenlabs.io");
    console.log("2. Sign up for a free account");
    console.log("3. Go to Profile → API Keys");
    console.log("4. Copy your API key and paste it in this script\n");
    process.exit(1);
  }
  
  // Check voice sample exists
  if (!fs.existsSync(VOICE_SAMPLE_PATH)) {
    console.error(`❌ Error: Voice sample not found at ${VOICE_SAMPLE_PATH}`);
    process.exit(1);
  }
  
  // Create output directory
  if (!fs.existsSync(OUTPUT_DIR)) {
    fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  }
  
  try {
    // Step 1: Clone the voice
    const voiceId = await cloneVoice(ELEVENLABS_API_KEY, VOICE_SAMPLE_PATH);
    
    // Step 2: Generate narration for each slide
    console.log("\n📝 Generating narration for all slides...\n");
    
    for (const script of narrationScripts) {
      const outputPath = path.join(OUTPUT_DIR, `slide-${String(script.slide).padStart(2, '0')}-${script.title.toLowerCase().replace(/\s+/g, '-')}.mp3`);
      await generateSpeech(ELEVENLABS_API_KEY, voiceId, script.text, outputPath);
    }
    
    // Step 3: Create timing guide
    const timingGuide = narrationScripts.map(s => 
      `Slide ${s.slide}: ${s.title} (~${s.duration})`
    ).join('\n');
    
    fs.writeFileSync(path.join(OUTPUT_DIR, 'timing-guide.txt'), timingGuide);
    
    console.log("\n╔════════════════════════════════════════════════════════════╗");
    console.log("║                    ✅ ALL DONE!                             ║");
    console.log("╚════════════════════════════════════════════════════════════╝");
    console.log(`\n📁 Audio files saved to: ${OUTPUT_DIR}/`);
    console.log("\nNext steps:");
    console.log("1. Import audio files into video editing software");
    console.log("2. Sync each audio file with corresponding slide");
    console.log("3. Export your final video!\n");
    
  } catch (error) {
    console.error(`\n❌ Error: ${error.message}`);
    process.exit(1);
  }
}

main();
