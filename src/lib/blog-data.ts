export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  tags: string[];
  featured?: boolean;
  image?: string;
  content: string;
}

export const blogPosts: BlogPost[] = [
  {
    slug: "multi-cloud-rbac-strategy",
    title: "Building a Unified RBAC Strategy Across Azure, AWS, and GCP",
    excerpt:
      "Most organizations struggle with identity sprawl across cloud platforms. Here's how to design a consistent RBAC approach that scales.",
    date: "2026-02-01",
    readTime: "8 min read",
    tags: ["Cloud Security", "RBAC", "Azure", "AWS", "GCP"],
    featured: true,
    content: `## The Challenge of Multi-Cloud Identity

Organizations running workloads across Azure, AWS, and GCP face a fundamental challenge: each platform has its own identity and access management model. Azure has Entra ID with role assignments, AWS has IAM policies and roles, and GCP has its own IAM with bindings.

Without a unified strategy, you end up with:
- **Identity sprawl** - different accounts, roles, and permissions per platform
- **Inconsistent least privilege** - what "read-only" means varies by cloud
- **Audit nightmares** - no single view of who can access what

## Principles for Unified RBAC

### 1. Start with Role Taxonomy
Before touching any cloud console, define your roles in platform-agnostic terms:
- **Viewer** - Read-only access to resources
- **Operator** - Day-to-day operational tasks
- **Developer** - Deploy and manage application resources
- **Security** - Security-specific configurations
- **Admin** - Full administrative access

### 2. Map to Cloud-Native Roles
Each role maps to platform-specific implementations:

\`\`\`yaml
# Example role mapping
viewer:
  azure: Reader
  aws: ViewOnlyAccess
  gcp: roles/viewer
operator:
  azure: Contributor (scoped)
  aws: PowerUserAccess (with boundaries)
  gcp: roles/editor (with conditions)
\`\`\`

### 3. Implement Policy as Code
Use tools like Terraform or Pulumi to codify your role assignments. This gives you version control, review processes, and repeatable deployments.

## Key Takeaways

A unified RBAC strategy isn't about making every cloud identical—it's about establishing consistent principles that translate across platforms. Start with clear role definitions, automate everything, and review regularly.`,
  },
  {
    slug: "ai-security-blind-spots",
    title: "5 AI Security Blind Spots Most Organizations Miss",
    excerpt:
      "As AI adoption accelerates, security teams are scrambling to catch up. These are the critical gaps I see most often in production AI deployments.",
    date: "2026-01-25",
    readTime: "6 min read",
    tags: ["AI Security", "Cloud Security"],
    featured: true,
    content: `## The AI Security Gap

AI is being deployed faster than security teams can assess it. While everyone focuses on prompt injection and model poisoning, there are subtler risks that slip through.

## Blind Spot #1: Data Pipeline Security

Most AI security conversations focus on the model. But the data pipeline—how training data is collected, stored, processed, and served—is often the weakest link.

**What to check:**
- Are training data stores encrypted at rest and in transit?
- Who has access to modify training datasets?
- Is there lineage tracking for data used in model training?

## Blind Spot #2: Model Artifact Management

Trained models are valuable intellectual property, yet many organizations store them with minimal access controls.

## Blind Spot #3: Inference Endpoint Security

Your model serving infrastructure needs the same rigor as any production API—authentication, rate limiting, input validation, and monitoring.

## Blind Spot #4: Supply Chain Risk

Pre-trained models and third-party ML libraries introduce supply chain risk that traditional SCA tools don't catch.

## Blind Spot #5: Output Validation

What your model outputs can be just as dangerous as what goes in. Without output validation, you risk data leakage, harmful content, or business logic bypass.

## Building an AI Security Program

Start by inventorying your AI assets—models, datasets, pipelines, and endpoints. Apply the same security fundamentals you use for cloud infrastructure, then layer on AI-specific controls.`,
  },
  {
    slug: "cloud-security-career-path",
    title: "Breaking Into Cloud Security: A Practical Career Guide",
    excerpt:
      "The path to cloud security isn't linear. Here's a practical roadmap based on what I've seen work for dozens of engineers I've mentored.",
    date: "2026-01-18",
    readTime: "10 min read",
    tags: ["Career", "Cloud Security"],
    content: `## There's No Single Path

Every cloud security engineer I know took a different route to get here. Some came from development, others from IT operations, networking, or traditional security. The common thread isn't where you started—it's building the right combination of skills.

## Foundation Skills

### Cloud Platform Knowledge
You need deep knowledge of at least one major cloud platform (Azure, AWS, or GCP), with working familiarity of the others. This means:
- Understanding core services (compute, storage, networking, identity)
- Being able to deploy and manage resources
- Knowing how IAM works on the platform

### Security Fundamentals
- Network security concepts
- Identity and access management
- Encryption and key management
- Compliance frameworks (SOC 2, ISO 27001, NIST)

### Automation Skills
- Infrastructure as code (Terraform, Pulumi, CloudFormation)
- Scripting (Python, PowerShell, Bash)
- CI/CD pipeline security

## Building Your Portfolio

The best way to demonstrate cloud security skills is to build things:
1. Set up a multi-account cloud environment with proper security controls
2. Write Terraform modules for security baselines
3. Create detection rules for common cloud attack patterns
4. Contribute to open-source cloud security tools

## Getting Mentorship

Working with an experienced cloud security engineer can accelerate your growth significantly. A good mentor helps you focus on what matters and avoid common pitfalls.`,
  },
  {
    slug: "policy-as-code-terraform",
    title: "Policy as Code: Enforcing Cloud Security with Terraform and OPA",
    excerpt:
      "Stop relying on manual reviews to catch security misconfigurations. Here's how to shift security left with policy as code.",
    date: "2026-01-10",
    readTime: "7 min read",
    tags: ["Cloud Security", "AWS", "Azure", "GCP"],
    content: `## Why Policy as Code Matters

Manual security reviews don't scale. When your team is deploying infrastructure multiple times a day across multiple cloud accounts, you need automated guardrails.

Policy as code lets you:
- Define security requirements as executable rules
- Catch violations before deployment (shift left)
- Create consistent enforcement across teams
- Build an auditable record of policy decisions

## Getting Started with OPA and Terraform

Open Policy Agent (OPA) integrates with Terraform through the conftest tool, allowing you to write policies in Rego that evaluate your Terraform plans.

\`\`\`rego
# Deny public S3 buckets
deny[msg] {
  resource := input.resource_changes[_]
  resource.type == "aws_s3_bucket"
  resource.change.after.acl == "public-read"
  msg := sprintf("S3 bucket '%s' must not be publicly readable", [resource.name])
}
\`\`\`

## Essential Policies to Start With

1. **No public storage** - Block publicly accessible storage accounts/buckets
2. **Encryption required** - Enforce encryption at rest for all data stores
3. **Network restrictions** - Require private endpoints and network rules
4. **Tagging requirements** - Enforce cost center, environment, and owner tags
5. **Approved regions** - Limit deployments to approved geographic regions

## Integrating into CI/CD

Add policy checks as a required step in your deployment pipeline, right after \`terraform plan\` and before \`terraform apply\`.`,
  },
  {
    slug: "azure-security-baseline",
    title: "Azure Security Baseline: 10 Controls Every Subscription Needs",
    excerpt:
      "Setting up a new Azure subscription? These are the 10 security controls you should implement before deploying any workloads.",
    date: "2026-01-03",
    readTime: "9 min read",
    tags: ["Azure", "Cloud Security"],
    content: `## Start Secure, Stay Secure

Every Azure subscription should have a security baseline before any workloads are deployed. Here are the 10 controls I recommend for every subscription.

## 1. Enable Microsoft Defender for Cloud
Turn on Defender for Cloud across all resource types. The free tier provides security assessments, while paid plans add threat detection.

## 2. Configure Diagnostic Settings
Route activity logs, resource logs, and metrics to a central Log Analytics workspace. You can't secure what you can't see.

## 3. Implement Custom RBAC Roles
Don't rely solely on built-in roles. Create custom roles that follow least privilege for your specific workflows.

## 4. Set Up Management Groups
Use management groups to apply policies and access controls consistently across subscriptions.

## 5. Deploy Azure Policy Baselines
Apply policies for encryption requirements, network restrictions, allowed resource types, and naming conventions.

## 6. Enable Network Security
- Deploy Network Security Groups (NSGs) with deny-all defaults
- Use Azure Private Link for PaaS services
- Implement Azure Firewall or NVA for egress filtering

## 7. Configure Key Vault
Centralize secret management with Azure Key Vault. Enable soft delete and purge protection.

## 8. Set Up Alerts
Configure alerts for critical security events: role assignments, policy changes, resource deletions, and sign-in anomalies.

## 9. Enable Encryption
Ensure encryption at rest with customer-managed keys for sensitive workloads. Enable encryption in transit everywhere.

## 10. Document and Automate
Codify your baseline in Terraform or Bicep. Every new subscription should get these controls automatically.`,
  },
  {
    slug: "from-sysadmin-to-cloud-security",
    title: "My Journey: From Sysadmin to Cloud Security Engineer",
    excerpt:
      "A candid look at how I transitioned from traditional IT into cloud security, what I wish I'd known, and what helped most.",
    date: "2025-12-20",
    readTime: "5 min read",
    tags: ["Career", "Cloud Security"],
    content: `## Where It Started

My journey into cloud security wasn't planned. I started as a systems administrator managing on-premises Windows servers and Active Directory. Cloud was something "other teams" dealt with.

## The Turning Point

Everything changed when my organization started migrating to Azure. Suddenly, the skills I'd built around Active Directory translated directly to Azure AD (now Entra ID). I realized that understanding identity was the key to understanding cloud security.

## What Helped Most

1. **Getting hands-on** - I set up personal cloud accounts and broke things. A lot.
2. **Certifications** - They gave me structured learning paths and validated my knowledge.
3. **Community** - Connecting with other cloud security professionals accelerated my learning.
4. **Building in public** - Sharing what I learned forced me to understand it deeply.

## What I Wish I'd Known

- You don't need to know everything about every cloud. Start with one and go deep.
- Automation skills (Terraform, Python) are just as important as security knowledge.
- The soft skills matter—being able to explain risk to non-technical stakeholders is critical.

## Why I Mentor

I started mentoring because I remember how confusing the transition was. Having someone to ask questions and validate your learning path makes an enormous difference.`,
  },
];

export function getPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}

export function getAllTags(): string[] {
  const tags = new Set<string>();
  blogPosts.forEach((post) => post.tags.forEach((tag) => tags.add(tag)));
  return Array.from(tags).sort();
}
