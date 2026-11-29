export type ProjectStatus = "Completed" | "Live Demo" | "Ongoing" | "Prototype";

export type ArchitectureNode = {
  id: string;
  label: string;
  sublabel: string;
  layer: "sensor" | "embedded" | "compute" | "bus";
};

export type ProjectItem = {
  id: string;
  code: string;
  title: string;
  category: string;
  problem: string;
  highlights: string[];
  role: string;
  status: ProjectStatus;
  stack: string[];
  metrics: Array<{
    label: string;
    value: string;
  }>;
  links: {
    github?: string | null;
    demo?: string | null;
  };
  architecture: {
    nodes: ArchitectureNode[];
  };
};

export type InternshipItem = {
  id: string;
  index: string;
  role: string;
  company: string;
  location: string;
  period: string;
  status: "Completed" | "Ongoing";
  summary: string;
  highlights: string[];
  stack: string[];
};

export type SkillGroup = {
  id: string;
  code: string;
  title: string;
  items: string[];
};

export type CertificationItem = {
  title: string;
  issuer: string;
};

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

export function withBasePath(path: string): string {
  return `${basePath}${path}`;
}

export const siteContent = {
  site: {
    name: "Kishore Narayanan S R — Portfolio",
    title: "Kishore Narayanan S R | Automotive R&D, Edge AI & Embedded Systems",
    description:
      "IoT Engineering undergraduate with automotive R&D internship experience at RNTBCI and Renault Group. Building Edge AI vision, CAN security, and connected vehicle systems.",
    url:
      process.env.NEXT_PUBLIC_SITE_URL ||
      "https://kishorenarayanansr.github.io/My_Portfolio",
    copyrightYear: 2026,
  },
  owner: {
    name: "Kishore Narayanan S R",
    shortName: "Kishore Narayanan",
    headline: "Automotive R&D · Edge AI · Embedded Systems · Connected Vehicles",
    subline:
      "Former Research & Advanced Engineering Intern (RNTBCI) · Former AIoT Engineer Intern (Renault Group)",
    location: "Chennai, India",
    education: {
      degree: "B.E. Computer Science Engineering (Internet of Things)",
      institution: "Saveetha Engineering College, Chennai",
      period: "2023 – 2027",
      cgpa: "8.14 / 10",
      cgpaNote: "through Semester 5",
    },
    summary:
      "IoT Engineering undergraduate with hands-on automotive R&D experience at Renault Group and RNTBCI. Experienced in Machine Learning, Edge AI, Computer Vision, and Embedded Systems, with practical exposure to AI deployment and automotive technology development. Focused on Advanced Product Development, intelligent vehicle systems, and next-generation automotive technologies.",
    areasOfInterest: [
      "Automotive IoT & Connected Vehicles",
      "EV Systems & Smart Mobility",
    ],
    links: {
      github: "https://github.com/KISHORENARAYANANSR",
      linkedin: "https://www.linkedin.com/in/kishorenarayanansr",
      email: "kishorenarayanan2627@gmail.com",
      formSubmitEndpoint: "" as string,
      resumePdf: withBasePath("/resume.pdf"),
    },
  },
  internships: [
    {
      id: "rntbci",
      index: "01",
      role: "Research & Advanced Engineering Intern",
      company: "Renault Nissan Technology & Business Centre India (RNTBCI)",
      location: "Chennai, India",
      period: "Jun 2026 – Sept 2026",
      status: "Completed",
      summary:
        "Delivered automotive R&D contributions spanning Machine Learning, Edge AI, embedded computing platforms, and intelligent vehicle technologies.",
      highlights: [
        "Worked on automotive R&D initiatives involving ML, Edge AI, embedded systems, and intelligent vehicle technologies.",
        "Gained hands-on experience with automotive sensing, radar-based technologies, signal/data processing, and ML-based classification.",
        "Worked with embedded computing platforms, real-time data processing, and communication interfaces for automotive applications.",
        "Contributed to model deployment, system integration, performance evaluation, and optimization of AI/ML solutions on edge devices.",
      ],
      stack: [
        "Edge AI",
        "Radar Sensing",
        "Embedded Platforms",
        "Signal Processing",
        "ML Classification",
      ],
    },
    {
      id: "renault-plant",
      index: "02",
      role: "AIoT Engineer Intern",
      company: "Renault Group (Chennai Plant)",
      location: "Chennai, India",
      period: "Aug 2025 – Jan 2026",
      status: "Completed",
      summary:
        "Built and deployed production-grade Edge AI computer vision inspection systems on NVIDIA Jetson integrated directly with Siemens PLCs via Modbus.",
      highlights: [
        "Developed and deployed Edge AI-based vision inspection solutions using YOLOv5 on NVIDIA Jetson for real-time object detection across 2+ production systems.",
        "Built an end-to-end computer vision pipeline covering data collection, model development, inference optimization, and edge deployment using Ultralytics.",
        "Integrated computer-vision inference outputs with Siemens PLCs through Modbus for automated production-line decision making.",
        "Optimized YOLOv5 inference on Jetson for continuous real-time operation in an industrial production environment.",
      ],
      stack: [
        "YOLOv5 (Ultralytics)",
        "NVIDIA Jetson",
        "Siemens PLC",
        "Modbus",
        "OpenCV",
        "TensorRT / ONNX",
      ],
    },
  ] satisfies InternshipItem[],
  projects: [
    {
      id: "canvas",
      code: "PRJ 01 · NETWORK SECURITY",
      title: "CANVAS — Automotive Network Simulation & Cybersecurity Platform",
      category: "Vehicle Bus & IDS",
      problem:
        "Simulated real-time CAN/LIN/Ethernet communication across 11 ECUs (Engine, ABS, BMS, ADAS) in Python with a deterministic scheduler achieving <2ms jitter.",
      highlights: [
        "Simulated real-time CAN/LIN/Ethernet communication across 11 ECUs (Engine, ABS, BMS, ADAS) in Python with a deterministic scheduler, achieving <2ms jitter.",
        "Implemented CAN spoofing, DoS flood, and brake/speed spoof attacks with a rule-based IDS for live anomaly detection and alerting.",
        "Deployed a live telemetry dashboard using Flask and Socket.IO on Render Cloud with real-time WebSocket streaming.",
      ],
      role: "Creator & Systems Developer",
      status: "Live Demo",
      stack: ["Python", "CAN / LIN / Ethernet", "Flask", "Socket.IO", "IDS"],
      metrics: [
        { label: "ECUs Simulated", value: "11 ECUs" },
        { label: "Scheduler Jitter", value: "< 2 ms" },
        { label: "Telemetry Stream", value: "WebSocket" },
      ],
      links: {
        github:
          "https://github.com/KISHORENARAYANANSR/CANVAS_Automotive-Network-Simulation-Cybersecurity-Testing-Platform",
        demo: "https://canvas-platform.onrender.com/",
      },
      architecture: {
        nodes: [
          {
            id: "ecu",
            label: "11 Virtual ECUs",
            sublabel: "Engine, ABS, BMS, ADAS",
            layer: "sensor",
          },
          {
            id: "bus",
            label: "CAN / LIN / Eth",
            sublabel: "<2ms deterministic scheduler",
            layer: "bus",
          },
          {
            id: "ids",
            label: "Rule-Based IDS",
            sublabel: "Spoof & DoS flood detection",
            layer: "compute",
          },
          {
            id: "ws",
            label: "Flask + Socket.IO",
            sublabel: "Live telemetry on Render",
            layer: "embedded",
          },
        ],
      },
    },
    {
      id: "autocare-iot",
      code: "PRJ 02 · EV TELEMETRY",
      title: "AutoCare IoT — Smart Vehicle Health Monitoring System",
      category: "EV Diagnostics",
      problem:
        "EV health monitoring platform simulating OBD-II telemetry across 7 critical powertrain parameters for early fault detection and predictive maintenance.",
      highlights: [
        "Developed an EV health monitoring system simulating OBD-II data across 7 parameters including battery voltage, SoC, motor temperature, and DTC fault codes.",
        "Built a React.js + Firebase dashboard for live monitoring and threshold-based alerts.",
        "Enabled predictive maintenance through early fault detection and data visualisation.",
      ],
      role: "Full-Stack IoT Developer",
      status: "Completed",
      stack: ["OBD-II", "React.js", "Firebase", "EV Telemetry", "Predictive Alerts"],
      metrics: [
        { label: "OBD-II Signals", value: "7 Params" },
        { label: "Sync Backend", value: "Firebase" },
        { label: "Fault Detection", value: "DTC Codes" },
      ],
      links: {
        github: "https://github.com/KISHORENARAYANANSR/AutoCare-IoT",
        demo: null,
      },
      architecture: {
        nodes: [
          {
            id: "obd",
            label: "EV OBD-II Sim",
            sublabel: "Voltage, SoC, Motor Temp",
            layer: "sensor",
          },
          {
            id: "dtc",
            label: "Threshold Engine",
            sublabel: "DTC fault classification",
            layer: "embedded",
          },
          {
            id: "fb",
            label: "Firebase Realtime",
            sublabel: "Cloud state & alerts",
            layer: "bus",
          },
          {
            id: "ui",
            label: "React.js Console",
            sublabel: "Predictive health charts",
            layer: "compute",
          },
        ],
      },
    },
    {
      id: "arms",
      code: "PRJ 03 · EDGE VISION + LLM",
      title: "ARMS — AI-Based Road Accident Monitoring System",
      category: "Computer Vision & LLM",
      problem:
        "Automated road-accident detection pipeline trained on dashcam and CCTV footage combining CNN frame classification with LLM severity triage.",
      highlights: [
        "Built a computer vision-based accident detection system trained on public CCTV/dashcam footage, achieving ~75% detection accuracy in testing.",
        "Integrated CNN-based detection with an LLM to classify accident severity and predict possible injuries from detected frames.",
        "Designed real-time alert mechanisms to improve emergency response time.",
      ],
      role: "ML & Vision Engineer",
      status: "Completed",
      stack: ["CNN", "OpenCV", "LLM Triage", "Python", "Real-Time Alerts"],
      metrics: [
        { label: "Test Accuracy", value: "~75%" },
        { label: "Reasoning Layer", value: "CNN + LLM" },
        { label: "Input Feed", value: "CCTV / Dashcam" },
      ],
      links: {
        github:
          "https://github.com/KISHORENARAYANANSR/ARMS-AI_Powered_Accident_Detection_and_Emergency_Response_System",
        demo: null,
      },
      architecture: {
        nodes: [
          {
            id: "cam",
            label: "CCTV / Dashcam",
            sublabel: "Traffic video ingestion",
            layer: "sensor",
          },
          {
            id: "cnn",
            label: "CNN Detector",
            sublabel: "~75% accident detection",
            layer: "compute",
          },
          {
            id: "llm",
            label: "LLM Classifier",
            sublabel: "Severity & injury prediction",
            layer: "embedded",
          },
          {
            id: "alert",
            label: "Emergency Dispatch",
            sublabel: "Real-time response alert",
            layer: "bus",
          },
        ],
      },
    },
    {
      id: "autolink-v2v",
      code: "PRJ 04 · CONNECTED VEHICLES",
      title: "AutoLink V2V — Vehicle Emergency Communication System",
      category: "V2V Safety",
      problem:
        "Connected-vehicle safety system performing edge ML crash detection and low-latency Vehicle-to-Vehicle hazard broadcasting to prevent secondary collisions.",
      highlights: [
        "Developing a connected vehicle system for real-time accident detection and V2V communication.",
        "Implementing ML-based crash detection using sensor data on edge devices.",
        "Focused on improving road safety and preventing secondary collisions.",
      ],
      role: "Embedded & ML Systems Lead",
      status: "Ongoing",
      stack: ["Edge ML", "V2V Comms", "IMU / Sensors", "Embedded Systems"],
      metrics: [
        { label: "Target Link", value: "V2V Mesh" },
        { label: "Inference", value: "On-Device ML" },
        { label: "Phase", value: "Ongoing" },
      ],
      links: {
        github: "https://github.com/KISHORENARAYANANSR",
        demo: null,
      },
      architecture: {
        nodes: [
          {
            id: "imu",
            label: "Vehicle Sensors",
            sublabel: "Impact & kinematics",
            layer: "sensor",
          },
          {
            id: "ml",
            label: "Edge ML Model",
            sublabel: "On-device crash detection",
            layer: "compute",
          },
          {
            id: "v2v",
            label: "V2V Broadcast",
            sublabel: "Peer hazard beacon",
            layer: "bus",
          },
          {
            id: "rx",
            label: "Nearby Vehicles",
            sublabel: "Secondary crash prevention",
            layer: "embedded",
          },
        ],
      },
    },
  ] satisfies ProjectItem[],
  skills: [
    {
      id: "programming",
      code: "01",
      title: "Programming",
      items: ["Python", "Embedded C"],
    },
    {
      id: "ai-cv",
      code: "02",
      title: "AI/ML & Computer Vision",
      items: ["Machine Learning", "Computer Vision", "OpenCV", "CNN", "Edge AI"],
    },
    {
      id: "edge-deploy",
      code: "03",
      title: "Edge AI & Deployment",
      items: ["YOLOv5 (Ultralytics)", "ONNX", "TensorRT", "Model Deployment"],
    },
    {
      id: "embedded-auto",
      code: "04",
      title: "Embedded & Automotive",
      items: ["NVIDIA Jetson", "Raspberry Pi", "STM32", "ESP32", "Linux", "Sensors"],
    },
    {
      id: "iot-cloud",
      code: "05",
      title: "IoT & Cloud",
      items: ["Microsoft Power Automate", "Power Apps", "Firebase"],
    },
    {
      id: "tools",
      code: "06",
      title: "Tooling & Protocols",
      items: ["Git", "PLC (Modbus)", "STM32CubeIDE", "CAN / LIN / Ethernet"],
    },
  ] satisfies SkillGroup[],
  certifications: [
    {
      title: "Computer Vision with Embedded Machine Learning",
      issuer: "Edge Impulse",
    },
    {
      title: "Introduction to the Internet of Things and Embedded Systems",
      issuer: "UC Irvine",
    },
    {
      title: "ARM Cortex (STM32) Fundamentals: Building Embedded Systems",
      issuer: "EDUCBA",
    },
    {
      title: "AWS Cloud Technical Essentials",
      issuer: "Amazon Web Services",
    },
    {
      title: "Design of CPS with ARM Processor using Embedded C",
      issuer: "L&T EduTech",
    },
  ] satisfies CertificationItem[],
};
