# 🎙️ Voice Narration Generation Guide

Your voice sample has been processed and is ready for cloning!

## Quick Start (2 Options)

---

## Option 1: ElevenLabs Web Interface (Easiest - No Coding)

1. **Go to** [elevenlabs.io](https://elevenlabs.io) and sign up (free tier available)

2. **Clone your voice:**
   - Click **"Voices"** → **"Add Voice"** → **"Instant Voice Clone"**
   - Upload `voice-sample.mp3` from this folder
   - Name it "DevOps Tutorial Voice"
   - Click **"Add Voice"**

3. **Generate narration:**
   - Go to **"Speech Synthesis"**
   - Select your cloned voice
   - Copy each slide's script from `video-script.md`
   - Click **"Generate"** and download each audio file

4. **Combine with slides:**
   - Use video software (Canva, PowerPoint, or any video editor)
   - Import slides from `DevOps-AWS-EKS-Tutorial.pptx`
   - Add audio to each slide
   - Export as video!

---

## Option 2: Automated Script (For Developers)

### Prerequisites
- Node.js 18+ installed
- ElevenLabs API key

### Steps

```bash
# 1. Navigate to project folder
cd devops-eks-project

# 2. Install dependencies
npm install node-fetch form-data

# 3. Set your API key
export ELEVENLABS_API_KEY="your_api_key_here"

# 4. Run the generator
node generate-narration.js
```

This will:
- Clone your voice automatically
- Generate 10 audio files (one per slide)
- Save them to `./narration-audio/`

---

## Slide-by-Slide Timing Guide

| Slide | Title | Duration | Audio File |
|-------|-------|----------|------------|
| 1 | Title Slide | ~30s | slide-01-title-slide.mp3 |
| 2 | What We'll Build | ~45s | slide-02-what-well-build.mp3 |
| 3 | Architecture Overview | ~75s | slide-03-architecture-overview.mp3 |
| 4 | Node.js Application | ~60s | slide-04-nodejs-application.mp3 |
| 5 | Dockerfile | ~60s | slide-05-dockerfile.mp3 |
| 6 | Terraform Infrastructure | ~75s | slide-06-terraform-infrastructure.mp3 |
| 7 | Kubernetes Manifests | ~60s | slide-07-kubernetes-manifests.mp3 |
| 8 | CI/CD Pipeline | ~75s | slide-08-cicd-pipeline.mp3 |
| 9 | Demo Results | ~60s | slide-09-demo-results.mp3 |
| 10 | Summary & Next Steps | ~45s | slide-10-summary-next-steps.mp3 |

**Total Duration: ~9-10 minutes**

---

## Creating the Final Video

### Using Canva (Free)
1. Go to [canva.com](https://canva.com)
2. Create new → Video presentation
3. Upload your `.pptx` slides
4. Add audio to each slide
5. Export as MP4

### Using PowerPoint
1. Open `DevOps-AWS-EKS-Tutorial.pptx`
2. For each slide: Insert → Audio → Audio on My PC
3. Set audio to play automatically
4. File → Export → Create a Video

### Using Video Editors
- **Free:** DaVinci Resolve, Shotcut, OpenShot
- **Paid:** Adobe Premiere, Final Cut Pro

---

## Files in This Package

```
devops-eks-project/
├── DevOps-AWS-EKS-Tutorial.pptx  ← Your presentation slides
├── video-script.md               ← Full narration script
├── voice-sample.mp3              ← Your processed voice sample
├── generate-narration.js         ← Auto-generation script
├── VOICE-GENERATION-GUIDE.md     ← This file
├── app/                          ← Node.js application code
├── k8s/                          ← Kubernetes manifests
├── terraform/                    ← Infrastructure code
└── .github/workflows/            ← CI/CD pipeline
```

---

## Need Help?

- **ElevenLabs docs:** https://docs.elevenlabs.io
- **Free tier:** 10,000 characters/month (enough for this tutorial!)
- **Voice cloning:** Works best with clear, consistent audio samples

Good luck with your DevOps tutorial video! 🚀
