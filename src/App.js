// src/App.js
import { useState, useEffect, Suspense } from "react";
import { motion } from "framer-motion";
import Confetti from "react-confetti";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Environment, Float } from "@react-three/drei";
import { Model as CakeModel } from "./CakeModel";

// --- MAIN APP COMPONENT ---
export default function App({ name, message }) {
  const [step, setStep] = useState(1);
  const nextStep = () => setStep((prev) => prev + 1);

  const renderStep = () => {
    switch (step) {
      case 1: return <InitStep onNext={nextStep} />;
      case 2: return <LoadPhotosStep onNext={nextStep} />; // photo array comes after cake
      case 3: return <CompileStep onNext={nextStep} />;
      case 4: return <DeployStep name={name} onNext={nextStep} />;
      case 5: return <MessageCardStep name={name} message={message} onNext={nextStep} />;
      case 6: return <FinalDeployment />;
      default: return <InitStep onNext={nextStep} />;
    }
  };

  return (
    <div className="min-h-screen w-screen flex items-center justify-center bg-gradient-to-br from-purple-900 via-pink-700 to-red-600 text-white p-4 overflow-hidden font-mono">
      {renderStep()}
    </div>
  );
}

// --- DEFAULT PROPS ---
App.defaultProps = {
  name: "Didi",
  message: "You're amazing at Cloud Engineering! Wishing you endless joy, success, and surprises today. Happy Birthday! 🎉",
};

// --- BUTTON ---
const AnimatedButton = ({ children, onClick, className = "" }) => (
  <motion.button
    onClick={onClick}
    whileHover={{ scale: 1.1 }}
    whileTap={{ scale: 0.95 }}
    className={`mt-6 px-6 py-3 bg-yellow-400 text-purple-900 font-bold rounded-2xl shadow-xl transition-transform duration-200 ${className}`}
  >
    {children}
  </motion.button>
);

// --- STEP 1: INIT WITH CAKE AND MESSAGE ---
const InitStep = ({ onNext }) => (
  <motion.div
    className="text-center"
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    transition={{ duration: 1 }}
  >
    <Confetti numberOfPieces={80} recycle={true} />

    {/* Cake Image */}
   

    {/* Happy Birthday Message */}
    <h1 className="text-4xl md:text-6xl font-bold animate-pulse drop-shadow-lg mb-6 text-yellow-400">
      🎉 Happy Birthday Didi! 🎉
    </h1>

    <AnimatedButton onClick={onNext}>Start Photo Memories 🚀</AnimatedButton>
  </motion.div>
);

// --- STEP 2: LOAD PHOTO ARRAY ---
const LoadPhotosStep = ({ onNext }) => {
  const images = [
    "/birthday_img1.jpg", "/birthday_img2.jpg", "/birthday_img3.jpg",
    "/birthday_img4.jpg", "/birthday_img5.jpg", "/birthday_img6.jpg"
  ];
  const [loaded, setLoaded] = useState(0);
  const total = images.length;

  useEffect(() => {
    // preload images
    images.forEach((src) => {
      const img = new Image();
      img.src = src;
    });

    const interval = setInterval(() => {
      setLoaded((prev) => {
        if (prev < total) return prev + 1;
        clearInterval(interval);
        setTimeout(onNext, 500);
        return prev;
      });
    }, 400);

    return () => clearInterval(interval);
  }, [images, onNext]);

  return (
    <motion.div className="text-center" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <p className="text-2xl md:text-4xl drop-shadow-md">
        Load Photo Array ({loaded}/{total}) Memory Commits Retrieved...
      </p>
    </motion.div>
  );
};

// --- STEP 3: COMPILE CAKE MODULE ---
const CompileStep = ({ onNext }) => {
  const [log, setLog] = useState("Compiling Cake Module (3 Tiers)...");
  useEffect(() => {
    const t1 = setTimeout(() => setLog("Compile Complete ✅"), 2000);
    const t2 = setTimeout(onNext, 3500);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [onNext]);
  return (
    <motion.div className="text-center" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 1 }}>
      <p className="text-2xl md:text-4xl drop-shadow-md">{log}</p>
    </motion.div>
  );
};

// --- STEP 4: DEPLOY CAKE WITH CANDLE BLOW ---
const DeployStep = ({ name, onNext }) => {
  const [candleBlown, setCandleBlown] = useState(false);

  return (
    <motion.div className="w-full h-full flex flex-col items-center justify-center" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 1 }}>
      <Confetti numberOfPieces={200} recycle={false} />
      <p className="text-2xl md:text-4xl drop-shadow-md mb-4">Deploying Cake Module...</p>

      <div className="w-full h-64 md:h-[400px] relative">
        <Canvas camera={{ position: [0, 2, 10], fov: 60 }}>
          <Suspense fallback={null}>
            <ambientLight intensity={1.5} />
            <directionalLight position={[10, 10, 5]} intensity={2} />
            <Float speed={1.5} rotationIntensity={0.2} floatIntensity={1.2}>
              <CakeModel scale={350} position={[0, -1.5, 0]} />
            </Float>
            <Environment preset="sunset" />
            <OrbitControls enableZoom enablePan={false} autoRotate autoRotateSpeed={0.5} />
          </Suspense>
        </Canvas>
        {!candleBlown && (
          <AnimatedButton onClick={() => setCandleBlown(true)} className="absolute bottom-4 left-1/2 -translate-x-1/2">
            Blow Candle 🕯️
          </AnimatedButton>
        )}
      </div>

      {candleBlown && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1 }} className="mt-4">
          <p className="text-3xl font-bold drop-shadow-lg">🎉 Candle Blown! Cutting Cake ✂️</p>
          <AnimatedButton onClick={onNext} className="mt-4">Commit Message 💌</AnimatedButton>
        </motion.div>
      )}
    </motion.div>
  );
};

