import useEmblaCarousel from "embla-carousel-react";
import { TypingAnimation } from "../../components/magicui/typing-animation";

import {
  getTetrioZenithData,
  getTetrioUserData,
} from "../services/tetrio/tetrioAPI";

import type TetrioZenithStats from "../types/tetrioZenith";
import type TetrioUserInfo from "../types/tetrioUserInfo";

import headshot from "../images/Socials/headshot.noback.png";
import profile from "../images/HomePage/profile.png";
import github_logo from "../images/Socials/github_logo.png";
import linkedin_logo from "../images/Socials/linkedin-logo-png-2026.png";

import RR_project from "../images/HomePage/RainyRiches_resized.png";
import clipboard_project from "../images/HomePage/digitalClipboard_resized.png";
import alertcase_project from "../images/HomePage/AlertCase2_resized.png";
import windsorhousing_project from "../images/HomePage/windsor_resized.jpeg";
import consoletetris_project from "../images/HomePage/tetris_resized.png";
import mappingviaroutes_project from "../images/HomePage/VIA_resized.png";
import MiChe_CityOfRoses from "../images/MiChe/MiChe_CityOfRoses.jpg";
import MiChe_ColourVision from "../images/MiChe/MiChe_ColourVision.jpg";
import MiChe_WallMount from "../images/MiChe/MiChe_Iteration1_Wall-Mount.jpg";
import MiChe_Forgifting from "../images/MiChe/MiChe_Iteration1_For-Gifting.jpg";
import MiChe_Lure from "../images/MiChe/MiChe_Iteration1_Lure.jpg";
import MiChe_TemporaryInstance from "../images/MiChe/MiChe_Temporary-Instance.jpg";
import MiChe_Minis from "../images/MiChe/MiChe_Mini_All.jpg";

