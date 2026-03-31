# DevOps AWS EKS Project - Video Narration Script

## Total Duration: ~8-10 minutes

---

## SLIDE 1: Title Slide (0:00 - 0:30)

**[NARRATION]**

"Hello everyone, and welcome to this DevOps tutorial! Today, I'm going to walk you through a complete, production-ready deployment of a containerized application on Amazon EKS using Terraform, Kubernetes, and GitHub Actions.

By the end of this video, you'll understand how to build a fully automated CI/CD pipeline that takes your code from development to production with zero downtime deployments.

Let's dive in!"

---

## SLIDE 2: What We'll Build (0:30 - 1:15)

**[NARRATION]**

"So what exactly are we building today?

We'll create a Node.js REST API from scratch, containerize it using Docker, and deploy it to Amazon Elastic Kubernetes Service, also known as EKS.

But we're not stopping there. We'll also provision all our AWS infrastructure using Terraform, which is industry-standard Infrastructure as Code. And to automate everything, we'll set up a complete CI/CD pipeline using GitHub Actions.

This covers the core skills that DevOps engineers use every single day in production environments. Let's look at the architecture."

---

## SLIDE 3: Architecture Overview (1:15 - 2:30)

**[NARRATION]**

"Here's our architecture diagram. Let me walk you through how everything connects.

Starting from the left, we have our users accessing the application through the internet. Traffic first hits an Application Load Balancer, or ALB, which distributes requests across our EKS cluster.

Inside our Kubernetes cluster, we have multiple pods running our containerized application. These pods are managed by a Deployment resource, which ensures we always have the desired number of replicas running.

On the CI/CD side, whenever we push code to GitHub, our Actions pipeline kicks off. It runs tests, builds a Docker image, pushes it to Amazon ECR (which is our container registry), and then deploys the new version to our EKS cluster.

The beauty of this setup is that it's fully automated. Once configured, every code change flows through the pipeline automatically, with security scanning and zero-downtime deployments built in."

---

## SLIDE 4: Node.js Application (2:30 - 3:30)

**[NARRATION]**

"Let's start with our application. I've built a simple Node.js REST API using Express.

The key thing to understand here is that it's not about the complexity of the application—it's about the patterns we use. This same approach works whether you're deploying a simple API or a complex microservices architecture.

Our API includes health check endpoints at slash health and slash ready. These are critical for Kubernetes. The health endpoint tells Kubernetes if the container is alive, while the ready endpoint tells it if the container can receive traffic.

We also have a sample API endpoint that returns some data. In a real application, this would connect to a database, but for our demo, we're keeping it simple.

The important takeaway is: always design your applications with Kubernetes in mind. That means health checks, graceful shutdown, and proper logging."

---

## SLIDE 5: Dockerfile (3:30 - 4:30)

**[NARRATION]**

"Next, let's look at containerization. Our Dockerfile uses a multi-stage build pattern.

In the first stage, we install all our dependencies, including dev dependencies. In the second stage, we create a minimal production image with only what we need to run the application.

A few security best practices here: we run as a non-root user with user ID 1001. This is important because if someone compromises your container, they won't have root access.

We also define a health check directly in the Dockerfile. This gives Docker itself the ability to monitor container health, in addition to Kubernetes probes.

The result is a small, secure, production-ready container image."

---

## SLIDE 6: Terraform Infrastructure (4:30 - 5:45)

**[NARRATION]**

"Now let's provision our AWS infrastructure with Terraform.

Our Terraform configuration creates several resources. First, a VPC with public and private subnets spread across three availability zones for high availability.

Then, we create the EKS cluster itself. We're using managed node groups, which means AWS handles the EC2 instances for us. We can easily scale up or down by changing a single variable.

We also set up an ECR repository to store our Docker images, and we configure the AWS Load Balancer Controller to manage our Ingress resources.

All of this is defined in code, version controlled, and can be reproduced in any AWS account. That's the power of Infrastructure as Code—your infrastructure becomes as manageable as your application code."

---

## SLIDE 7: Kubernetes Manifests (5:45 - 6:45)

**[NARRATION]**

"With our infrastructure ready, let's look at our Kubernetes manifests.

We have a Deployment that defines how our application runs. It specifies three replicas for high availability, resource requests and limits to ensure fair scheduling, and a rolling update strategy for zero-downtime deployments.

The liveness and readiness probes I mentioned earlier are configured here. Kubernetes uses these to automatically restart unhealthy containers and to know when a new pod is ready to receive traffic.

We also define a Horizontal Pod Autoscaler, or HPA, that scales our pods based on CPU and memory usage. When traffic increases, Kubernetes automatically adds more pods. When it decreases, it scales back down.

Our Ingress resource configures the Application Load Balancer to route external traffic to our service. With the ALB Ingress Controller, we get features like health checks, SSL termination, and path-based routing."

---

## SLIDE 8: CI/CD Pipeline (6:45 - 8:00)

**[NARRATION]**

"Finally, let's look at our CI/CD pipeline. This is where everything comes together.

Our GitHub Actions workflow has four main stages.

Stage one is Test. We run our unit tests and linting to catch issues early.

Stage two is Security Scan. We use Trivy to scan our code and Docker images for vulnerabilities. In production, you'd want to fail the build if critical vulnerabilities are found.

Stage three is Build and Push. We build our Docker image using BuildX for caching efficiency, and push it to ECR.

Stage four is Deploy. We update our Kubernetes manifests with the new image tag, apply them to the cluster, and wait for the rollout to complete.

The entire pipeline is triggered automatically on every push to the main branch. No manual intervention required."

---

## SLIDE 9: Demo (8:00 - 9:00)

**[NARRATION]**

"Let me show you this in action.

I'll push a small code change to our repository. Watch how the pipeline automatically triggers.

You can see the test stage running, then the security scan. Now it's building our Docker image and pushing to ECR.

And finally, the deploy stage applies our changes to Kubernetes. We can see the rolling update happening—new pods come up, health checks pass, and then old pods are terminated.

The entire process took about 5 minutes, and our users experienced zero downtime."

---

## SLIDE 10: Summary & Next Steps (9:00 - 9:45)

**[NARRATION]**

"Let's recap what we built today.

We created a containerized Node.js application with proper health checks. We provisioned AWS infrastructure using Terraform, including a VPC, EKS cluster, and ECR registry. We deployed our application to Kubernetes with auto-scaling and zero-downtime updates. And we automated everything with a GitHub Actions CI/CD pipeline.

For next steps, you could add monitoring with Prometheus and Grafana, implement GitOps with ArgoCD, or set up a staging environment with automated testing.

Thank you for watching! If you found this helpful, please like and subscribe. Drop any questions in the comments below—I read every single one.

See you in the next video!"

---

## END SLATE (9:45 - 10:00)

**[ON SCREEN]**
- Subscribe button
- Related videos
- Social media links

**[MUSIC OUT]**

---

# SPEAKER NOTES

## Tone Guidelines:
- Conversational but professional
- Enthusiastic without being over the top
- Explain technical terms naturally
- Pause briefly between sections for slide transitions

## Pacing:
- Normal speaking pace: 130-150 words per minute
- Slow down for technical explanations
- Brief pauses after key points

## Recording Tips:
- Record in a quiet environment
- Keep consistent distance from microphone
- Stay hydrated to avoid mouth clicks
- Re-record any sections that sound unclear