// --- STEP 5: MESSAGE CARD ---
const MessageCardStep = ({ name, message, onNext }) => (
  <motion.div className="bg-white text-gray-800 p-6 md:p-8 rounded-2xl shadow-2xl max-w-md z-50 text-center mx-4" initial={{ y: 200, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -200, opacity: 0 }} transition={{ duration: 0.8 }}>
    <h1 className="text-2xl md:text-3xl font-bold mb-4 text-purple-700">💌 Commit Message</h1>
    <p className="text-md md:text-lg leading-relaxed">Dear fizaaa aapiiiii, {message}</p>
    <AnimatedButton onClick={onNext} className="bg-purple-600 text-white mt-4">Launch Final Module ✨</AnimatedButton>
  </motion.div>
);
// --- STEP 6: FINAL DEPLOYMENT CAROUSEL WITH VIDEO BACKGROUND + MUSIC (Autoplay) ---
const FinalDeployment = () => {
  const [isOpened, setIsOpened] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [currentVideo, setCurrentVideo] = useState(0);
  const [audio, setAudio] = useState(null);

  // 🎥 Add your short videos here
  const videos = [
    "/videos/bg1.mp4",
    "/videos/bg2.mp4",
    "/videos/bg3.mp4",
    "/videos/bg4.mp4",
    "/videos/bg5.mp4",
  ];

  // 📸 Birthday photos
  const images = [
    "/birthday_img1.jpg",
    "/birthday_img2.jpg",
    "/birthday_img3.jpg",
    "/birthday_img4.jpg",
    "/birthday_img5.jpg",
    "/birthday_img6.jpg",
    "/birthday_img8.jpg",
  ];

  // 🌀 Rotate continuously
  useEffect(() => {
    if (isOpened) {
      const interval = setInterval(() => setRotation((prev) => prev + 0.5), 50);
      return () => clearInterval(interval);
    }
  }, [isOpened]);

  // 🎬 Change videos every 5 seconds
  useEffect(() => {
    const videoInterval = setInterval(() => {
      setCurrentVideo((prev) => (prev + 1) % videos.length);
    }, 5000);
    return () => clearInterval(videoInterval);
  }, []);

  // 🎵 Autoplay background music when site loads
  useEffect(() => {
    const bgMusic = new Audio("/sounds/birthday_song.mp3"); // Put your MP3 file in /public/sounds/
    bgMusic.loop = true;
    bgMusic.volume = 0;
    bgMusic.play().catch((err) => console.log("Autoplay blocked:", err));
    setAudio(bgMusic);

    // Soft fade-in (smooth start)
    const fadeInterval = setInterval(() => {
      if (bgMusic.volume < 0.6) bgMusic.volume += 0.05;
      else clearInterval(fadeInterval);
    }, 200);

    // Cleanup on unmount
    return () => {
      clearInterval(fadeInterval);
      bgMusic.pause();
      bgMusic.currentTime = 0;
    };
  }, []);

  return (
    <motion.div
      className="flex flex-col items-center justify-center min-h-screen px-4 relative overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      {/* 🎥 Background Video */}
      {videos.map((src, index) => (
        <motion.video
          key={index}
          src={src}
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover z-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: index === currentVideo ? 1 : 0 }}
          transition={{ duration: 1.2 }}
        />
      ))}

      {/* 🎁 Gift Button or Carousel */}
      {!isOpened ? (
        <AnimatedButton
          onClick={() => setIsOpened(true)}
          className="text-6xl px-16 py-12 z-10"
        >
          🎁 Open Gift
        </AnimatedButton>
      ) : (
        <div className="relative w-full max-w-lg h-[400px] flex items-center justify-center perspective-[1200px] z-10 mt-10">
          {/* 👇 mt-10 added for lower position */}
          <div
            className="absolute w-full h-full"
            style={{
              transformStyle: "preserve-3d",
              transform: `rotateY(${rotation}deg)`,
              transition: "transform 0.3s linear",
            }}
          >
            {images.map((img, index) => {
              const angle = (360 / images.length) * index;
              return (
                <img
                  key={index}
                  src={img}
                  alt={`Image ${index}`}
                  className="absolute rounded-2xl shadow-xl object-cover border-2 border-white"
                  style={{
                    width: "200px",
                    height: "200px",
                    left: "50%",
                    top: "60%", // 👈 lowered from 50% to 60% for better video visibility
                    transform: `rotateY(${angle}deg) translateZ(300px) translateX(-50%) translateY(-50%)`,
                  }}
                />
              );
            })}
          </div>
        </div>
      )}

      {/* 🎊 Confetti and Final Message */}
      {isOpened && <Confetti numberOfPieces={300} recycle={false} />}
      {isOpened && (
        <motion.p
          className="text-xl md:text-2xl text-yellow-300 mt-8 z-10 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          &gt; $ cloud deploy --region=Global --success
          <br />
          💖 Not by blood, but by heart — my favorite didduuuu deployed successfully! 🎉
        </motion.p>
      )}

      {/* 🌫 Overlay for better text contrast */}
      <div className="absolute inset-0 bg-black/40 z-0"></div>
    </motion.div>
  );
};
