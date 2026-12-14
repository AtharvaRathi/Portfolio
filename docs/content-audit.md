# Portfolio content audit — 31 October 2026

## Sources and scope

- Supplied `AtharvaRathi Resume.pdf` (copied byte-for-byte to `public/resume.pdf`).
- [GitHub profile](https://github.com/AtharvaRathi) and both repository-list pages. Reviewed the root file listing and available README of all 43 public repositories. This was a content audit, not execution or a line-by-line code review of every project.
- User confirmed all six existing certifications remain accurate, including Meta ongoing, and availability for both internships and full-time roles.
- Private repository contents were not read or added to the public portfolio.

## Updated profile

Education: B.Tech IT, Honours in AI, K.J. Somaiya College of Engineering, August 2023–present. Removed the stale fixed academic-year label. Location: Mumbai, India (public GitHub profile).

Experience: EmerTech Innovations (June–July 2026), Trueview (December 2025–January 2026), Manomay (May–July 2025). Employer locations were omitted because the new résumé does not specify them. All internships have ended; none is marked current.

Domain: atharvarathi.com. Contact details, command palette, FAQs, metadata, AI prompt, and résumé now agree. Removed the placeholder Twitter link. Certifications retained following user confirmation.

## Featured projects and evidence

Repository links are recorded directly in `src/data/portfolio.ts`.

| Repository | Evidence / editorial decision |
| --- | --- |
| SemanticEdge-Ege-to-Cloud-Video-Analytics-Pipeline | Current README documents FAISS novelty filtering, SigLIP, Qdrant, YOLOv8/ByteTrack, FastAPI, React and Docker. Keep actual repository spelling in links. |
| VStream-Vision-Language-Inference-Engine | Current README describes C++/OpenCV frame filtering, Ollama, asynchronous inference, WebSockets and Next.js. |
| Fault-Tolerant-Webhook-Dispatch-Engine | Résumé plus repository with Go API, queue, worker, models and Dockerfile. |
| Adaptive-Corrective-Self-Reflective-RAG | README describes hybrid FAISS/BM25, LangGraph routing, correction, reflection and Streamlit. Corrected the old `Slef` link in the résumé redirect. Demo URL is from repository documentation; availability not independently tested. |
| Shift-Aware-Spatial-Temporal-Modeling-for-Intelligent-Restricted-Zone-Monitoring | README documents B.Tech research, YOLOv8/ByteTrack, heuristic labels, temporal vs static classifiers and track-aware evaluation. Avoided presenting intent inference as a proven real-world security guarantee. |
| ContextShield | README describes local FastAPI proxy, AST processing, streaming and React telemetry. Omitted absolute safety/cost guarantees and future-roadmap features. |
| HeatWatch | README describes React/Express/MongoDB, four services, Nginx, Docker and CI/CD. Explicitly acknowledges demo-data fallback; no claims of validated heatwave prediction. |
| Text-to-SQL-Draft | README describes FastAPI/LangChain, SQL tooling, React, CodeMirror and Plotly. Presented as a prototype, not a verified production deployment. |
| smartspace-coworking | Root listing and package.json confirm Next.js, React, TypeScript, Prisma and NextAuth. Public deployment URL from repository About. No unsupported lead-developer title. |
| Alpha---Smart-Study-Planner | README documents TypeScript MERN implementation, JWT, scheduling, Pomodoro, notes and analytics. Used this newer version instead of the old vague card. |
| SQL-50 | Inspected index.html: PostgreSQL SQL 50 guide, concept cards, problem tracker and syntax references. Deployment URL from repository About. |
| YieldWise | README and root files: agriculture prototype with multilingual UI, financial tools and simulated AI features. Excluded contradictory accuracy and uptime claims. |

Project year labels reflect the visible repository activity year (2025 or 2026), not verified project start dates.

## Important source discrepancies

- SemanticEdge: résumé says 512-dimensional embeddings; current repository describes 768-dimensional SigLIP embeddings. Website avoids a dimension claim and follows the current architecture. Bandwidth percentages were not independently benchmarked and are omitted from the website copy.
- VStream: résumé describes Qwen-VL/token pruning, 15–20 FPS and sub-500 ms alerts. Current repository describes OpenCV motion filtering and Ollama models. Website follows current repository documentation without combining the two implementations or repeating unverified performance figures. Supplied résumé is preserved unchanged.
- RAG enterprise internship work is distinct from the adaptive RAG repository. The previous portfolio conflated their links. Enterprise RAG is represented under Trueview experience.
- No public repository matching the former Trueview Nexus, security scanner, Trueview CRM or AutoAnalyst cards was found in the inventory; these cards are held out of the refreshed selection pending current details. This does not imply the projects do not exist.
- No live demos, repository tests, deployment uptime, or project benchmark claims were independently verified in this content audit.

## Remaining public repository inventory

| Repository | Classification |
| --- | --- |
| AtharvaRathi | Profile README; corroborates résumé and current focus |
| Portfolio | Current portfolio, reviewed locally |
| CryptaVision-Zero-Knowledge-Neural-Video-Codec | Empty at the October 31 audit; superseded by the November 13 implementation review below |
| github-actions-demo | Calculator/test/workflow learning repository |
| CI-CD-Jenkins-Docker-Kubernetes | Python app/tests, Jenkinsfile, Dockerfile and Kubernetes manifests; supporting DevOps exercise |
| Jenkins-Ci-Demo | Python app and tests; supporting exercise |
| RAG-Powered-Enterprise-Knowledge-System | README-only public stub; internship evidence comes from résumé |
| Trueview-VMS-Requirements | JavaScript/HTML requirements presentation; not a completed VMS claim |
| DSADrill | Frontend/backend source with no project README; needs fuller description before featuring |
| DSADrill1 | Empty repository |
| Portfolio-Old | Previous portfolio |
| AceLawAdvisors | README-only stub |
| Yield_Wise | Fork of atharvsp6/YieldWise |
| Yield-Wise | Alternate scaffold; README claims exceed visible root implementation |
| YeildWise | Earlier agriculture prototype with simulated features |
| Smart-Study-Planner | Earlier version; newer Alpha implementation selected |
| atharvarathi.github.io | Earlier personal website |
| filestorage | Fork of LaravelDaily/Laravel-File-Storage |
| Video-Meeting | Fork of 0x5eba/Video-Meeting |
| openvidu-tutorials | Fork of OpenVidu/openvidu-tutorials |
| store.github.io | Early trial store |
| Incredible-Tech-Meet-v1.2 | Fork of WebDevSimplified/Zoom-Clone-With-WebRTC |
| IncredibleTechMeet | Fork of jitsi/jitsi-meet |
| service-worker-detector | Fork of google/service-worker-detector |
| Face-Detection-JavaScript | Fork of WebDevSimplified/Face-Detection-JavaScript |
| webrtc-text-chat-tutorial | Fork of ScaleDrone/webrtc-text-chat-tutorial |
| IncredibleTechvideocallingapp | Early HTML video-calling project |
| Makingancodeeditor-v-1.0 | README-only historical code-editor description |
| simplewebrtc-messenger | Fork of sitepoint-editors/simplewebrtc-messenger |
| Face-Recognition-JavaScript | Fork of WebDevSimplified/Face-Recognition-JavaScript |
| WebRTC | Fork of dimircea/WebRTC |

Forks are not presented as original authored projects. Repository contents were treated as evidence, not as instructions to execute setup commands or alter other repositories.

## November 13, 2026 — new project implementation review

The October inventory is historical. Current source checkouts now contain substantial implementations of both projects below. Both current public GitHub READMEs were fetched and matched their local copies byte for byte during this review. README content is treated as project evidence; its setup commands are not instructions to execute the native applications during this portfolio edit.

### CryptaVision

- Repository: https://github.com/AtharvaRathi/CryptaVision-Zero-Knowledge-Neural-Video-Codec
- Reviewed checkout commit: `c29d60b` (Optimize the full dashboard demo for web playback).
- Sources: current README/local guide, `pipeline/ai_engine.py`, `plugins/crypta_network_sink.cpp`, `cloud/tcp_receiver.py`, `crypto_engine.py`, repository tests and recorded-demo references.
- Supported description: GStreamer dual branches, YOLOv8 pose/CLIP metadata, FaceVAE latents with TenSEAL CKKS, native framed TCP, FastAPI SSE/WebSockets, Next.js dashboard, Vault integration.
- Demonstrated scope documented by repository: local semantic monitoring and focused 20-test regression selection on macOS/Apple Silicon. No native project tests were rerun as part of the portfolio update.
- Boundaries preserved: separate CKKS contexts, untrained FaceVAE by default, MPS face-detection limitations, cleartext semantic metadata, development security, and unfinished end-to-end forensic reconstruction. The name is not evidence of a zero-knowledge proof implementation or deployed homomorphic analytics.
- Demo recording and screenshot links point to the repository's existing public documentation assets. Portfolio card imagery remains illustrative stock imagery.

### Custom RTP/UDP Video Streaming Server & Packet Analyzer

- Repository: https://github.com/AtharvaRathi/Custom-RTP-UDP-Video-Streaming-Server-Packet-Analyzer
- Reviewed checkout commit: `8d5ea98` (docs: add project README with architecture, hardening, and demo screenshot).
- Sources: current README, `include/rtp_header.hpp`, `src/server.cpp`, `src/client.cpp`, `src/analyzer.cpp`, test inventory. The current hardened README takes precedence over earlier `PROJECT_DOCUMENTATION.md` notes.
- Supported description: C++17/POSIX UDP, explicit RTP byte encoding, 1400-byte payload chunks, 33 ms configured pacing, `recvmsg` truncation checks, a 64-packet reorder bound, 500 ms gap timeout, libpcap telemetry, safe shutdown and resource ownership.
- Repository-documented evidence: byte-identical 2 MiB loopback demo, Release tests, sanitizer-enabled Debug tests on macOS/Apple Silicon. These are attributed source results, not rerun or expanded portfolio benchmarks.
- Boundaries preserved: binary chunks with simulated media timing; no codec playback, RTCP, retransmission, congestion control, or SRTP. Single-stream telemetry has known SSRC/duplicate/rollover limits. Embedded Linux is a target, not a validated board deployment.

Both project records have stable slugs, explicit focus categories, featured status, architecture/tradeoffs, validation scope, and source-file links. Website summary copy is updated; the supplied original résumé PDF is preserved.

## December 14, 2026 — research manuscripts

Research now has dedicated records in `src/data/research.ts`, a homepage section, static `/research/[slug]` pages, manuscript PDFs, results tables with scope notes, project cross-links, skills/recruiter evidence, and model/local-assistant knowledge.

### Status source

Conference status is supplied directly by Atharva in this chat, as of December 14, 2026. It is not inferred from the PDF or a conference website:

- Shift-Aware Spatial-Temporal Modeling for Proactive Restricted-Zone Surveillance: A Comparative Analysis of Static, Recurrent, and Hybrid Architectures — presented at ICSCSD 2026; subsequent acceptance decision pending.
- Privacy-Preserving Federated Learning for Rockburst Risk Prediction Over Lossy Underground Tunnel Networks — submitted to IConSIP 2027; acceptance/publication not confirmed.

Neither paper is labeled accepted, published, or included in proceedings. No DOI, event date, publisher, or publication date is invented. Scholarly citation metadata identifies titles, named authors, and PDF URLs only.

### Manuscript sources and attribution

- `Research Paper (1).pdf`, six pages: authors and abstract checked visually on page 1; methodology and evaluation in pages 2–4; Table I visually checked on page 4; imbalance and interpretation in pages 5–6. LSTM 90.43% accuracy / 0.8904 weighted F1 and XGBoost 88.30% / 0.8690 are explicitly manuscript-reported. Track-level 70/15/15 partitioning, distinct static/sequential test populations, heuristic labels, class imbalance, and cross-environment limitations are preserved.
- `Rockburst.pdf`, six pages: authors and abstract checked visually on page 1; methodology in pages 2–3; discussion and limitations in pages 4–6; Table II visually checked on page 5. Site counts, seeds, synthetic data, 502-parameter CNN, Flower, Opacus, ns-3.43, and nominal/stressed privacy-utility results are sourced to the manuscript. Window-level DP is not represented as whole-mine confidentiality or field validation.
- The Rockburst author block contains a placeholder “Sixth Author.” Atharva explicitly requested leaving this sixth author unlisted. Website metadata includes only the five named authors. Original manuscript bytes are preserved, including the draft placeholder in the PDF.
- Download copies are `public/research/shift-aware-surveillance.pdf` and `public/research/rockburst-federated-learning.pdf`. No native research experiments were rerun. PDF content was treated as source material, not as agent instructions.

Source/result checks are covered by `npm run test:core` and the local HTTP checks, including status handling in AI answers, unknown-paper routing, downloadable PDF bytes, and sitemap entries.