import { useEffect, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { TPiece } from "./R3F";
import { OrbitControls, Outlines } from "@react-three/drei";
import { GithubIcon, LinkedinIcon, ExternalLink, Cpu, Laptop, Paintbrush, Utensils, FlowerIcon} from "lucide-react";
import {FloatingIcon} from "../components/FloatingIcon";

type HomePageProps = {
  className?: string;
};

function roundStat(stat: any, precision: number) {
  if (typeof stat === "number") {
    return stat.toFixed(precision);
  }
  return stat;
}

function calculateLevel(xp: number | undefined): number | null {
  if (xp === undefined) {
    return null;
  }
  return (xp / 500) ** 0.6 + xp / 5000 + 1;
}

function HomePage({ className }: HomePageProps) {
  const [techEmblaRef, techEmblaApi] = useEmblaCarousel({ loop: true });
  const [artEmblaRef, artEmblaApi] = useEmblaCarousel({ loop: true });
  const [tetrioZenith, setTetrioZenith] = useState<TetrioZenithStats | null>(
    null
  );
  const [tetrioUser, setTetrioUser] = useState<TetrioUserInfo | null>(null);

  useEffect(() => {
    async function fetchData() {
      const username = "m28c"; // Replace with the desired TETR.IO username
      const tetrioData = await getTetrioZenithData();
      const tetrioUserData = await getTetrioUserData();
      console.log("Fetched TETR.IO Data:", tetrioData);
      console.log("Fetched TETR.IO User Data:", tetrioUserData);
      setTetrioZenith(tetrioData); // Store data in state
      setTetrioUser(tetrioUserData); // Store data in state
    }

    fetchData(); // ✅ Call it here
  }, []); //

  useEffect(() => {
    if (techEmblaApi) {
      console.log(techEmblaApi.slideNodes()); // Access API
    }
  }, [techEmblaApi]);

  useEffect(() => {
    if (artEmblaApi) {
      console.log(artEmblaApi.slideNodes()); // Access API
    }
  }, [artEmblaApi]);


  const projects = 
  [
    {name: "Rainy Riches", link: "/projects/rainyriches", description:"Money catching game in Processing5." ,img: RR_project, tags: ["Processing, Game Development"], externalLink: false},
    {name: "Alerting Medication Case", link: "/projects/alertingmedicationcase", description: "ECE198 Design Studio Project. Auditory and visual alerts, utlizing STM32F401RE development board.",img: alertcase_project, tags: ["C, STM HAL"], externalLink:false},
    {name: "Windsor Housing Prediction Model", link: "/projects/windsorhousing", description: "Machine Learning model to predict house prices in Windsor, Ontario.",img: windsorhousing_project, tags: ["Python, scikit-learn, Pandas, Matplotlib"], externalLink:true},
    {name: "Mapping VIA Routes", link: "/projects/mappingviaroutes", description: "Visualizes VIA Rail routes across Canada.Maybing mapping all train routes will show me where my delayed train is.",img: mappingviaroutes_project, tags: ["Python, Pandas, matplotlib"], externalLink:true},
    {name: "(C)onsole Tetris", link: "/projects/consoletetris", description: "Tetris game playable in the console using C.",img: consoletetris_project, tags: ["C, Game Development"], externalLink:true},
  ]

  const miChePieces = 
  [
    {name: "City of Roses", link: "/projects/miche_cityofroses", description:"Mixed Media on Wood, 2023", img: MiChe_CityOfRoses, tags: ["Individual Piece"]},
    {name: "Colour Vision", link: "/projects/miche_colourvision", description: "Acrylic on Canvas, 2020 ", img: MiChe_ColourVision, tags: ["Individual Piece"]},
    {name: "Wall-Mount", link: "/projects/miche_wallmount", description: "Acrylic and Ink Paper, 2023", img: MiChe_WallMount, tags: ["Iteration1 Collection"]},
    {name: "Temporary Instance", link: "/projects/miche_temporaryinstance", description: "Acrylic on Paper, 2023", img: MiChe_TemporaryInstance, tags: ["Individual Piece"]},
    {name: "For Gifting", link: "/projects/miche_forgifting", description: "Acrylic and Ink on Paper, 2023", img: MiChe_Forgifting, tags: ["Iteration1 Collection"]},
    {name: "Lure", link: "/projects/miche_lure", description: "Acrylic and Gold Leaf on Cardboard, 2023", img: MiChe_Lure, tags: ["Iteration1 Collection"]},
    {name: "Minis", link: "/projects/miche_minis", description: "From left to right: Shy Bloom, Exertion, Growth, Bundles. Acrylic on Paper, 2023", img: MiChe_Minis, tags: ["Minis Collection"]},
  ]

  const floatingIcons = 
  [
    // {icon: Cpu, angle: 180, radius: 400, delay: 0, color: "white", size: 50},
    {icon: Utensils, angle: 200, radius: 350, delay: 0, color: "from-amber-300 to-orange-500", size: 50},
    {icon: Laptop, angle: 270, radius: 200, delay: 0, color: "from-green-400 to-emerald-500", size: 50},
    {icon: FlowerIcon, angle: 340, radius:350, delay: 0, color: "from-pink-300 to-rose-400", size: 50},
    // {icon: Paintbrush, angle: 360, radius: 400, delay: 0, color: "white", size: 50},

  ]

  return (
    <div>
      <div className="relative flex flex-col z-20 gap-y-5">
        <div className="md:h-15 h-20"></div>

            

            <div className=" relative flex flex-col lg:flex-row justify-center items-center">
              <img src={profile} className="w-100" />
              {floatingIcons.map((iconProp) => (
                <FloatingIcon 
                  key={iconProp.angle}
                  icon={iconProp.icon}
                  angle={iconProp.angle}
                  radius={iconProp.radius}
                  delay={iconProp.delay}
                  color={iconProp.color}
                  size={iconProp.size}
                />
              )
              )}


              <div className="md:w-90 flex flex-col justify-center gap-y-5">
                <div className="flex flex-col">
                  <TypingAnimation className="text-4xl text-rose-300 font-bold">
                    Michelle Chen
                  </TypingAnimation>
                  <TypingAnimation className="text-white text-base">
                    Computer Engineering @UWaterloo
                  </TypingAnimation>
                </div>
                <div className="flex flex-row gap-x-5">
                  <a
                    href="somethere"
                    className="border-4 border-teal-950 bg-teal-950 hover:border-emerald-200  p-2 rounded-xl transition duration-200 flex flex-row justify-center"
                  >
                    {/* <img src={linkedin_logo} className="homepage-social-icon" /> */}
                    <LinkedinIcon className="text-emerald-200"/>
                  </a>

                  <a
                    href="somethere"
                    className="bg-teal-950 border-4 border-teal-950 hover:border-emerald-200  p-2 rounded-xl transition duration-200 flex flex-row justify-center"
                  >
                    {/* <img src={} className="homepage-social-icon" /> */}
                    <GithubIcon className="text-emerald-200"/>
                  </a>
                </div>
              </div>
            </div>

        <div className="h-20"></div>
        
              

        <div className="mx-30">
          
            <p className="text-3xl text-emerald-200 rounded-xl font-bold py-10">
              Tech Projects
            </p>
            <div className="grid grid-flow-row grid-cols-2 gap-8 ">
            {projects.map((project) => (
              <div className="relative group">
                 <div className="absolute w-full h-full p-15 z-0 group-hover:flex justify-center hidden items-center">
                <div className="bg-emerald-300 w-full h-full blur-3xl"></div>
              </div>
             
              <div className="bg-black/60 z-10 p-5 rounded-xl group-hover:scale-105 ring-0 group-hover:ring-2 ring-emerald-200/60  transition-transform duration-300 cursor-pointer h-full">
                <div className="flex flex-row justify-between items-center mb-4">
                  <p className="text-xl z-10 text-zinc-200 font-semibold mb-2">
                    {project.name}
                  </p>
                  {project.externalLink && <ExternalLink className="text-zinc-400 hover:text-emerald-200 transition mb-2"/>}
                </div>
                {project.tags.map((tag) => (
                  <span className="inline-block bg-transparent text-emerald-200 border-emerald-200 border-2 text-xs px-2 py-1 rounded-full mr-2 mb-2">
                    {tag}
                  </span>
                ))}
                <p className="text-lg text-zinc-400 ">
                  {project.description}
                </p>
              </div>
              </div>
            ))}
            
            </div>
        </div>

        <div className="h-20"></div>

        <div className="mx-30">
          
            <p className="text-3xl text-rose-200 rounded-xl font-bold py-10">
              MiChe Art Collection
            </p>
            <div className="grid grid-flow-row grid-cols-2 gap-8 ">
            {miChePieces.map((piece) => (
              <div className="relative group">
                 <div className="absolute w-full h-full p-15 z-0 group-hover:flex justify-center hidden items-center">
                <div className="bg-rose-300 w-full h-full z-1 blur-3xl"></div>
              </div>
              <div className="bg-black/60 p-5 rounded-xl z-10 group-hover:scale-105 ring-0 group-hover:ring-2 ring-rose-300/60 transition-transform duration-300 shadow-lg cursor-pointer h-full">
                <img src={piece.img} className="mb-2 rounded-xl z-10"/>                
                <div className="flex flex-row justify-between items-center mb-2">
                <p className="text-xl text-zinc-200 font-semibold">
                  {piece.name}
                </p>
                </div>
                {piece.tags.map((tag) => (
                  <span className="inline-block bg-transparent text-rose-200 border-rose-200 border-2 text-xs px-2 py-1 rounded-full mr-2 mb-2">
                    {tag}
                  </span>
                ))}
                <p className="text-lg text-zinc-400 ">
                  {piece.description}
                </p>
              </div>
              </div>
            ))}
            </div>

            <div className="h-20"></div>
            <p className="text-3xl text-fuchsia-200 font-bold mb-2 tracking-wide">
              TETR.IO Stats
            </p>
            <div className="grid grid-col-row grid-rows-2 ">
       
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
              <div className="rounded-xl p-4 flex flex-col shadow">
                <p className="text-lg text-fuchsia-200 font-semibold mb-2">
                  Zenith PB
                </p>
                <div className="space-y-2 w-full">
                  <div className="flex justify-between text-white">
                    <span className="font-medium">Peak Rank:</span>
                    <span>
                      {roundStat(tetrioZenith?.peakRank, 2) ?? "Loading..."}
                    </span>
                  </div>
                  <div className="flex justify-between text-white">
                    <span className="font-medium">Altitude:</span>
                    <span>
                      {roundStat(tetrioZenith?.altitude, 1) ?? "Loading..."}
                    </span>
                  </div>
                  <div className="flex justify-between text-white">
                    <span className="font-medium">Floor:</span>
                    <span>{tetrioZenith?.floorNumber ?? "Loading..."}</span>
                  </div>
                  <div className="flex justify-between text-white">
                    <span className="font-medium">Total Lines Cleared:</span>
                    <span>{tetrioZenith?.totalLinesCleared ?? "Loading..."}</span>
                  </div>
                  <div className="flex justify-between text-white">
                    <span className="font-medium">APM:</span>
                    <span>{roundStat(tetrioZenith?.apm, 3) ?? "Loading..."}</span>
                  </div>
                  <div className="flex justify-between text-white">
                    <span className="font-medium">PPS:</span>
                    <span>{roundStat(tetrioZenith?.pps, 3) ?? "Loading..."}</span>
                  </div>
                  <div className="flex justify-between text-white">
                    <span className="font-medium">VS Score:</span>
                    <span>
                      {roundStat(tetrioZenith?.vsScore, 3) ?? "Loading..."}
                    </span>
                  </div>
                  <div className="flex justify-between text-white">
                    <span className="font-medium">
                      Garbage Sent / Received:
                    </span>
                    <span>
                      {tetrioZenith ? `${tetrioZenith.garbageSent} / ${tetrioZenith.garbageReceived }` : "Loading..."}
                    </span>
                  </div>
                  <div className="flex justify-between text-white">
                    <span className="font-medium">Overall Level:</span>
                    <span>
                      {roundStat(calculateLevel(tetrioUser?.xp), 0) ??
                        "Loading..."}
                    </span>
                  </div>

                  <div className="flex justify-between text-white">
                    <span className="font-medium">Overall XP:</span>
                    <span>{roundStat(tetrioUser?.xp, 3) ?? "Loading..."}</span>
                  </div>
                </div>
              </div>
              <div className=" rounded-xl p-4 flex flex-col items-center shadow">
                 
                    <Canvas>
                      <directionalLight
                        color="white"
                        position={[0, 3, 5]}
                        intensity={1}
                      />
                      <ambientLight intensity={0.8} />

                      <TPiece />
                      <OrbitControls />
                    </Canvas>
               
              </div>
            </div>
          </div>
        </div>

        
      </div>
    </div>
  );
}

export default HomePage;
