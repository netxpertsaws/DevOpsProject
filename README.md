# 🚀 DevOps Demo: Node.js API on AWS EKS

A comprehensive DevOps project demonstrating containerized application deployment on Amazon EKS using Terraform, Kubernetes, and GitHub Actions.

![Architecture](docs/architecture.png)

## 📋 Table of Contents

- [Overview](#overview)
- [Architecture](#architecture)
- [Prerequisites](#prerequisites)
- [Quick Start](#quick-start)
- [Project Structure](#project-structure)
- [Infrastructure Setup](#infrastructure-setup)
- [CI/CD Pipeline](#cicd-pipeline)
- [Kubernetes Deployment](#kubernetes-deployment)
- [Monitoring & Observability](#monitoring--observability)
- [Cost Optimization](#cost-optimization)
- [Cleanup](#cleanup)

## 🎯 Overview

This project demonstrates a production-ready DevOps workflow including:

- ✅ **Containerized Node.js REST API** with health checks
- ✅ **Infrastructure as Code** using Terraform
- ✅ **AWS EKS** for Kubernetes orchestration
- ✅ **GitHub Actions** for CI/CD automation
- ✅ **Security best practices** (non-root containers, network policies)
- ✅ **Auto-scaling** with Horizontal Pod Autoscaler

## 🏗️ Architecture

```
                                    ┌─────────────────────────────────────────┐
                                    │              AWS Cloud                  │
                                    │                                         │
    ┌──────────┐                    │   ┌─────────────────────────────────┐   │
    │  Users   │───────────────────────▶│       Application Load          │   │
    └──────────┘                    │   │         Balancer (ALB)          │   │
                                    │   └───────────────┬─────────────────┘   │
                                    │                   │                     │
                                    │   ┌───────────────▼─────────────────┐   │
                                    │   │          Amazon EKS             │   │
                                    │   │   ┌───────────────────────────┐ │   │
                                    │   │   │    Kubernetes Cluster     │ │   │
                                    │   │   │  ┌─────┐ ┌─────┐ ┌─────┐  │ │   │
                                    │   │   │  │ Pod │ │ Pod │ │ Pod │  │ │   │
                                    │   │   │  └─────┘ └─────┘ └─────┘  │ │   │
                                    │   │   └───────────────────────────┘ │   │
                                    │   └─────────────────────────────────┘   │
                                    │                                         │
    ┌──────────┐                    │   ┌─────────────────────────────────┐   │
    │  GitHub  │───CI/CD Pipeline──────▶│          Amazon ECR             │   │
    │ Actions  │                    │   │      (Container Registry)       │   │
    └──────────┘                    │   └─────────────────────────────────┘   │
                                    │                                         │
                                    └─────────────────────────────────────────┘
```

## 📦 Prerequisites

- **AWS Account** with appropriate permissions
- **AWS CLI** configured with credentials
- **Terraform** >= 1.5.0
- **kubectl** >= 1.28
- **Docker** (for local development)
- **Node.js** 20.x (for local development)

## 🚀 Quick Start

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/devops-eks-demo.git
cd devops-eks-demo
```

### 2. Deploy Infrastructure

```bash
cd terraform

# Initialize Terraform
terraform init

# Review the plan
terraform plan

# Apply the configuration
terraform apply
```

### 3. Configure kubectl

```bash
aws eks update-kubeconfig --region us-east-1 --name devops-demo-production
```

### 4. Deploy Application

```bash
# Apply Kubernetes manifests
kubectl apply -f k8s/namespace.yaml
kubectl apply -f k8s/deployment.yaml
kubectl apply -f k8s/ingress.yaml

# Verify deployment
kubectl get pods -n devops-demo
```

## 📁 Project Structure

```
devops-eks-project/
├── app/                          # Node.js application
│   ├── server.js                 # Main application file
│   └── package.json              # Node.js dependencies
├── k8s/                          # Kubernetes manifests
│   ├── namespace.yaml            # Namespace definition
│   ├── deployment.yaml           # Deployment + Service + HPA
│   └── ingress.yaml              # Ingress + Network Policy
├── terraform/                    # Infrastructure as Code
│   ├── main.tf                   # Main Terraform configuration
│   ├── variables.tf              # Input variables
│   └── outputs.tf                # Output values
├── .github/
│   └── workflows/
│       └── ci-cd.yaml            # GitHub Actions pipeline
├── Dockerfile                    # Multi-stage Docker build
└── README.md                     # This file
```

## 🔧 Infrastructure Setup

### Terraform Resources Created

| Resource | Description |
|----------|-------------|
| VPC | Custom VPC with public/private subnets |
| EKS Cluster | Managed Kubernetes control plane |
| Node Group | EC2 instances for running workloads |
| ECR | Container image registry |
| ALB Controller | For Kubernetes Ingress |
| IAM Roles | Service accounts and permissions |

### Configuration Variables

| Variable | Default | Description |
|----------|---------|-------------|
| `aws_region` | us-east-1 | AWS deployment region |
| `kubernetes_version` | 1.28 | EKS Kubernetes version |
| `node_instance_types` | t3.medium | EC2 instance types |
| `node_min_size` | 2 | Minimum nodes |
| `node_max_size` | 5 | Maximum nodes |

## 🔄 CI/CD Pipeline

The GitHub Actions pipeline includes:

```
┌─────────┐    ┌──────────────┐    ┌─────────┐    ┌─────────┐
│  Test   │───▶│ Security     │───▶│  Build  │───▶│ Deploy  │
│         │    │ Scan         │    │ & Push  │    │ to EKS  │
└─────────┘    └──────────────┘    └─────────┘    └─────────┘
```

### Required Secrets

Configure these in GitHub Repository Settings > Secrets:

- `AWS_ACCESS_KEY_ID` - AWS access key
- `AWS_SECRET_ACCESS_KEY` - AWS secret key

### Pipeline Stages

1. **Test** - Run unit tests and linting
2. **Security Scan** - Trivy vulnerability scanning
3. **Build & Push** - Build Docker image, push to ECR
4. **Deploy** - Deploy to EKS cluster

## ☸️ Kubernetes Deployment

### Key Features

- **Rolling Updates**: Zero-downtime deployments
- **Health Checks**: Liveness and readiness probes
- **Auto-scaling**: HPA based on CPU/memory
- **Security**: Non-root containers, network policies
- **Resource Management**: CPU/memory limits

### Useful Commands

```bash
# View pods
kubectl get pods -n devops-demo

# View logs
kubectl logs -f deployment/devops-demo-api -n devops-demo

# Scale deployment
kubectl scale deployment devops-demo-api --replicas=5 -n devops-demo

# View HPA status
kubectl get hpa -n devops-demo

# Get ingress URL
kubectl get ingress -n devops-demo
```

## 📊 Monitoring & Observability

### Recommended Add-ons

- **Prometheus** - Metrics collection
- **Grafana** - Visualization dashboards
- **CloudWatch Container Insights** - AWS native monitoring
- **AWS X-Ray** - Distributed tracing

## 💰 Cost Optimization

### Estimated Monthly Costs

| Resource | Estimated Cost |
|----------|----------------|
| EKS Control Plane | $73/month |
| EC2 Nodes (3x t3.medium) | ~$90/month |
| NAT Gateway | ~$32/month |
| ALB | ~$16/month |
| **Total** | **~$211/month** |

### Cost Saving Tips

1. Use Spot instances for non-critical workloads
2. Enable cluster autoscaler
3. Use single NAT Gateway in non-production
4. Consider Fargate for variable workloads

## 🧹 Cleanup

To destroy all resources:

```bash
# Delete Kubernetes resources first
kubectl delete -f k8s/

# Destroy Terraform infrastructure
cd terraform
terraform destroy
```

## 📚 Additional Resources

- [Amazon EKS Documentation](https://docs.aws.amazon.com/eks/)
- [Kubernetes Documentation](https://kubernetes.io/docs/)
- [Terraform AWS Provider](https://registry.terraform.io/providers/hashicorp/aws/latest)

## 📄 License

MIT License - See [LICENSE](LICENSE) for details.

---

**Built with ❤️ for the DevOps community**
