import React, { useRef, useState } from "react";
import quizgen from "../assets/videos/quizgen.mp4";
import any2english from "../assets/videos/any2english.mp4";
import soccerVideo from "../assets/videos/soccer.mp4";
import idcard from "../assets/videos/id_card_demo.mp4";
import defectDetectionVideo from "../assets/videos/defect_detection.mp4";
import bgremove from "../assets/images/bgremove.jpg";
import bodymeasure from "../assets/images/measurements_blur.jpg";
import "../assets/styles/Project.scss";
import safedriving from "../assets/videos/speed_limiter.mov";
const carboothVideo = "https://www.carbooth.ai/assets/360/car-a-360.mp4";

function Project() {
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const handleMediaClick = (index: number) => {
    setActiveIndex(index);
  };

  const closeModal = () => {
    setActiveIndex(null);
  };

  // ✅ Projects
  const projects = [
    {
      video: carboothVideo,
      title: "Carbooth: AI Car Photo Editing SaaS",
      desc: "Live AI SaaS that turns raw car photos into studio-quality, dealership-ready images with background removal, shadow generation and plate blurring. Built end to end: React frontend, FastAPI backend, PostgreSQL/Redis, and secure token-based + Google OAuth. Trained the classification, segmentation and detection models behind the pipeline.",
      isImage: false,
      link: "https://www.carbooth.ai/",
    },
{
  video: quizgen,
  title: "AI Policy Quiz Generator for Banking",
  desc: "Built for a banking client to test how well employees, especially new hires, know the bank's internal policies. The system reads the bank's policy documents, retrieves the relevant sections with semantic search, and uses an LLM to generate quiz questions grounded in them. HR gets fresh, accurate quizzes without writing questions by hand, and the questions stay in sync when policies change. Orchestrated with n8n.",
  tech: ["n8n", "LLM", "RAG", "Vector DB"],
  isImage: false,
},

      {
    video: soccerVideo,
    title: "AI Automated Soccer Camera Tracking",
    desc: "Amateur clubs can't afford camera crews, so match footage misses the action. I built a system in C++ that detects players and the ball in real time and drives automatic pan and zoom to follow play. Optimized with quantization (TensorRT on Jetson Nano) and deployed on both Jetson Nano and Orange Pi, it runs fully offline with low latency, with no cloud and no camera operator.",
    tech: ["YOLO", "TensorRT", "Jetson Nano", "Orange Pi", "OpenCV", "Python", "C++", "Docker"],
    isImage: false,
    // link: "https://miraaisol.com/",
    // linkLabel: "Read case study",
  },

{
  video: bodymeasure,
  title: "AI Body Measurement & Size Recommendation",
  desc: "Online shoppers get ill-fitting clothes because size charts vary across brands, which drives returns. I built a computer vision system that takes a single photo and extracts full-body measurements (chest, waist, hip, shoulder width, shirt and pant length) with no tape measure. Shopping platforms plug it in through a REST API, and shoppers get an instant size recommendation for any garment.",
  tech: ["MediaPipe", "Pose Estimation", "OpenCV", "Python", "REST API", "Deep Learning"],
  isImage: true,
},

{
  video: defectDetectionVideo,
  title: "AI Fabric Defect Detection for Factory Inspection",
  desc: "Built for a factory outlet that inspects cloth on a conveyor belt, where defects were being caught by eye. I implemented the DRAEM anomaly detection model in TensorFlow to find surface defects automatically. It is trained on defect-free fabric and learns to reconstruct normal texture, so anything that doesn't match gets flagged and located, even defect types it has never seen.",
  tech: ["TensorFlow", "DRAEM", "Anomaly Detection", "Deep Learning", "OpenCV"],
  isImage: false,
},

    {
  video: idcard,
  title: "On-Device ID Card Capture App (POC)",
  desc: "Enterprises that verify identity from photos get unusable captures: glare, blur, and cards cut off at the edges. I built this proof of concept Flutter app for MNC integration to guide the user in real time. A custom model trained on an in-house ID card dataset finds the card. The app detects glare, waits for a steady camera to avoid blur, and checks the card fits the frame before it captures. Perspective transformation then flattens the image into a clean, document-ready scan. Privacy was a requirement, so everything runs on-device: no ID data leaves the phone, and it works with poor connectivity.",
  tech: ["Flutter", "OpenCV", "PyTorch Mobile", "Custom Dataset"],
  isImage: false,
},
{
  video: safedriving,
  title: "AI Safe Driving Assistant (POC)",
  desc: "Driver fatigue is a leading cause of road accidents, and navigation apps do nothing to catch it. I built this proof of concept Flutter app that watches the driver's eyes through the front camera and uses eye tracking and blink pattern analysis to detect drowsiness, microsleeps and loss of road attention. When it detects danger, it alerts the driver with sound and vibration. In an emergency it sends the driver's live GPS location and speed to family contacts. Privacy was a requirement, so the camera monitoring runs fully on-device and no video leaves the phone.",
  tech: ["Flutter", "MediaPipe", "Eye Tracking", "GPS", "Firebase"],
  isImage: false,
},
    
    
    {
      video: any2english,
      title: "Any2English Dubbing Tool",
      desc: "Developed a multi-lingual video to English dubbing tool with lip sync using Whisper (translation), Tortoise TTS (speech), and Wav2Lip (lip sync).",
      isImage: false,
    },
    
  ];

  return (
    <div className="projects-container" id="projects">
      <h1>Industry Projects</h1>
      <div className="projects-grid">
        {projects.map((proj, index) => (
          <div className="project" key={index}>
            {/* Title on top */}
            <h2 className="project-title">
              {proj.link ? (
                <a
                  href={proj.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: "inherit", textDecoration: "none" }}
                >
                  {proj.title}
                </a>
              ) : (
                proj.title
              )}
            </h2>

            {/* Video or Image */}
            {proj.isImage ? (
              <img
                src={proj.video}
                alt={proj.title}
                className="zoom"
                style={{
                  borderRadius: "10px",
                  width: "100%",
                  height: "300px",
                  objectFit: "cover",
                  cursor: "pointer",
                }}
                onClick={() => handleMediaClick(index)}
              />
            ) : (
              <video
                ref={(el) => (videoRefs.current[index] = el)}
                src={proj.video}
                className="zoom"
                loop
                muted
                playsInline
                style={{
                  borderRadius: "10px",
                  width: "100%",
                  height: "300px",
                  objectFit: "cover",
                  cursor: "pointer",
                }}
                onClick={() => handleMediaClick(index)}
                onMouseOver={(e) =>
                  (e.currentTarget as HTMLVideoElement).play()
                }
                onMouseOut={(e) =>
                  (e.currentTarget as HTMLVideoElement).pause()
                }
              />
            )}

            {/* Description */}
            <p>{proj.desc}</p>
          </div>
        ))}
      </div>

      {/* Modal (for full view) */}
      {activeIndex !== null && (
        <div className="video-modal" onClick={closeModal}>
          {projects[activeIndex].isImage ? (
            <img
              src={projects[activeIndex].video}
              alt={projects[activeIndex].title}
              style={{
                width: "80%",
                maxHeight: "80%",
                borderRadius: "10px",
                objectFit: "contain",
              }}
              onClick={(e) => e.stopPropagation()}
            />
          ) : (
            <video
              key={activeIndex}
              src={projects[activeIndex].video}
              autoPlay
              controls
              muted={false}
              style={{ width: "80%", maxHeight: "80%", borderRadius: "10px" }}
              onClick={(e) => e.stopPropagation()}
            />
          )}
        </div>
      )}
    </div>
  );
}

export default Project;
