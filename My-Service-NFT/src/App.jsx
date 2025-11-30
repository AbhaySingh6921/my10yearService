import React, { useState, useEffect } from "react";
import { useWeb3 } from "../context/Web3Context";
import { useNavigate } from "react-router-dom"; 

// RainbowKit + Wagmi
import { ConnectButton, useConnectModal } from "@rainbow-me/rainbowkit";
import { useAccount } from "wagmi";

// Components
import {
  ProfileCard,
  ProgressBar,
  ServiceCard,
  Agreement,
  HeroButton,
  BuyTicketpop,
  ParticipantsPopup,
  TicketsPopup,
  ServicePopup,
} from "./components/ComponentIndex.js";

const App = () => {
 
  const { getLotteryInfo } = useWeb3();

  // Wagmi wallet state
  const { address, isConnected } = useAccount();
  const { openConnectModal } = useConnectModal();
  
  const navigate = useNavigate();

  // UI state
  const [showBuyPopup, setShowBuyPopup] = useState(false);
  const [showParticipants, setShowParticipants] = useState(false);
  const [showTicketsPopup, setShowTicketsPopup] = useState(false);
  const [showServicePopup, setShowServicePopup] = useState(false);
  const [servicePopupData, setServicePopupData] = useState(null);



  // Lottery data
  const [lotteryData, setLotteryData] = useState(null);
  const dummy = { maxTickets: 1000, totalSold: 450 };

  // -----------------------------------------------------
  //  Load lottery data (Retry logic for Mobile)
  // -----------------------------------------------------



const fetchData = async () => {
  const wallet = address || "0x0000000000000000000000000000000000000000";
  const data = await getLotteryInfo(wallet);
  if (data) setLotteryData(data);
};


  useEffect(() => {
  console.log("🚀 App opened → Fetching lottery info...");
  fetchData();
}, []);

// 2. Mobile Wallet Refresh: Re-fetch when connection settles
  useEffect(() => {
    if (isConnected) {
      const timer = setTimeout(() => {
        console.log("📲 Wallet connected, refreshing data...");
        fetchData();
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [isConnected]); // Run when wallet status changes




  // // -----------------------------------------------------
  // //  Handle service popup
  // // -----------------------------------------------------
  const handleServiceClick = (data) => {
    setServicePopupData(data);
    setShowServicePopup(true);
  };

  // -----------------------------------------------------
  // HARD-CODED SERVICE DATA
  // -----------------------------------------------------
  const serviceData = [
    {
      imageUrl: "/serviceCards/Personal&Domestic.png",
      title: "Personal & Domestic",
      subTitle: "",
      driveLink: "https://drive.google.com/file/d/1oG9ZH5F7UVFaoiiQj8nmDu1jnUr0sVQQ/view",
    },
    {
      imageUrl: "/serviceCards/Professional&Web3Services.png",
      title: "Professional & Web3 Services",
      subTitle: "",
      driveLink: "https://drive.google.com/file/d/1Vh4RMhGO8AUMnGW5tZ4vpjkrE59qN-Gm/view",
    },
    {
      imageUrl: "/serviceCards/DR_AIDAN_WELLNECY.png",
      title: "NFT Health Support",
      subTitle: "",
      driveLink: "https://drive.google.com/file/d/1cf0KOlctmu3w4BtydOaO9N1luy5xckK2/view",
    },
  ];

  // -----------------------------------------------------
  // COMPONENT UI
  // -----------------------------------------------------
  return (
    <div className="pageWrapper">
      <div className="bgGradientBlob blob1"></div>
      <div className="bgGradientBlob blob2"></div>

      {/* TOP SECTION */}
      <div className="profileAndCountdown flex w-[86vw] justify-between">
        <ProfileCard
          userImage={"/dummyProfile.jpg"}
          userName={"Kishan Kumar Sahu"}
          portfolioLink="https://drive.google.com/file/d/1-uquoaEr5oEUoJWhBmEbakW6NLOst5wt/view"
        />

        <div
          className="text-sm font-medium text-transparent bg-clip-text"
          style={{
            backgroundImage: "linear-gradient(90deg, #15BFFD, #9C37FD)",
            WebkitBackgroundClip: "text",
          }}
        >
          🎟️ Raffle ends when{" "}
          {lotteryData?.maxTickets ?? dummy.maxTickets} tickets are sold.
        </div>
      </div>

      {/* HERO CONTENT */}
      <h1>
        <span>The world's first NFT Backed by 10years of real human time  </span> 
        Time
      </h1>

      <p className="subHeading">
       I’m selling 10 years of my lifetime as an NFT, offering access to 300+ services- personal, domestic, professional, farming,and even emergency health support.
through an exclusive raffle lottery system.
      </p>

      {/* HERO BUTTONS */}
      <div className="flex gap-[24px] mt-[27px]">
        {/* CONNECT WALLET BUTTON */}
      <ConnectButton.Custom>
          {({ account, openConnectModal, openAccountModal }) => {
            return (
              <HeroButton
                onClick={account ? openAccountModal : openConnectModal}
              >
                {account ? "Connected" : "Connect Wallet"}
              </HeroButton>
            );
          }}
        </ConnectButton.Custom>


        {/* BUY TICKET */}
        <HeroButton
          onClick={() => {
            if (!isConnected) return openConnectModal();
            setShowBuyPopup(true);
          }}
        >
         Buy Ticket
        </HeroButton>

        {showBuyPopup && (
          <BuyTicketpop
            onClose={() => {
              setShowBuyPopup(false);
              navigate("/");
            }}
            
          />
        )}

        {/* PARTICIPANTS */}
        <HeroButton
          variant="link"
          onClick={() => setShowParticipants(true)}
        >
          Participants
        </HeroButton>

        {showParticipants && (
          <ParticipantsPopup
            onClose={() => setShowParticipants(false)}
          />
        )}
      </div>

      {/* USER TICKETS */}
      <HeroButton
        variant="link"
        onClick={() => {
          if (!address) return openConnectModal();
          navigate(`/tickets/${address}`);
          setShowTicketsPopup(true);
        }}
      >
        Your Tickets
      </HeroButton>

      {showTicketsPopup && (
        <TicketsPopup
          onClose={() => {
            setShowTicketsPopup(false);
            navigate("/");
          }}
        />
      )}

      <img className="clockImage" src="/clockImage.png" alt="" />

      {/* MOBILE TOP */}
      <div className="profileAndCountdownMobile">
        <ProfileCard
          userImage={"/dummyProfile.jpg"}
          userName={"Kishan Kumar Sahu"}
          portfolioLink="https://drive.google.com/file/d/1-uquoaEr5oEUoJWhBmEbakW6NLOst5wt/view"
        />

        <div className="text-sm font-medium text-transparent bg-clip-text"
          style={{
            backgroundImage: "linear-gradient(90deg, #15BFFD, #9C37FD)",
            WebkitBackgroundClip: "text",
          }}
        >
          🎟️ Raffle ends when all tickets are sold.
        </div>
      </div>

      {/* LOTTERY DETAILS */}
      <section className="lotteryDetails">
        <h2 className="mb-[12px]">Lottery Details</h2>

        {/* <ProgressBar
          current={lotteryData?.totalSold ?? dummy.totalSold}
          total={lotteryData?.maxTickets ?? dummy.maxTickets}
        /> */}
        <ProgressBar
  current={lotteryData?.totalTicketsSold ?? dummy.totalSold}
  total={lotteryData?.maxTickets ?? dummy.maxTickets}
/>

        

      </section>

      {/* SERVICES */}
      <section className="serviceProviderProfile">
        <h2>Service Provider Profile</h2>

        <div className="serviceGrid mt-[40px]">
          {serviceData.map((item, i) => (
            <ServiceCard
              key={i}
              id={i + 1}
              title={item.title}
              subtitle={item.subTitle}
              image={item.imageUrl}
              onServiceClick={() => handleServiceClick(item)}
            />
          ))}

          {showServicePopup && (
            <ServicePopup
              data={servicePopupData}
              onClose={() => setShowServicePopup(false)}
            />
          )}

          <div className="agreementWrapperMain">
            <Agreement
              documentName={"Master Service Agreement"}
              policyList={[
                "Schedule Limits Apply",
                "Transferable",
                "Safety-First Policy",
              ]}
            />
          <p className="mt-6 text-center text-white/70 text-sm tracking-wide">
              For questions, contact me on{" "}
            <a
              href="https://www.linkedin.com/in/kishan-kumar-sahu-4b99b331b?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-400 hover:underline"
            >
              LinkedIn
            </a>
          </p>

          </div>
        </div>
      </section>
    </div>
  );
};

export default App;
