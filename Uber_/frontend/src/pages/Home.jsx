import React, {  useRef } from "react";
import { useGSAP } from "@gsap/react";
import { useState } from "react";
import gsap from "gsap";
import "remixicon/fonts/remixicon.css";
import LocationSearchPanel from "../components/LocationSearchPanel";
import VehiclePanel from "../components/VehiclePanel";
import ConfirmRide from "../components/ConfirmRide";
import LookingForDriver from "../components/LookingForDriver";
import WaitingForDriver from "../components/WaitingForDriver";


const Home = () => {
  const [pickup, setPickup] = useState("");
  const [destination, setDestination] = useState("");
  const [panelOpen, setPanelOpen] = useState(false);
  const panelRef = useRef(null);
  const panelCloseRef = useRef(null);
  const VehiclePanelRef = useRef(null);
  const confirmRidePanelRef = useRef(null);
  const [vehiclePanel, setVehiclePanel] = useState(false);
  const [confirmRidePanel,setConfirmRidePanel] = useState(false); 
  const vehicleFoundRef = useRef(null);
  const [vehicleFound ,setVehicleFound] = useState(false);
  const waitingForDriverRef = useRef(null);
  const [waitingForDriver, setWaitingForDriver] = useState(false);


  const submitHandler = (e) => {
    e.preventDefault();
  };

  useGSAP(
    function () {
      if (panelOpen) {
        gsap.to(panelRef.current, {
          height: "70%",
          opacity: 1,
          padding: 50,
        });
        gsap.to(panelCloseRef.current, {
          opacity: 1,
        });
      } else {
        gsap.to(panelRef.current, {
          height: "0%",
          padding: 5,
          //opacity: 0,
        });
        gsap.to(panelCloseRef.current, {
          opacity: 0,
        });
      }
    },
    [panelOpen]
  );

  useGSAP(
    function () {
      if (vehiclePanel) {
        gsap.to(VehiclePanelRef.current, {
          transform: "translateY(0)",
        });
      } else {
        gsap.to(VehiclePanelRef.current, {
          transform: "translateY(100%)",
        });
      }
    },
    [vehiclePanel]
  );

  useGSAP(
    function () {
      if (confirmRidePanel) {
        gsap.to(confirmRidePanelRef.current, {
          transform: "translateY(0)",
        });
      } else {
        gsap.to(confirmRidePanelRef.current, {
          transform: "translateY(100%)",
        });
      }
    },
    [confirmRidePanel]
  );

  useGSAP(
    function () {
      if (vehicleFound) {
        gsap.to(vehicleFoundRef.current, {
          transform: "translateY(0)",
        });
      } else {
        gsap.to(vehicleFoundRef.current, {
          transform: "translateY(100%)",
        });
      }
    },
    [vehicleFound]
  );
  useGSAP(
    function () {
      if (waitingForDriver) {
        gsap.to(waitingForDriverRef.current, {
          transform: "translateY(0)",
        });
      } else {
        gsap.to(waitingForDriverRef.current, {
          transform: "translateY(100%)",
        });
      }
    },
    [waitingForDriver]
  );
  return (
    <div className="h-screen relative overflow-hidden">
      <img
        className="w-16 absolute left-5 top-5"
        src="https://upload.wikimedia.org/wikipedia/commons/c/cc/Uber_logo_2018.png"
        alt="Uber Logo"
      />

      {/* Proper absolute map image */}
      <div className="h-screen w-screen">
        <img
          className="w-full h-full object-cover "
          src="https://media.giphy.com/media/3tLrOmu4C0nOE/giphy.gif"
          alt="Map"
        />
      </div>

      {/* White overlay on top */}
      <div className=" bg-yellow flex flex-col justify-end absolute h-screen top-0 w-full ">
        <div className="h-[30%] p-6 bg-white relative">
          <h5
            ref={panelCloseRef}
            onClick={() => setPanelOpen(false)}
            className="absolute  opacity-0 top-6 right-6 text-2xl"
          >
            <i class="ri-arrow-down-wide-line"></i>
          </h5>
          <div className="line absolute h-16 w-1 top-[45%] left-10 bg-gray-900 rounded-full "></div>

          <h4 className="text-3xl font-semibold">Find a trip</h4>

          <form
            action=""
            onSubmit={(e) => {
              submitHandler(e);
            }}
          >
            <input
              type="text"
              className="bg-[#eee] px-12 py-2 text-base rounded-lg w-full mt-5"
              placeholder="Add a pick-up location"
              value={pickup}
              onChange={(e) => setPickup(e.target.value)}
              onClick={() => setPanelOpen(true)}
            />
            <input
              type="text"
              className="bg-[#eee] px-12 py-2 text-base rounded-lg w-full mt-3"
              placeholder="Enter your destination"
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              onClick={() => setPanelOpen(true)}
            />
          </form>
        </div>
        <div ref={panelRef} className="h-0  bg-white ">
          <LocationSearchPanel
            VehiclePanel={vehiclePanel}
            setVehiclePanel={setVehiclePanel}
            setPanelOpen={setPanelOpen}
            panelOpen={panelOpen}
          />
        </div>
      </div>

      <div
        ref={VehiclePanelRef}
        className="fixed z-10 w-full bottom-0 translate-y-full bg-white p-3 px-3 py-6 pt-12"
      >
        <VehiclePanel
          setConfirmRidePanel={setConfirmRidePanel}
          setVehiclePanel={setVehiclePanel}
        />
      </div>
      <div
        ref={confirmRidePanelRef}
        className="fixed z-10 w-full bottom-0 translate-y-full bg-white p-3 px-3 py-6 pt-12"
      >
        <ConfirmRide
          setConfirmRidePanel={setConfirmRidePanel}
          setVehicleFound={setVehicleFound}
          setVehiclePanel={setVehiclePanel}
        />
      </div>
      <div
        ref={vehicleFoundRef}
        className="fixed z-10 w-full bottom-0 translate-y-full bg-white p-3 px-3 py-6 pt-12"
      >
        <LookingForDriver setVehicleFound={setVehicleFound} setVehiclePanel={setVehiclePanel} />
      </div>
      <div
        ref={waitingForDriverRef}
        className="fixed z-10 w-full bottom-0 translate-y-full bg-white p-3 px-3 py-6 pt-12"
      >
      <WaitingForDriver setWaitingForDriver={setWaitingForDriver}/>
      </div>
    </div>
  );
};

export default Home;
