export type ResearchPaper = {
  slug: string;
  title: string;
  shortTitle: string;
  authors: string[];
  topics: string[];
  technologies: string[];
  conference: string;
  status: string;
  statusDetail: string;
  summary: string;
  question: string;
  methodology: string[];
  evaluation: string;
  findings: string[];
  results: {
    caption: string;
    columns: string[];
    rows: string[][];
    note: string;
  };
  limitations: string[];
  pdf: string;
  aliases: string[];
  relatedProject?: string;
};

// Manuscript content comes from the supplied PDFs. Conference status comes from
// Atharva's December 14, 2026 update, not from acceptance/publication metadata.
export const researchAffiliation =
  "Department of Information Technology, K.J. Somaiya School of Engineering, Somaiya Vidyavihar University, Mumbai, India";

export const researchPapers: ResearchPaper[] = [
  {
    slug: "shift-aware-surveillance",
    title:
      "Shift-Aware Spatial-Temporal Modeling for Proactive Restricted-Zone Surveillance: A Comparative Analysis of Static, Recurrent, and Hybrid Architectures",
    shortTitle: "Temporal modeling for restricted-zone surveillance",
    authors: [
      "Atharva Rathi",
      "Ayush Patil",
      "Atharv Patil",
      "Aayush Solanke",
      "Yogita Borse",
    ],
    topics: ["Computer vision", "Trajectory modeling", "LSTM / GRU", "Edge AI"],
    technologies: [
      "PyTorch",
      "YOLOv8",
      "ByteTrack",
      "XGBoost",
      "Random Forest",
      "LSTM",
      "GRU",
    ],
    conference: "ICSCSD 2026",
    status: "Presented · decision pending",
    statusDetail:
      "Presented at ICSCSD 2026. The subsequent acceptance decision is pending; acceptance and publication are not confirmed.",
    summary:
      "A comparison of static tree ensembles, recurrent networks, and late-fusion models for classifying trajectory-derived behavior near restricted zones. The framework combines YOLOv8-Nano and ByteTrack with compact kinematic features and track-level data partitioning.",
    question:
      "Does explicit temporal memory improve trajectory-based behavior classification compared with instantaneous features, and does late fusion add useful information?",
    methodology: [
      "Detect people with YOLOv8-Nano and associate detections using ByteTrack. Use the bounding-box foot point to calculate restricted-zone geometry.",
      "Build seven-dimensional spatial/kinematic descriptors over 15-frame windows, including speed variation, zone distance, dwell, and stopping behavior.",
      "Generate six behavior classes with deterministic trajectory-level heuristics, then split by track identity to reduce leakage between correlated frames.",
      "Compare Random Forest and XGBoost against two-layer GRU/LSTM networks and a probability-level late-fusion hybrid.",
    ],
    evaluation:
      "The manuscript reports 621,854 tracklet telemetry instances from outdoor CCTV footage. A 70/15/15 split is applied to unique trajectory IDs. Test trajectories contribute 286,721 static instances and 265,970 valid sequential windows after recurrent warm-up. Results below are reported by the manuscript, not independently rerun portfolio benchmarks.",
    findings: [
      "LSTM reports 90.43% accuracy and 0.8904 weighted F1, versus 88.30% and 0.8690 for XGBoost, the strongest static baseline.",
      "The reported weighted-F1 improvement over XGBoost is 0.0214. Critical-intrusion recall is similar: 86.44% for LSTM and 86.25% for XGBoost.",
      "The validation blending sweep reports no improvement over the sequential model alone, with degradation when the static weight exceeds 40%.",
    ],
    results: {
      caption: "Reported held-out results — manuscript Table I",
      columns: ["Model", "Accuracy", "Weighted F1", "Critical recall"],
      rows: [
        ["Random Forest", "76.64%", "0.8073", "84.98%"],
        ["XGBoost", "88.30%", "0.8690", "86.25%"],
        ["GRU", "87.63%", "0.8643", "84.53%"],
        ["LSTM", "90.43%", "0.8904", "86.44%"],
        ["Late-fusion hybrid (α = 0.5)", "88.21%", "0.8662", "84.16%"],
      ],
      note: "Critical recall is recall for the critical-intrusion class. Static and recurrent evaluations use different numbers of valid instances because sequence models require a 15-frame warm-up.",
    },
    limitations: [
      "Labels are heuristic behavior categories rather than independently verified human intent. Results should be interpreted within that labeling scheme.",
      "Fleeing and critical-intrusion classes together account for more than 95% of the test set. Active scouting is absent from the test split, and approaching-boundary examples are very scarce; weighted F1 does not establish reliable performance across all six classes.",
      "Track-level holdout reduces identity leakage within the recorded scene. Cross-camera and cross-environment generalization remain future work.",
    ],
    pdf: "/research/shift-aware-surveillance.pdf",
    aliases: [
      "shift aware",
      "restricted zone surveillance",
      "ICSCSD",
      "ICSCSD 2026",
    ],
    relatedProject: "restricted-zone-monitoring",
  },
  {
    slug: "rockburst-federated-learning",
    title:
      "Privacy-Preserving Federated Learning for Rockburst Risk Prediction Over Lossy Underground Tunnel Networks",
    shortTitle: "Federated learning over lossy tunnel networks",
    // The supplied draft's sixth-author placeholder is intentionally unlisted,
    // as requested by Atharva. The downloadable manuscript is preserved intact.
    authors: [
      "Atharva Rathi",
      "Ayush Patil",
      "Hriday Shah",
      "Ayush Goyal",
      "Atharv Patil",
    ],
    topics: [
      "Federated learning",
      "Differential privacy",
      "Network simulation",
      "Industrial IoT",
    ],
    technologies: [
      "PyTorch",
      "Flower",
      "Opacus",
      "ns-3",
      "Federated learning",
      "Differential privacy",
      "DP-SGD",
    ],
    conference: "IConSIP 2027",
    status: "Submitted",
    statusDetail:
      "Submitted to IConSIP 2027. Acceptance and publication are not confirmed.",
    summary:
      "A trace-driven simulation framework coupling lossy underground network delivery, federated training, and differential-privacy accounting. Three virtual mines train a compact temporal CNN, with ns-3 traces controlling which sensor windows and model updates reach their destinations.",
    question:
      "How do tunnel packet loss and incomplete federated updates affect prediction utility and the privacy budget of differentially private federated learning?",
    methodology: [
      "Generate synthetic four-channel, 12-step sensor windows for three virtual mines at depths of 550, 1,050, and 1,650 metres.",
      "Simulate multihop 802.11g tunnel relays and backhaul in ns-3.43 under nominal and stressed links. Trace delivery determines available training samples and round participation.",
      "Train a 502-parameter temporal CNN using PyTorch and Flower. The 2,008-byte model is delivered in three UDP fragments per direction; incomplete transfers exclude that contribution.",
      "Compare centralized, local-only, non-private FedAvg, fixed-clipping DP-FedAvg, and depth-adaptive DP-FedAvg, using Opacus Rényi DP-SGD accounting.",
    ],
    evaluation:
      "The study uses synthetic data from three virtual sites, three replicate seeds (17, 29, 43), and 12 federated rounds. Each replicate begins with 57,600 candidate training windows and 7,200 held-out test windows. The private methods are evaluated at noise multipliers 0.8, 1.2, and 1.8, with δ = 10⁻⁵. Results are reported simulation outcomes, not field rockburst-prediction performance.",
    findings: [
      "At σ = 1.2, fixed-clipping DP-FedAvg reports alert F1 of 0.797 with worst-site ε = 2.02 under nominal links, and 0.787 with ε = 2.30 under stressed links.",
      "The worst-site privacy budget rises by about 14% under stress. The paper links this to delivered datasets shrinking and increasing the Poisson sampling rate; that mechanism is not isolated by a controlled experiment.",
      "The depth-adaptive clipping heuristic trails fixed clipping by 0.006–0.009 F1 at identical ε in the reported runs. This is a negative result rather than evidence that the adaptive heuristic improves utility.",
    ],
    results: {
      caption: "Reported simulation results at σ = 1.2 — manuscript Table II",
      columns: ["Scenario", "Method", "Alert F1", "Worst-site ε"],
      rows: [
        ["Nominal", "Non-private FedAvg", "0.805", "Not DP"],
        ["Nominal", "Fixed-clipping DP", "0.797", "2.02"],
        ["Nominal", "Depth-adaptive DP", "0.791", "2.02"],
        ["Stressed", "Non-private FedAvg", "0.812", "Not DP"],
        ["Stressed", "Fixed-clipping DP", "0.787", "2.30"],
        ["Stressed", "Depth-adaptive DP", "0.778", "2.30"],
      ],
      note: "Replicate means across three seeds; δ = 10⁻⁵. The privacy unit is one labeled sensor window, not an entire mine. Non-private FedAvg has no differential-privacy guarantee.",
    },
    limitations: [
      "All data are synthetic and lack field calibration. Absolute F1 values do not transfer to operational rockburst prediction.",
      "The study has three sites, three seeds, and no confidence intervals. Small fixed-versus-adaptive gaps may be within run-to-run variation; learning rate was not tuned separately for each clipping norm.",
      "Mines are simulated independently, without cross-site radio interference or shared-backhaul congestion. Opacus uses non-cryptographic RNG mode; the reported setup is not a hardened production privacy implementation.",
    ],
    pdf: "/research/rockburst-federated-learning.pdf",
    aliases: [
      "rockburst",
      "federated learning",
      "IConSIP",
      "IConSIP 2027",
      "tunnel networks",
    ],
  },
];
